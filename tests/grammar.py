"""Qrammatika: dərsdən əvvəl bələdçi (Premium ətraflı, pulsuz qısa), cavabdan sonra izah, 📘 düyməsi."""
import json, urllib.request
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else ''))
    if not c: fails.append(n)
def post(p,b):
    r=urllib.request.Request(BASE+p,data=json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove('on')});const b=document.getElementById('dBan');if(b)b.remove()")
def page(b,prem):
    m=b.new_page(viewport={'width':400,'height':860}); m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    m.evaluate("S.onboarded=1;S.en={n:20,t0:0};save()")
    if prem:
        uid=m.evaluate('S.uid'); code=post('/api/admin',{'key':'test-admin-key-123','action':'create','days':7,'count':1})['codes'][0]
        post('/api/premium',{'id':uid,'code':code}); m.evaluate("S.prem={until:Date.now()+864e5};save()")
    else: m.evaluate("S.prem={until:0};save()")
    close(m); return m
def answer(m, right=True):
    """cari tapşırığa cavab ver (mc / listen / order / dict)"""
    for _ in range(40):
        close(m)
        if m.locator('#lBox .fb').count(): return True
        if m.locator('#lBox .learn').count() or m.locator('#kMic').count():
            if m.locator('#kSkip').count(): m.click('#kSkip')
            elif m.locator('#lNext').count(): m.click('#lNext')
            m.wait_for_timeout(150); continue
        it=m.evaluate("(()=>{const L=__A.LS,it=L.items[L.i];return {t:it.t,o:it.o||null,en:[].concat(it.en||'')[0]}})()")
        if it['t'] in ('mc','listen'):
            opts=m.locator('#lBox .opt'); n=opts.count()
            right_txt=it['o'][0] if it['o'] else None
            for j in range(n):
                tx=opts.nth(j).inner_text().strip()
                if (tx==right_txt)==right: opts.nth(j).click(); break
            m.wait_for_timeout(200); continue
        if m.locator('#oBank').count():
            if right:
                words=[w.rstrip('.,!?') for w in it['en'].split()]
                for w in words:
                    chip=m.locator('#oBank .chip:not(.used)', has_text=w).first
                    if chip.count(): chip.click()
            else: m.click('#oBank .chip >> nth=0')
            m.click('#oChk'); m.wait_for_timeout(200); continue
        m.wait_for_timeout(100)
    return m.locator('#lBox .fb').count()>0
