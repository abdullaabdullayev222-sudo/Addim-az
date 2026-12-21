"""Admin girişi: yalnız bağlanmış Google hesabı + açar. Serveri təzə işə sal, sonra python3 tests/admin.py"""
import json, sys, urllib.request
from playwright.sync_api import sync_playwright

BASE = 'http://localhost:8790'
KEY = 'test-admin-key-123'
fails = []
def check(name, cond, info=''):
    print(('  OK  ' if cond else '  FAIL ') + name + (('  — ' + info) if info and not cond else ''))
    if not cond: fails.append(name)
def post(path, body):
    r = urllib.request.Request(BASE + path, data=json.dumps(body).encode(), headers={'content-type': 'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def login(sub, email, uid):
    gt = json.load(urllib.request.urlopen(f'{BASE}/__test/gtoken?sub={sub}&email={email}'))['token']
    return post('/api/auth', {'credential': gt, 'uid': uid})

check('əvvəl: admin heç kimə bağlı deyil', post('/api/admin', {'action': 'whoami'}).get('claimed') is False)
check('bağlanmamışdan əvvəl açarla stats işləyir', 'totalUsers' in post('/api/admin', {'key': KEY, 'action': 'stats'}))
own = login('owner-1', 'abdulla@gmail.com', 'owner-device-0001'); other = login('other-1', 'someone@gmail.com', 'other-device-0001')
check('sessiyalar yarandı', own.get('token') and other.get('token'))
check('səhv açarla claim olmur', post('/api/admin', {'key': 'wrong-key-xxxxx', 'token': own['token'], 'action': 'claim'}).get('error') == 'forbidden')
check('Google girişi olmadan claim olmur', post('/api/admin', {'key': KEY, 'action': 'claim'}).get('error') == 'need_login')
c = post('/api/admin', {'key': KEY, 'token': own['token'], 'action': 'claim'})
check('sahib açar + hesabla admini özünə bağlayır', c.get('ok') and c.get('email') == 'abdulla@gmail.com', str(c))
check('başqa hesab açarı bilsə də claim edə bilmir', post('/api/admin', {'key': KEY, 'token': other['token'], 'action': 'claim'}).get('error') == 'not_owner')
check('indi yalnız açarla stats olmur', post('/api/admin', {'key': KEY, 'action': 'stats'}).get('error') == 'need_login')
check('başqa hesab + açar: stats olmur', post('/api/admin', {'key': KEY, 'token': other['token'], 'action': 'stats'}).get('error') == 'not_owner')
check('başqa hesab + açar: kod yarada bilmir', post('/api/admin', {'key': KEY, 'token': other['token'], 'action': 'create', 'days': 30}).get('error') == 'not_owner')
check('sahib, amma səhv açar: rədd', post('/api/admin', {'key': 'wrong-key-xxxxx', 'token': own['token'], 'action': 'stats'}).get('error') == 'forbidden')
code = post('/api/admin', {'key': KEY, 'token': own['token'], 'action': 'create', 'days': 30})['codes'][0]
post('/api/premium', {'id': 'paid-user-00001', 'code': code}); post('/api/premium', {'id': 'gift-user-00001', 'action': 'trial'})
st = post('/api/admin', {'key': KEY, 'token': own['token'], 'action': 'stats'})
check('Premium bölünür; yeni hədiyyə verilmir', st.get('premGift') == 0 and st.get('premPaid') == 1 and st.get('premActive') == 1, str({k: st.get(k) for k in ['premGift','premPaid','premActive']}))
check('sahib + açar: statistika gəlir', st.get('totalUsers', 0) >= 2, str(st)[:120])
check('whoami: sahib admindir', post('/api/admin', {'action': 'whoami', 'token': own['token']}).get('admin') is True)
check('whoami: başqası admin deyil', post('/api/admin', {'action': 'whoami', 'token': other['token']}).get('admin') is False)
check('whoami açar və ya məlumat sızdırmır', set(post('/api/admin', {'action': 'whoami', 'token': other['token']}).keys()) <= {'admin', 'claimed', 'signedIn', 'email'})

check('selfPrem: başqası öz Premium-unu aça bilmir', post('/api/admin', {'action': 'selfPrem', 'token': other['token'], 'on': True}).get('error') == 'not_owner')
check('selfPrem: girişsiz olmur', post('/api/admin', {'action': 'selfPrem', 'on': True}).get('error') == 'need_login')
sp = post('/api/admin', {'action': 'selfPrem', 'token': own['token'], 'on': True})
check('selfPrem: sahib Premium-u yandırır', sp.get('ok') and sp.get('until', 0) > 0)

errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    def app(tok, email):
        m = b.new_page(viewport={'width': 390, 'height': 844}); m.on('pageerror', lambda e: errs.append(str(e)))
        m.goto(BASE + '/'); m.evaluate("t=>{localStorage.setItem('addim-auth',JSON.stringify({token:t[0],email:t[1],at:0}))}", [tok, email])
        m.evaluate("()=>{const s=JSON.parse(localStorage.getItem('addim2')||'{}');s.onboarded=1;localStorage.setItem('addim2',JSON.stringify(s))}")
        m.goto(BASE + '/#profile'); m.reload(); m.wait_for_timeout(1500); return m
    m = app(own['token'], 'abdulla@gmail.com')
    check('tətbiqdə sahibə «Admin panel» düyməsi görünür', m.locator('#admBtn').count() == 1)
    m2 = app(other['token'], 'someone@gmail.com')
    check('başqa istifadəçiyə admin düyməsi görünmür', m2.locator('#admBtn').count() == 0 and m2.locator('#acctCard').is_visible())
    check('admin: «Mənim görünüşüm» keçidi var', m.locator('#admPrem').count() == 1 and m.locator('#admPrem button.on').count() == 1)
    m.click('#admPrem button[data-on="0"]'); m.wait_for_timeout(900)
    check('admin: Pulsuz-a keçəndə Premium sönür', not m.evaluate('__A.isPrem()') and m.locator('#admPrem button.on').inner_text().strip() == 'Pulsuz')
    m.click('#admPrem button[data-on="1"]'); m.wait_for_timeout(900)
    check('admin: Premium-a qayıdanda yenidən yanır', m.evaluate('__A.isPrem()'))
    check('başqa istifadəçidə görünüş keçidi yoxdur', m2.locator('#admPrem').count() == 0)
    m.click('#admBtn'); m.wait_for_timeout(1200)
    check('düymə admin səhifəsini açır, sahib tanınır', '/admin' in m.url and '✓ Admin' in m.locator('#who').inner_text(), m.locator('#who').inner_text())
    m.fill('#key', KEY); m.check('#remember'); m.click('#sload'); m.wait_for_timeout(1200)
    check('admin səhifəsində statistika açılır', 'Ümumi istifadəçi' in m.locator('#stats').inner_text())
    m.reload(); m.wait_for_timeout(1500)
    check('«yadda saxla» ilə açar qalır və statistika özü yüklənir', 'Ümumi istifadəçi' in m.locator('#stats').inner_text())
    m2.goto(BASE + '/admin.html'); m2.wait_for_timeout(1000); m2.fill('#key', KEY); m2.click('#sload'); m2.wait_for_timeout(1000)
    check('başqa hesab admin səhifəsində açarla da statistika görmür', 'admin deyil' in m2.locator('#smsg').inner_text() and m2.locator('#stats').inner_text().strip() == '', m2.locator('#smsg').inner_text())
    m3 = b.new_page(); m3.goto(BASE + '/admin.html'); m3.wait_for_timeout(900)
    check('girişsiz səhifə Google girişini istəyir', 'daxil olmamısan' in m3.locator('#who').inner_text())
    b.close()
check('JS xətası yoxdur', not errs, '; '.join(errs[:3]))
print('\nUĞURSUZ: ' + str(len(fails)) if fails else '\nHamısı keçdi ✓'); sys.exit(1 if fails else 0)
