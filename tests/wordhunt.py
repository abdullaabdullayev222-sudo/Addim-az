"""Söz ovu: heç bir söz sağdan sola getmir (hər dil, hər səviyyə)."""
import sys
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(' — '+str(i)[:200] if i else ''))
    if not c:F.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();errs=[]
    for tl,lvs in (('en',['a1','a2','b1','b2','c1']),('it',['a1','a2','b1','b2']),('es',['a1','a2','b1'])):
        m=b.new_page(viewport={'width':360,'height':780});m.on('pageerror',lambda e:errs.append(str(e)));m.goto(B+'/')
        m.evaluate("t=>{localStorage.setItem('addim2',JSON.stringify({onboarded:1,goalAsked:1,itAnn:1,esAnn:1,nudgeDay:'2099-01-01',lvl:'b1',placed:'b1',tl:t}));localStorage.setItem('addim-tl',t)}",tl)
        m.goto(B+'/#games');m.reload();m.wait_for_timeout(1500)
        r=m.evaluate("""lvs=>{const o={n:0,back:0,few:0,bad:0,dirs:{}};for(const lv of lvs)for(let k=0;k<150;k++){const g=__pg.whBuild(lv);if(g.words.length<4)o.few++;for(const w of g.words){o.n++;const c=w.cells,dr=Math.floor(c[1]/g.N)-Math.floor(c[0]/g.N),dc=c[1]%g.N-c[0]%g.N;if(dc<0)o.back++;if(c.map(i=>g.grid[i]).join('')!==w.w)o.bad++;const k2=dr+','+dc;o.dirs[k2]=(o.dirs[k2]||0)+1}}return o}""",lvs)
        check(f'{tl}: sağdan sola söz yoxdur, diaqonal var, torlar düzgündür',r['back']==0 and r['bad']==0 and r['few']==0 and '1,1' in r['dirs'] and '-1,1' in r['dirs'],r)
        if tl=='en':
            m.evaluate("__pg.wordHunt({lv:'b1'})");m.wait_for_timeout(800);t=m.inner_text('#gBox');check('izah mətnində ← yoxdur','↗' in t and '←' not in t);m.screenshot(path='/tmp/wh.png')
            c=m.evaluate("__pg.WH.words[0].cells");[m.locator(f'.wc[data-i="{i}"]').click() for i in (c[0],c[-1])];m.wait_for_timeout(400);check('söz tapılır',m.evaluate('__pg.WH.found')==1)
    check('JS xətası yoxdur',not errs,errs)
sys.exit(1 if F else 0)