with sync_playwright() as p:
    b=p.chromium.launch()
    # ---------- məzmun ----------
    m=page(b,True)
    info=m.evaluate("""(()=>{const G=window.GRAM,units=[];(window.COURSE||[]).forEach(l=>l.units.forEach(u=>units.push(u.id)));
      const miss=units.filter(u=>!(G.U[u]||[]).length);return {n:Object.keys(G.T).length,units:units.length,miss}})()""")
    check('hər bölmənin qrammatika bələdçisi var', info['n']>=70 and not info['miss'], info)
    # ---------- Premium: ətraflı ----------
    m.evaluate("S.parts={};S.course={};save();location.hash='course'"); m.wait_for_timeout(300); close(m)
    m.evaluate("startLesson('a1-u3-l1',0)"); m.wait_for_timeout(500)
    t=m.inner_text('#lBox')
    check('Premium: dərsdən əvvəl ətraflı qrammatika (forma, -s yazılışı, tipik səhvlər)', 'Present Simple' in t and 'Forma' in t and 'Tipik səhvlər' in t and '-s yazılışı' in t, t[:200])
    check('Premium: kilid/reklam yoxdur', m.locator('.grlock').count()==0)
    check('cədvəl və səsli nümunələr', m.locator('#lBox .grtb').count()>=2 and m.locator('#lBox [data-say]').count()>=4)
    m.screenshot(path='/tmp/xt/gr_prem.png', full_page=True)
    m.click('#grStart'); m.wait_for_timeout(400)
    check('«Dərsə başla» → ilk tapşırıq açılır', m.locator('#grStart').count()==0 and m.evaluate("__A.LS&&!__A.LS.intro"))
    # düz cavabda da izah
    got_ok=False; got_bad=False
    for k in range(8):
        it=m.evaluate("(()=>{const L=__A.LS;return L&&L.items[L.i]?L.items[L.i].t:null})()")
        if it in ('mc','order','listen','dict'):
            ok = (k%2==0)
            answer(m, ok); m.wait_for_timeout(200)
            has=m.locator('#lBox .fb .grfb').count()>0
            if ok and has: got_ok=True
            if not ok and has: got_bad=True
            if has and not got_ok: pass
            m.click('#lNext'); m.wait_for_timeout(200)
        else:
            close(m)
            if m.locator('#kSkip').count(): m.click('#kSkip')
            elif m.locator('#lNext').count(): m.click('#lNext')
            m.wait_for_timeout(200)
        if got_ok and got_bad: break
    check('Premium: DÜZ cavabdan sonra qrammatik izah', got_ok)
    check('Premium: SƏHV cavabdan sonra qrammatik izah', got_bad)
    m.click('#lGram'); m.wait_for_timeout(300)
    check('📘 düyməsi dərs zamanı bələdçini açır', 'Present Simple' in m.inner_text('#sheet') and m.locator('#sheet .grtb').count()>=1)
    close(m)
    # ---------- pulsuz: qısa ----------
    f=page(b,False)
    f.evaluate("S.parts={};S.course={};save();location.hash='course'"); f.wait_for_timeout(300); close(f)
    f.evaluate("startLesson('b1-u3-l1',0)"); f.wait_for_timeout(500)
    t=f.inner_text('#lBox')
    check('pulsuz: qısa qaydalar göstərilir', 'Conditional' in t and f.locator('#lBox .grk li').count()>=3)
    check('pulsuz: ətraflı cədvəllər yoxdur, Premium kilidi var', f.locator('#lBox .grtb').count()==0 and f.locator('#lBox .grlock').count()==1)
    f.screenshot(path='/tmp/xt/gr_free.png', full_page=True)
    f.click('#grStart'); f.wait_for_timeout(300)
    ok_has=None; bad_has=None
    for k in range(10):
        it=f.evaluate("(()=>{const L=__A.LS;return L&&L.items[L.i]?L.items[L.i].t:null})()")
        if it in ('mc','order','listen','dict'):
            want = ok_has is None
            answer(f, want); f.wait_for_timeout(200)
            has=f.locator('#lBox .fb .grfb').count()>0
            if want: ok_has=has
            else: bad_has=has
            if bad_has: f.screenshot(path='/tmp/xt/gr_free_bad.png')
            f.click('#lNext'); f.wait_for_timeout(200)
        else:
            close(f)
            if f.locator('#kSkip').count(): f.click('#kSkip')
            elif f.locator('#lNext').count(): f.click('#lNext')
            f.wait_for_timeout(200)
        if ok_has is not None and bad_has is not None: break
    check('pulsuz: düz cavabda əlavə izah yoxdur', ok_has is False, ok_has)
    # pulsuz səhv cavabda: cümlədə quruluş tapılsa — 1 qısa qeyd
    check('pulsuz: səhvdə ən çox 1 qısa qeyd', bad_has is not None and f.locator('.grfb p').count()<=1)
    # təkrar dərsdə və dairənin 2-ci hissəsində avtomatik bələdçi yoxdur
    f.evaluate("location.hash='course'"); f.wait_for_timeout(300); close(f)
    f.evaluate("S.parts={'a1-u1-l1':1};save();startLesson('a1-u1-l1',1)"); f.wait_for_timeout(400)
    check('dairənin 2-ci dərsində bələdçi avtomatik açılmır', f.locator('#grStart').count()==0)
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('FAILS:',fails); import sys; sys.exit(1 if fails else 0)
