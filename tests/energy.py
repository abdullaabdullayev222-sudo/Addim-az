"""Şimşəkciklər: dərs tamamlananda 6 gedir, səhv aparmır, ardıcıl düz cavablara hədiyyə."""
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else ''))
    if not c: fails.append(n)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove('on')});const b=document.getElementById('dBan');if(b)b.remove()")
with sync_playwright() as p:
    b=p.chromium.launch(); m=b.new_page(viewport={'width':400,'height':860}); m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    m.evaluate("S.onboarded=1;S.prem={until:0};save()"); close(m)
    def run(scored,ok,best,mist=0):
        m.evaluate("S.parts={};S.course={};S.en={n:20,t0:0};save();drawEnergy()"); close(m)
        m.evaluate("startLesson('a1-u1-l1',0)"); m.wait_for_timeout(300)
        start=m.evaluate("enNow()")
        for _ in range(mist):
            m.evaluate("answered(false,'x','',null)"); m.wait_for_timeout(50)
        aftermist=m.evaluate("enNow()")
        m.evaluate(f"LS.intro=false;LS.scored={scored};LS.ok={ok};LS.best={best};LS.i=LS.items.length;renderStep()"); m.wait_for_timeout(500)
        return start,aftermist,m.evaluate("enNow()"),m.inner_text('#lBox')
    s,am,e,t=run(10,10,10)
    check('dərsə başlayanda şimşəkcik getmir', s==20, s)
    check('səhvsiz dərs: −6 +3 hədiyyə = 17', e==17 and '+3 şimşəkcik hədiyyə' in t and 'Heç bir səhv' in t, (e,t[:300]))
    m.screenshot(path='/tmp/xt/en_perfect.png')
    s,am,e,t=run(12,9,7,mist=3)
    check('səhv cavablar şimşəkcik aparmır', am==20, am)
    check('ardıcıl 7 düz (səhvlə): −6 +2 = 16', e==16 and 'Ardıcıl 7 düz cavab' in t, (e,t[:300]))
    s,am,e,t=run(12,7,4)
    check('ardıcıllıq yoxdursa: −6 = 14, hədiyyə yoxdur', e==14 and 'hədiyyə' in t and '+2 şimşəkcik' not in t, (e,t[:300]))
    # 20 → 3 dərs, 4-cü üçün hədiyyə lazımdır
    m.evaluate("S.en={n:2,t0:Date.now()};save();location.hash='course'"); m.wait_for_timeout(300); close(m)
    m.evaluate("S.parts={};startLesson('a1-u1-l1',0)"); m.wait_for_timeout(300)
    check('6-dan az qalıbsa yeni dərs açılmır', m.evaluate("location.hash")!='#lesson' and 'bitdi' in m.inner_text('#shT'))
    check('pəncərədə yeni qayda yazılıb', 'tamamlayanda' in m.inner_text('#sheet') and 'hədiyyə' in m.inner_text('#sheet'))
    m.evaluate("S.en.t0=Date.now()-12.1*3600e3;save()"); check('12 saatdan sonra tam dolur', m.evaluate("enNow()")==20)
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('FAILS:',fails); import sys; sys.exit(1 if fails else 0)
