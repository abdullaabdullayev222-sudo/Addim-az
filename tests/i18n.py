"""İnterfeys dili: AZ / EN keçidi, EN-də izahlar ingiliscə + «Azərbaycanca» düyməsi."""
import json, urllib.request, re
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
AZ=re.compile(r'[əğıöüçşƏĞİÖÜÇŞ]')
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else ''))
    if not c: fails.append(n)
def post(p,b):
    r=urllib.request.Request(BASE+p,data=json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove('on')});const b=document.getElementById('dBan');if(b)b.remove()")
LEFT="""(()=>{const out=[];const w=document.createTreeWalker(document.querySelector('#VIEW')||document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const p=n.parentElement;if(!p||!p.offsetParent||p.closest('script,style,[data-noi18n],[lang]:not(html),.opt,.opts,.chip,.extab,.uhead span,.unit small'))continue;const t=n.data.trim();if(t&&/[əğıöüçşƏĞİÖÜÇŞ]/.test(t.replace(/Addım/g,''))&&!/^\S+ [A-ZƏÖÜÇŞĞİ]\.$/.test(t)&&t.length>1)out.push(t)}return out})()"""
with sync_playwright() as p:
    b=p.chromium.launch(); m=b.new_page(viewport={'width':400,'height':860}); m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    uid=m.evaluate('S.uid'); code=post('/api/admin',{'key':'test-admin-key-123','action':'create','days':7,'count':1})['codes'][0]
    post('/api/premium',{'id':uid,'code':code})
    m.evaluate("S.onboarded=1;S.prem={until:Date.now()+864e5};S.en={n:20,t0:0};save()"); close(m)
    check('başlıqda AZ / EN düyməsi, standart AZ', m.locator('#langBtn').count()==1 and m.inner_text('#langBtn').strip()=='AZ')
    nav_az=m.inner_text('nav') if m.locator('nav').count() else m.inner_text('body')
    m.click('#langBtn'); m.wait_for_timeout(900)
    check('EN seçildi və yadda qaldı', m.evaluate("localStorage.getItem('addim-lang')")=='en' and m.inner_text('#langBtn').strip()=='EN')
    body=m.inner_text('body')
    check('menyu ingiliscə (Course, Games, League)', all(w in body for w in ['Course','Games','League']), body[:300])
    m.screenshot(path='/tmp/xt/en_home.png')
    left=m.evaluate(LEFT.replace('VIEW','v-home'))
    check('ana səhifədə Azərbaycan dilində mətn qalmayıb', len(left)<=1, left[:8])
    for v in ['course','games','league','profile','practice']:
        m.evaluate(f"location.hash='{v}'"); m.wait_for_timeout(1300); close(m)
        left=m.evaluate(LEFT.replace('VIEW','v-'+v))
        check(f'{v}: tərcümə olunmamış mətn ≤ 3', len(left)<=3, left[:10])
        if v=='games': m.screenshot(path='/tmp/xt/en_games.png')
    # dərs: qrammatika EN + Azərbaycanca düyməsi
    m.evaluate("location.hash='course'"); m.wait_for_timeout(300); close(m)
    m.evaluate("S.parts={};S.course={};save();startLesson('a1-u3-l1',0)"); m.wait_for_timeout(700)
    t=m.inner_text('#lBox')
    check('dərsdən əvvəl qrammatika ingiliscə', 'When do we use it?' in t and 'Typical mistakes' in t and 'before the lesson' in t.lower(), t[:200])
    m.screenshot(path='/tmp/xt/en_gram.png')
    m.click('.grt .grlang >> nth=0'); m.wait_for_timeout(200)
    t2=m.inner_text('.grt >> nth=0')
    check('«Azərbaycanca» düyməsi izahı Azərbaycan dilində açır', 'Nə vaxt işlənir?' in t2 and 'When do we use it?' not in t2, t2[:150])
    m.click('#grStart'); m.wait_for_timeout(400)
    # ilk tapşırıq: learn və ya mc
    for _ in range(12):
        tt=m.evaluate("(()=>{const L=__A.LS;return L.items[L.i].t})()")
        if tt=='learn':
            lt=m.inner_text('#lBox')
            check('öyrənmə kartı ingiliscə + Azərbaycanca düyməsi', m.locator('#lBox .dlb').count()>=1 and not AZ.search(m.inner_text('#lBox .learn h3 .dlen')), lt[:200])
            m.click('#lNext'); m.wait_for_timeout(300); continue
        if tt=='mc':
            opts=[x.strip() for x in m.locator('#lBox .opt').all_inner_texts()]
            q=m.inner_text('#lBox .q')
            m.click('#lBox .opt >> nth=0'); m.wait_for_timeout(400)
            fb=m.inner_text('#lBox .fb')
            check('cavab izahı ingiliscə (📘 Grammar / English explanation)', 'Grammar' in fb or 'Correct' in fb, fb[:200])
            m.screenshot(path='/tmp/xt/en_fb.png')
            break
        if m.locator('#lNext').count(): m.click('#lNext')
        elif m.locator('#kSkip').count(): m.click('#kSkip')
        m.wait_for_timeout(300)
    # cavab variantları (Azərbaycan sözləri) tərcümə olunmamalıdır
    raw=m.evaluate("(()=>{const L=__A.LS,it=L.items[L.i];return it.o||[]})()")
    shown=[x.strip() for x in m.locator('#lBox .opt').all_inner_texts()]
    check('cavab variantları dəyişdirilmir (dərs materialı)', sorted(raw)==sorted(shown), (raw,shown))
    # yenidən AZ
    m.evaluate("location.hash='home'"); m.wait_for_timeout(500); close(m)
    m.click('#langBtn'); m.wait_for_timeout(600)
    check('AZ-yə qayıdanda mətnlər bərpa olunur', 'Kurs' in m.inner_text('body') and 'Course' not in m.inner_text('body'))
    m.click('#langBtn'); m.wait_for_timeout(300); m.reload(); m.wait_for_timeout(1500)
    check('yenidən açanda EN qalır', 'Course' in m.inner_text('body'))
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('FAILS:',fails); import sys; sys.exit(1 if fails else 0)
