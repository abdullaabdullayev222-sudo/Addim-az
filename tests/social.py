"""Addım — pilləli liqalar, dostlar, hədiyyə Premium, Premium oyunlar, dinləmə səsinin əvvəlcədən yüklənməsi."""
import json, urllib.request
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:8790'; fails = []; errs = []
def check(n, c, i=''):
    print(('  OK  ' if c else '  FAIL ') + n + (('  — ' + str(i)[:200]) if i and not c else ''))
    if not c: fails.append(n)
def get(p): return json.load(urllib.request.urlopen(BASE + p))
def post(p, b):
    r = urllib.request.Request(BASE + p, data=json.dumps(b).encode(), headers={'content-type': 'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>document.getElementById(i).classList.remove('on','dark'))")
def page(b, name=None):
    ctx = b.new_context(viewport={'width': 400, 'height': 860}); m = ctx.new_page(); m.on('pageerror', lambda e: errs.append(str(e)))
    m.goto(BASE + '/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    close(m)
    if name:
        m.evaluate("location.hash='profile'"); m.wait_for_timeout(400); m.fill('#pName', name); m.click('#pSave'); m.wait_for_timeout(900); close(m)
    return m

with sync_playwright() as p:
    b = p.chromium.launch()
    # ---------- pilləli liqalar ----------
    get('/__test/prevtier')
    r1, r7, r12 = get('/api/board?id=tierusr-0001'), get('/api/board?id=tierusr-0007'), get('/api/board?id=tierusr-0012')
    check('1-ci yer: Gümüşdən Qızıla yüksəldi', r1['tier'] == 2 and r1['move']['dir'] == 1 and r1['move']['rank'] == 1, r1.get('move'))
    check('7-ci yer: Gümüşdə qaldı (ilk 10)', r7['tier'] == 1 and r7['move']['dir'] == 0, r7.get('move'))
    check('12-ci yer: Bürüncə endi', r12['tier'] == 0 and r12['move']['dir'] == -1, r12.get('move'))
    r5, r6, r10, r11 = [get('/api/board?id=tierusr-%04d' % i)['tier'] for i in (5, 6, 10, 11)]
    check('sərhədlər: 5 → yüksəlir, 6 → qalır, 10 → qalır, 11 → enir', (r5, r6, r10, r11) == (2, 1, 1, 0), (r5, r6, r10, r11))
    check('top-3 medal alır (Gümüş liqası)', r1['medal'] and r1['medal']['place'] == 1 and r1['medal']['league'] == 't1')
    check('Qızıl liqasının cədvəli ayrıdır', r1['league'] == 't2' and r1['tierName'] == 'Qızıl')
    for i in range(110):
        post('/api/board', {'id': 'bulkuser-%04d' % i, 'name': 'Oyunçu %d' % i, 'color': i % 9, 'xp': 10 + i})
    big = get('/api/board?id=bulkuser-0001')
    check('liqada 100 nəfərə qədər sıralama görünür', len(big['top']) == 100 and big['total'] >= 110, len(big['top']))
    check('cavabda gizli uid yoxdur (yalnız açıq pid)', 'bulkuser' not in json.dumps(big['top']) and all(x.get('pid') for x in big['top']))

    m = page(b, 'Abdulla')
    m.evaluate("location.hash='league'"); m.wait_for_timeout(1500)
    t = m.inner_text('#boardM')
    check('liqa: «Bürünc liqası», 8 pilləli nərdivan, qaydalar', 'Bürünc liqası' in t and m.locator('#boardM .tladder .tl').count() == 8 and 'İlk 5' in t)
    check('yüksəliş zonası xətti', m.locator('#boardM .zone.up').count() == 1)
    m.evaluate("S.me.id='tierusr-0001';S.moveSeen=null;S.medalSeen='x'"); m.evaluate("__A.sync()"); m.wait_for_timeout(1800)
    ct0 = m.inner_text('#celBox') if m.locator('#cel.on').count() else ''
    check('əvvəlcə medal mərasimi (Çempion)', 'Çempion' in ct0, ct0[:80])
    m.click('#celOk'); m.wait_for_timeout(1200)
    ct = m.inner_text('#celBox') if m.locator('#cel.on').count() else ''
    check('yüksəliş mərasimi: «Qızıl liqasına yüksəldin»', 'Qızıl liqasına yüksəldin' in ct, ct[:120])
    m.screenshot(path='/tmp/s_move.png'); close(m)
    m.evaluate("S.me.id=S.uid"); m.evaluate("__A.sync()"); m.wait_for_timeout(1200); m.screenshot(path='/tmp/s_league.png', full_page=True)

    # ---------- dostlar ----------
    a = m; bb = page(b, 'Leyla')
    a.evaluate("addXP(300)"); bb.evaluate("addXP(250)"); a.wait_for_timeout(2500); close(a); close(bb); a.evaluate("__A.sync()"); bb.evaluate("__A.sync()"); a.wait_for_timeout(800)
    a.evaluate("location.hash='home'"); a.wait_for_timeout(200); a.evaluate("location.hash='league'"); a.wait_for_timeout(1500)
    rows = a.locator('#boardM [data-pi]')
    idx = a.evaluate("__A.BOARD.top.findIndex(x=>x.name==='Leyla')")
    check('Leyla liqada görünür', idx >= 0, idx)
    close(a); a.wait_for_timeout(300)
    a.locator(f'#boardM [data-pi="{idx}"]').first.click(timeout=8000); a.wait_for_timeout(700)
    check('oyunçu kartı: pillə, seriya, XP, «Dostluq göndər»', 'Bürünc' in a.inner_text('#sheet') and a.locator('#pcReq').count() == 1)
    a.click('#pcReq'); a.wait_for_timeout(900)
    check('sorğu göndərildi', a.evaluate("__social.FR.outgoing.length") == 1)
    bb.evaluate("location.hash='home'"); bb.wait_for_timeout(200); bb.evaluate("location.hash='profile'"); bb.wait_for_timeout(1500)
    check('Leylanın profilində gələn sorğu', 'Abdulla' in bb.inner_text('#frCard') and bb.locator('#frCard .fac').count() == 1)
    close(bb); bb.click('#frCard .fac', timeout=8000); bb.wait_for_timeout(1200)
    check('qəbul edildi → dost siyahısında', bb.locator('#frCard .frow[data-p]').count() == 1)
    a.evaluate("location.hash='home'"); a.wait_for_timeout(200); a.evaluate("location.hash='profile'"); a.wait_for_timeout(1500)
    check('Abdullanın da dostu var (irəliləyiş: seriya, XP, bu gün)', 'Leyla' in a.inner_text('#frCard') and 'XP' in a.inner_text('#frCard'))
    a.click('#frCard .fpk'); a.wait_for_timeout(500)
    check('dürtmə pəncərəsi: hazır mesajlar', a.locator('#pMsgs .pmsg').count() == 5)
    a.click('.ptab[data-k="nudge"]'); a.wait_for_timeout(200); a.click('#pMsgs .pmsg[data-i="1"]'); a.wait_for_timeout(900)
    lpid = a.evaluate("__social.FR.friends[0].pid")
    again = post('/api/friends', {'uid': a.evaluate('S.uid'), 'action': 'poke', 'pid': lpid, 'kind': 'nudge', 'msg': 0})
    check('eyni gün ikinci dürtmə olmur', again.get('error') == 'already', again)
    bb.evaluate("__social.frInbox()"); bb.wait_for_timeout(1500)
    check('Leyla dürtməni görür', 'dürtdülər' in bb.inner_text('#sheet') and 'Seriyan təhlükədədir' in bb.inner_text('#sheet'), bb.inner_text('#sheet')[:100])
    close(bb)
    stranger = post('/api/friends', {'uid': 'strangeruser-01', 'action': 'poke', 'pid': lpid, 'kind': 'nudge', 'msg': 0})
    check('dost olmayan dürtə bilmir', stranger.get('error') in ('no_profile', 'not_friends'), stranger)
    link = a.input_value('#frLnk')
    c = page(b, 'Nigar'); c.evaluate("addXP(30)"); c.wait_for_timeout(2500); close(c); c.evaluate("__A.sync()"); c.wait_for_timeout(600)
    c.goto(link); c.wait_for_timeout(1800)
    check('dost linki açılır → kart + «Dostluq göndər»', 'Abdulla' in c.inner_text('#sheet') and c.locator('#pcReq').count() == 1, c.inner_text('#sheet')[:100])
    a.screenshot(path='/tmp/s_friends.png', full_page=True)

    # ---------- hədiyyə Premium ----------
    g = page(b)
    g.evaluate("S.uid='gift-user-0001';S.onboarded=1;delete S.trial;S.prem={until:0};save()")
    check('hədiyyədən əvvəl Premium deyil', not g.evaluate("__A.isPrem()"))
    g.evaluate("__social.giftCheck()"); g.wait_for_timeout(1500)
    check('5 günlük hədiyyə: pəncərə + Premium aktiv', 'hədiyyə' in g.inner_text('#sheet').lower() and g.evaluate("__A.isPrem()") and abs(g.evaluate("(S.prem.until-Date.now())/864e5") - 5) < 0.1)
    g.screenshot(path='/tmp/s_gift.png'); close(g)
    again = post('/api/premium', {'id': 'gift-user-0001', 'action': 'trial'})
    check('hədiyyə ikinci dəfə verilmir', again.get('already') is True and not again.get('ok'))
    g.evaluate("S.trial.until=Date.now()-1000;S.prem.until=Date.now()-1000;save()"); g.evaluate("__social.giftShow()"); g.wait_for_timeout(500)
    check('5 gün sonra: «Premium-u saxlamaq istəyirsən?»', 'saxlamaq istəyirsən' in g.inner_text('#sheet') and g.locator('#gfKeep').get_attribute('href') == '#premium')
    close(g); g.evaluate("__social.giftShow()"); g.wait_for_timeout(300)
    check('təklif bir dəfə göstərilir', not g.locator('#sheet.on').count())

    # artıq Premium olan istifadəçi: hədiyyə üstünə 5 gün əlavə olunur, il göstərilir
    h = page(b)
    code = post('/api/admin', {'key': 'test-admin-key-123', 'action': 'create', 'days': 365, 'count': 1})['codes'][0]
    post('/api/premium', {'id': 'gift-user-0002', 'code': code})
    h.evaluate("S.uid='gift-user-0002';S.onboarded=1;delete S.trial;save()"); h.evaluate("__social.giftCheck()"); h.wait_for_timeout(1500)
    ht = h.inner_text('#sheet'); days = h.evaluate("(S.prem.until-Date.now())/864e5")
    check('artıq Premium: «üstünə 5 gün», tarix ilə (370 gün)', 'üstünə 5 gün' in ht and abs(days - 370) < 0.1 and h.evaluate("azDate(S.prem.until)") in ht and h.evaluate("String(new Date(S.prem.until).getFullYear())") in ht, ht[:160])
    close(h); h.evaluate("location.hash='home'"); h.wait_for_timeout(200); h.evaluate("location.hash='profile'"); h.wait_for_timeout(800)
    check('profildə Premium tarixi «gün ay il» formatında', h.evaluate("azDate(S.prem.until)") in h.inner_text('#pBox'))
    # ---------- Premium oyunlar ----------
    n = page(b)
    n.evaluate("location.hash='games'"); n.wait_for_timeout(800)
    check('oyunlar səhifəsində 2 Premium oyun', 'Söz Ovu' in n.inner_text('#gsBox') and 'Səs Detektivi' in n.inner_text('#gsBox'))
    n.click('#gsWord'); n.wait_for_timeout(400)
    check('pulsuz istifadəçi üçün Söz Ovu kilidli', 'Premium' in n.inner_text('#sheet'))
    close(n)
    g.evaluate("S.prem.until=Date.now()+864e5;S.trial.endShown=1;save()"); g.evaluate("location.hash='games'"); g.wait_for_timeout(800)
    g.click('#gsWord'); g.wait_for_timeout(1200)
    W = g.evaluate("__pg.WH.words.map(w=>w.cells)")
    check('Söz Ovu: 8×8 şəbəkə, ən az 4 söz, bayquş', g.locator('#whG .wc').count() == 64 and len(W) >= 4 and g.locator('#gBox .chr.owl').count() == 1, len(W))
    def center(i):
        bx = g.locator(f'#whG .wc[data-i="{i}"]').bounding_box(); return bx['x'] + bx['width'] / 2, bx['y'] + bx['height'] / 2
    # 1-ci söz: sürüşdürmə ilə
    x0, y0 = center(W[0][0]); x1, y1 = center(W[0][-1])
    g.mouse.move(x0, y0); g.mouse.down(); g.mouse.move((x0 + x1) / 2, (y0 + y1) / 2, steps=4); g.mouse.move(x1, y1, steps=4); g.mouse.up(); g.wait_for_timeout(400)
    check('sürüşdürərək söz tapılır', g.evaluate("__pg.WH.found") == 1)
    for cells in W[1:]:
        g.mouse.click(*center(cells[0])); g.wait_for_timeout(120); g.mouse.click(*center(cells[-1])); g.wait_for_timeout(250)
    check('toxun-toxun ilə bütün sözlər tapıldı', g.evaluate("__pg.WH.found") == len(W), g.evaluate("__pg.WH.found"))
    g.wait_for_timeout(2200)
    check('Söz Ovu nəticə ekranı', 'söz tapıldı' in g.inner_text('#gQ'))
    g.screenshot(path='/tmp/s_word.png')
    g.evaluate("location.hash='games'"); g.wait_for_timeout(700); close(g)
    g.click('#gsDet'); g.wait_for_timeout(1000)
    check('Səs Detektivi: pişik detektiv', g.locator('#gBox .chr.cat').count() == 1)
    for k in range(8):
        g.wait_for_function("__pg.DT&&(__pg.DT.done||!__pg.DT.lock)", timeout=12000)
        if g.evaluate("__pg.DT.done"): break
        i = g.evaluate("__pg.DT.R[__pg.DT.i].i"); g.click(f'#dS .dw[data-k="{i}"]'); g.wait_for_timeout(300)
        if k == 0: g.screenshot(path='/tmp/s_det.png')
        g.wait_for_timeout(1300)
    g.wait_for_timeout(800)
    check('detektiv: bütün səhv sözlər tapıldı', g.evaluate("__pg.DT.correct") == g.evaluate("__pg.DT.R.length") and 'şübhəli tapıldı' in g.inner_text('#gQ'))
    fakes = g.evaluate("__pg.dtBuild('b1').map(r=>[r.orig.toLowerCase(),r.fake.toLowerCase(),r.toks.join(' ')!==r.s])")
    check('detektiv: dəyişdirilmiş söz həmişə fərqlidir', all(o != f and d for o, f, d in fakes), fakes[:3])

    # ---------- dinləmə: səs əvvəlcədən yüklənir ----------
    g.evaluate("location.hash='games'"); g.wait_for_timeout(500)
    g.evaluate("__games.soloGame()"); g.wait_for_timeout(300)
    nq = g.evaluate("__games.G.qs.filter(q=>q.k==='listen').length")
    pre = g.evaluate("(()=>{const G=__games.G;return G.qs.filter(q=>q.k==='listen').every(q=>__games.GAU[q.a])})()")
    check('oyun başlayan kimi dinləmə səsləri yüklənir', nq > 0 and pre, (nq, pre))
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('NƏTİCƏ:', 'HAMISI KEÇDİ' if not fails else f'{len(fails)} XƏTA: ' + ', '.join(fails))
