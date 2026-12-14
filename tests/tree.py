"""Yolkanı bəzə — Yeni il oyunu testləri."""
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else ''))
    if not c: fails.append(n)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove('on')});const b=document.getElementById('dBan');if(b)b.remove()")
def page(b,lv='a1'):
    ctx=b.new_context(viewport={'width':400,'height':860}); m=ctx.new_page(); m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    m.evaluate(f"S.me={{id:S.uid,name:'Test',color:2}};S.onboarded=1;S.lvl='{lv}';save()"); close(m); return m
def cur(m): return m.evaluate("(()=>{const x=__tree.XT;if(!x||x.done)return null;const r=x.R[x.i];return {i:x.i,k:r.k,en:r.en,opts:r.opts,tiles:r.tiles,lock:x.lock}})()")
def solve(m,r,wrong=False):
    if r['k']=='pick':
        k=r['opts'].index(r['en'])
        if wrong: k=(k+1)%4
        m.click(f'.xopts button[data-k="{k}"]')
    else:
        used=[]; word=r['en'][::-1] if wrong and r['en']!=r['en'][::-1] else r['en']
        for ch in word:
            j=next(j for j,x in enumerate(r['tiles']) if x==ch and j not in used); used.append(j); m.click(f'#xTi button[data-k="{j}"]')
def wait_q(m,i):
    for _ in range(40):
        r=cur(m)
        if r is None or (r['i']==i and not r['lock'] and m.locator('.xopts button, #xTi button').count()): return r
        m.wait_for_timeout(150)
    return cur(m)
with sync_playwright() as p:
    b=p.chromium.launch()
    for lv in ['a1','a2','b1','b2','c1']:
        m=page(b,lv)
        ok=m.evaluate(f"(()=>{{let bad=0;for(let s=1;s<30;s++){{const R=__tree.xtBuild('{lv}',mulberry(s));if(!R||R.length!==10)bad++;else if(R.some(r=>r.k==='pick'?r.opts.length!==4||!r.opts.includes(r.en)||new Set(r.opts).size!==4:r.tiles.slice().sort().join('').indexOf('')<0||!r.en.split('').every(c=>r.tiles.includes(c))))bad++}}return bad}})()")
        check(f'{lv}: 30 oyun quruldu, variantlar düzgündür', ok==0, ok); m.context.close()
    m=page(b)
    m.evaluate("location.hash='games'"); m.wait_for_timeout(1500)
    check('zalda «Yolkanı bəzə» kartı (Yeni il mövsümü)', m.locator('#gsTree').count()==1 and 'Hamı üçün' in m.inner_text('#gsTree'))
    m.screenshot(path='/tmp/xt/hall.png')
    m.click('#gsTree'); m.wait_for_timeout(1200)
    check('oyun açıldı: yolka, 9 boş yer + ulduz yeri', m.locator('#xtT .gh').count()==10)
    m.screenshot(path='/tmp/xt/q1.png')
    # 1: düz (pick), 2: bir dəfə səhv sonra düz (spell), 3: iki dəfə səhv → itir (pick), qalanı düz, 5-də ipucu
    for i in range(10):
        r=wait_q(m,i)
        if r is None: break
        if i==1:
            solve(m,r,wrong=True); m.wait_for_timeout(900); r=wait_q(m,1)
            check('səhv yazanda hərflər qırmızı olub geri qayıdır', m.locator('#xS i.f').count()<len(r['en']))
            m.evaluate("document.querySelectorAll('#xS i').length")
            # mövcud doğru prefiksdən davam
            typed=m.evaluate("__tree.XT.typed.length")
            used=m.evaluate("__tree.XT.typed.slice()")
            for ch in r['en'][typed:]:
                j=next(j for j,x in enumerate(r['tiles']) if x==ch and j not in used); used.append(j); m.click(f'#xTi button[data-k="{j}"]')
        elif i==2:
            solve(m,r,wrong=True); m.wait_for_timeout(300); k=r['opts'].index(r['en']); kk=(k+2)%4
            m.click(f'.xopts button[data-k="{kk}"]'); m.wait_for_timeout(300)
            check('iki səhv seçim → bəzək düşür, düz cavab göstərilir', m.locator('.xopts button.ok').count()==1)
        elif i==4 and r['k']=='spell':
            m.click('#xHi'); m.wait_for_timeout(200)
            check('ipucu birinci hərfi qoyur', m.locator('#xS i.h').count()==1)
            used=m.evaluate("__tree.XT.typed.slice()")
            for ch in r['en'][1:]:
                j=next(j for j,x in enumerate(r['tiles']) if x==ch and j not in used); used.append(j); m.click(f'#xTi button[data-k="{j}"]')
        elif i==6 and r['k']=='spell':
            # klaviatura ilə
            for ch in r['en']: m.keyboard.press(ch)
        else: solve(m,r)
        m.wait_for_timeout(500)
        if i==3: m.screenshot(path='/tmp/xt/mid.png')
    m.wait_for_timeout(2600)
    st=m.evaluate("(()=>{const x=__tree.XT;return {done:x.done,c:x.correct,o:x.o.filter(Boolean).length,star:x.star,res:x.res.filter(Boolean).length,gifts:x.gifts}})()")
    check('oyun bitdi: 9 düz, 8 bəzək + ulduz, 2 hədiyyə', st['done'] and st['c']==9 and st['o']==8 and st['star'] and st['gifts']==2, st)
    check('nəticə: xal, XP, «Yenə oyna», duel düyməsi yoxdur', m.locator('#xtRes .gbig').count()==1 and m.locator('#pgAgain').count()==1 and m.locator('#pgDuel').count()==0)
    check('sözlər siyahısı: 9 tapılan, 1 tapılmayan', m.locator('#xtRes .xw.y').count()==9 and m.locator('#xtRes .xw.n').count()==1)
    m.screenshot(path='/tmp/xt/end.png', full_page=True)
    best=m.evaluate("GM().best_x||0"); check('rekord yadda saxlandı', best>0)
    m.click('#pgAgain'); m.wait_for_timeout(1000)
    check('«Yenə oyna» yeni oyun açır', m.evaluate("!__tree.XT.done&&__tree.XT.i===0"))
    m.evaluate("location.hash='games'"); m.wait_for_timeout(1200)
    check('çıxanda oyun dayanır', m.evaluate("__tree.XT.done"))
    check('zal kartında öz yolkan görünür', m.locator('#gsTree .xtree .orn').count()>=8)
    m.screenshot(path='/tmp/xt/hall2.png')
    # mövsümdən kənar: kart yoxdur
    m.evaluate("window.isXmas=()=>false;location.hash='home'"); m.wait_for_timeout(300); m.evaluate("location.hash='games'"); m.wait_for_timeout(1200)
    check('Yeni il mövsümü bitəndə kart gizlənir', m.locator('#gsTree').count()==0)
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('FAILS:',fails); import sys; sys.exit(1 if fails else 0)
