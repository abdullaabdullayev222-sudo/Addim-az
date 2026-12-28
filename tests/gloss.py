"""Sözə toxunanda tərcümə və cavabdan sonra tərcümə — üç dildə. Server işləyərkən: python3 tests/gloss.py"""
import sys
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(' — '+str(i) if i and not c else ''))
    if not c:F.append(n)
L={'en':('a1-u1-l2',.97),'it':('ia1-u1-l2',.98),'es':('sa1-u1-l2',.98)}
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    for tl,(lid,lim) in L.items():
        m=b.new_page(viewport={'width':360,'height':740},has_touch=True);m.on('pageerror',lambda e:errs.append(str(e)));m.goto(B+'/')
        m.evaluate("t=>{localStorage.setItem('addim2',JSON.stringify({onboarded:1,goalAsked:1,itAnn:1,esAnn:1,nudgeDay:'2099-01-01',lvl:'a1',placed:'a1',tl:t}));localStorage.setItem('addim-tl',t)}",tl)
        m.goto(B+'/#course');m.reload();m.wait_for_timeout(1800)
        r=m.evaluate("""()=>{let n=0,k=0,bad=[];__TR.ALL.filter(z=>!z.x.review).forEach(z=>[0,1,2,3].forEach(q=>__TR.items(z.x,q).forEach(i=>{if(i.t==='learn')return;n++;const c=i.t==='mc'?i.o[0]:[].concat(i.en)[0],t=__TR.pair(i,c);if(t){k++;if(!t.a||!t.f||/___|undefined/.test(t.f+t.a))bad.push(i.q||c)}})));return {n,k,bad:bad.slice(0,5)}}""")
        check(f'{tl}: cavabdan sonra tərcümə — tapşırıqların {100*r["k"]/r["n"]:.1f}%-i',r['k']/r['n']>=lim and not r['bad'],r)
        # dərsi aç: söz kartı, toxunma
        m.evaluate("l=>{S.en&&(S.en.n=20);startLesson(l,0)}",lid);m.wait_for_timeout(400)
        for _ in range(3):
            if m.locator('.learn').count():break
            m.evaluate("document.querySelector('#lBox button.btn')?.click()");m.wait_for_timeout(250)
        check(f'{tl}: söz kartında toxunulan və yeni sözlər var',m.locator('.learn .gw').count()>1 and m.locator('.learn .gw.nw').count()>0,m.inner_text('#lBox')[:200])
        g=m.locator('.learn .gw').first;w=g.inner_text();g.click();m.wait_for_timeout(250);t=m.inner_text('#gwTip')
        bx=m.evaluate("(()=>{const r=document.getElementById('gwTip').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&getComputedStyle(document.getElementById('gwTip')).opacity>0.5})()")
        check(f'{tl}: sözə toxunanda tərcümə pəncərəsi ekran daxilində çıxır',t.startswith(w) and len(t)>len(w)+2 and bx,t)
        m.screenshot(path=f'/tmp/gl_{tl}_learn.png');m.mouse.click(180,60);m.wait_for_timeout(250);check(f'{tl}: başqa yerə toxunanda bağlanır',m.evaluate("document.getElementById('gwTip').className")=='')
        # tapşırıqlar: səhv və düz cavabdan sonra tərcümə
        seen=set();shot=0
        for _ in range(60):
            if not m.evaluate('!!LS'):break
            k=m.evaluate("LS.items[LS.i]&&LS.items[LS.i].t")
            if m.locator('.fb #lNext').count():m.locator('#lNext').first.click();m.wait_for_timeout(20);continue
            if k=='learn':m.click('#lNext');m.wait_for_timeout(20);continue
            if k in('mc','listen'):
                q=m.locator('.q .gw').count();txt=m.inner_text('.q')
                if 'nə deməkdir' in txt and q:check(tl+': cavab sualda açılmır',False,txt)
                m.evaluate("()=>{const i=LS.items[LS.i],r=i.t==='listen'?i.en:i.o[0];[...document.querySelectorAll('.opt')].find(b=>b.textContent===r).click()}")
            elif k in('order','dict'):
                nw=m.locator('#oBank .chip.nw')
                if nw.count():
                    nw.first.click();m.wait_for_timeout(120);tip=m.inner_text('#gwTip')
                    if not tip:check(tl+': yeni söz kartında tərcümə',False)
                    seen.add('chip')
                else:m.locator('#oBank .chip').first.click()
                m.click('#oChk')
            elif k=='speak':seen.add('speakgw') if m.locator('.spksay .gw').count() else 0;m.click('#kSkip');m.wait_for_timeout(20);continue
            m.wait_for_timeout(30)
            if m.locator('.fbtr').count():
                seen.add(k)
                if k in('order','dict') and shot<1:m.wait_for_timeout(200);m.screenshot(path=f'/tmp/gl_{tl}_fb.png',full_page=True);shot+=1
        check(f'{tl}: seçim, dinləmə, sıralama və diktədən sonra tərcümə çıxır',{'mc','listen','order'}<=seen and 'speakgw' in seen,seen)
        m.close()
    check('JS xətası yoxdur',not errs,errs[:3])
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ: '+'; '.join(F)));sys.exit(1 if F else 0)
