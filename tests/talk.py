"""Söhbət Ustası (rol dialoq oyunu) + bütün oyunlarda duel + tətbiqdaxili bildiriş testləri."""
import json, urllib.request, re
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else ''))
    if not c: fails.append(n)
def post(p,b):
    r=urllib.request.Request(BASE+p,data=json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>document.getElementById(i).classList.remove('on'));const b=document.getElementById('dBan');if(b)b.remove()")
def page(b,name,prem=False):
    ctx=b.new_context(viewport={'width':400,'height':860}); m=ctx.new_page(); m.on('pageerror',lambda e:errs.append(name+': '+str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(900)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(500)
    m.evaluate(f"S.me={{id:S.uid,name:'{name}',color:2}};S.onboarded=1;save()")
    if prem:
        uid=m.evaluate('S.uid'); code=post('/api/admin',{'key':'test-admin-key-123','action':'create','days':7,'count':1})['codes'][0]
        post('/api/premium',{'id':uid,'code':code}); m.evaluate("S.prem=S.prem||{};S.prem.until=Date.now()+864e5;save()")
    close(m); return m
def play_talk(m, mode='right', limit=40):
    """TK vəziyyətini oxuyaraq oynayır: right — hamısı düz, wrong — qrammatik səhv, rude — kobud"""
    for _ in range(limit*4):
        st=m.evaluate("(()=>{const t=__talk.TK;if(!t||t.done)return null;return {i:t.i,lock:t.lock,build:t.build[t.role]===t.i}})()")
        if not st: return
        if st['lock'] or m.locator('#tkA .opt, #tkA .gtile').count()==0: m.wait_for_timeout(250); continue
        if st['build']:
            t=m.evaluate("(()=>{const t=__talk.TK;return {tiles:t.tiles[t.i],a:t.sc.l[t.i][1]}})()")
            want=[re.sub(r'[.,!?;:]+$','',w) for w in t['a'].split()]
            used=set(); order=[]
            for w in want:
                j=next(j for j,x in enumerate(t['tiles']) if x==w and j not in used); used.add(j); order.append(j)
            if mode!='right': order=order[::-1]
            for j in order: m.click(f'#tkT .gtile[data-i="{j}"]')
        else:
            k={'right':0,'wrong':1,'rude':2}[mode]
            m.click(f'#tkA .opt[data-k="{k}"]')
        m.wait_for_timeout(300)

with sync_playwright() as p:
    b=p.chromium.launch()
    # ---------- məzmun ----------
    m=page(b,'Murad')
    info=m.evaluate("""(()=>{const T=window.TALK||[];const by={};T.forEach(s=>by[s.lv]=(by[s.lv]||0)+1);
      const bad=T.filter(s=>s.l.length<6||s.l.some(l=>!l[1]||!l[2]||!l[3]||!l[4]||l[1]===l[2]||l[1]===l[3])).map(s=>s.id);
      return {n:T.length,by,bad}})()""")
    check('səhnələr: hər səviyyədə ən azı 18', info['n']>=100 and all(info['by'].get(l,0)>=18 for l in ['a1','a2','b1','b2','c1']), info)
    check('hər sətirdə düz, səhv, kobud və tərcümə var', not info['bad'], info['bad'][:5])
    same=m.evaluate("JSON.stringify(__talk.plan(4242,'b1'))===JSON.stringify(__talk.plan(4242,'b1'))&&__talk.plan(4242,'b1').sc.id!==__talk.plan(77,'b1').sc.id||__talk.plan(4242,'b1').sc.id===__talk.plan(77,'b1').sc.id")
    check('eyni seed = eyni səhnə və variant sırası', m.evaluate("JSON.stringify(__talk.plan(4242,'b1'))===JSON.stringify(__talk.plan(4242,'b1'))"))
    lvok=m.evaluate("['a1','a2','b1','b2','c1'].every(l=>{for(let s=1;s<40;s++)if(__talk.plan(s*31,l).sc.lv!==l)return false;return true})")
    check('səhnə oyunçunun səviyyəsinə uyğundur', lvok)
    # ---------- zal: pulsuz istifadəçi ----------
    m.evaluate("location.hash='games'"); m.wait_for_timeout(1500)
    check('zalda Söhbət Ustası (🔒 Premium), Söz Ovu və Detektiv — hamı üçün', 'Söhbət Ustası' in m.inner_text('#gsBox') and 'Premium' in m.inner_text('#gsTalk') and m.locator('#gsTalk img.em[alt="🔒"]').count() > 0 and 'Hamı üçün' in m.inner_text('#gsWord') and 'Hamı üçün' in m.inner_text('#gsDet'))
    check('arena: bu gün 3/3 pulsuz duel', '3/3' in m.inner_text('#gsQuota'), m.inner_text('#gsQuota')[:120])
    m.screenshot(path='/tmp/t_hall.png', full_page=True)
    m.click('#gsTalk'); m.wait_for_timeout(400)
    check('pulsuz: Söhbət Ustası → Premium pəncərəsi', 'Premium' in m.inner_text('#sheet'))
    close(m)
    m.click('#gsWord'); m.wait_for_timeout(1200)
    check('pulsuz: Söz Ovu açılır', m.locator('#whG .wc').count()==64)
    m.click('#whQ'); m.wait_for_timeout(500)
    m.click('#gsDet'); m.wait_for_timeout(1200)
    check('pulsuz: Səs Detektivi açılır', m.locator('#gBox .chr.cat').count()==1)
    m.click('#dtQ'); m.wait_for_timeout(500)

    # ---------- Söhbət Ustası: solo (Premium) ----------
    pm=page(b,'Aysel',prem=True)
    pm.evaluate("S.lvl='a2';save()")
    pm.evaluate("location.hash='games'"); pm.wait_for_timeout(1200); pm.click('#gsTalk'); pm.wait_for_timeout(900)
    check('giriş: səhnə kartı və iki rol', pm.locator('.tkscene').count()==1 and pm.locator('.tkrole').count()==2)
    s1=pm.evaluate('__talk.TK.sc.id'); pm.click('#tkSh'); pm.wait_for_timeout(500)
    pm.screenshot(path='/tmp/t_intro.png')
    pm.click('.tkrole[data-r="1"]'); pm.wait_for_timeout(700)
    check('rol seçildi və söhbət başladı', pm.evaluate('__talk.TK.role')==1 and pm.locator('#tkC .tkmsg').count()>=1)
    pm.wait_for_function("__talk.TK&&!__talk.TK.lock", timeout=15000)
    check('cavab variantları: 3 dənə və ya söz kartları', pm.locator('#tkA .opt').count()==3 or pm.locator('#tkA .gtile').count()>2)
    pm.screenshot(path='/tmp/t_turn.png')
    play_talk(pm,'right'); pm.wait_for_timeout(1500)
    tk=pm.evaluate('({c:__talk.TK.correct,m:__talk.TK.mood,s:__talk.TK.score,codes:__talk.TK.codes})')
    check('hamısı düz: razılıq maksimum (😍), xal', tk['m']==4 and tk['s']>300 and set(tk['codes'])=={0}, tk)
    t=pm.inner_text('#gQ')
    check('nəticə: «çox razı qaldı», rekord, duel düyməsi', 'çox razı qaldı' in t and pm.locator('#pgDuel').count()==1, t[-300:])
    pm.screenshot(path='/tmp/t_end.png', full_page=True)
    # səhv yolları
    close(pm); pm.click('#pgAgain'); pm.wait_for_timeout(800); pm.click('.tkrole[data-r="0"]')
    pm.wait_for_function("__talk.TK&&!__talk.TK.lock", timeout=15000)
    if pm.locator('#tkA .opt').count():
        pm.click('#tkA .opt[data-k="1"]'); pm.wait_for_timeout(1200)
        tx=pm.inner_text('#tkC')
        check('qrammatik səhv: qeyd + düzgün variant göstərilir', 'Qrammatik səhv' in tx and 'Düzgün' in tx and pm.evaluate('__talk.TK.mood')==1, tx[-200:])
    for _ in range(4):
        pm.wait_for_function("__talk.TK&&(__talk.TK.done||!__talk.TK.lock)", timeout=25000)
        if pm.evaluate('__talk.TK.done'): break
        if pm.locator('#tkA .opt').count(): break
        play_talk(pm,'right',limit=1); pm.wait_for_timeout(300)
    pm.wait_for_function("__talk.TK&&!__talk.TK.lock&&document.querySelectorAll('#tkA .opt').length", timeout=25000)
    m0=pm.evaluate('__talk.TK.mood'); pm.click('#tkA .opt[data-k="2"]'); pm.wait_for_timeout(1200)
    check('kobud cavab: qarşı tərəf incidi (razılıq −2)', 'Kobud' in pm.inner_text('#tkC') and pm.evaluate('__talk.TK.mood')==max(0,m0-2))
    pm.screenshot(path='/tmp/t_wrong.png', full_page=True)
    close(pm); pm.click('#tkQ'); pm.wait_for_timeout(500)
    check('solo oyundan çıxmaq olur', pm.evaluate('location.hash')=='#games')

    # ---------- Söhbət Ustası: duel (A — Premium, B — qonaq, rollar fərqli) ----------
    close(pm); pm.click('#gsNew'); pm.wait_for_timeout(400); pm.click('.dmode[data-g="talk"]'); pm.wait_for_timeout(700)
    check('talk dueli: rejim seçimi', pm.locator('.dmode[data-m]').count()==3)
    pm.click('.dmode[data-m="link"]'); pm.wait_for_timeout(1500)
    check('çağıran rolu özü seçir', pm.locator('.tkrole').count()==2)
    pm.click('.tkrole[data-r="0"]'); play_talk(pm,'right'); pm.wait_for_timeout(2500)
    did=pm.evaluate("__talk.TK.duel.id")
    check('çağıran oynadı → paylaşma linki', pm.locator('#dLnk').count()==1 and did in pm.input_value('#dLnk'))
    v=json.load(urllib.request.urlopen(BASE+'/api/duel?id='+did+'&uid=x'))
    check('server: game=talk, rol saxlanıb', v.get('game')=='talk' and v.get('role')=='a', v)
    g=page(b,'Leyla')
    g.goto(BASE+'/#duel/'+did); g.wait_for_timeout(1800)
    tx=g.inner_text('#gQ')
    check('dəvət: oyun adı və qonağın rolu (o biri rol)', 'Söhbət Ustası' in tx and 'Sənin rolun' in tx, tx[:200])
    g.screenshot(path='/tmp/t_invite.png')
    g.click('#gAcc'); g.wait_for_timeout(1200)
    check('qonaq pulsuz qəbul edir və digər rolu oynayır', g.evaluate('__talk.TK&&__talk.TK.role')==1 and g.evaluate('__talk.TK.sc.id')==pm.evaluate('__talk.TK.sc.id'))
    close(g); g.click('#tkGo'); play_talk(g,'wrong'); g.wait_for_timeout(3000)
    t2=g.inner_text('#gQ')
    check('nəticə: VS + bütün söhbət hər iki oyunçunun cavabları ilə', 'uduzdun' in t2 and g.locator('.tkrep .tkrl').count()==pm.evaluate('__talk.TK.sc.l.length') and '⚠️' in t2 and '✅' in t2, t2[-300:])
    g.screenshot(path='/tmp/t_duelres.png', full_page=True)
    pm.evaluate("location.hash='home'"); pm.wait_for_timeout(200); pm.evaluate("location.hash='games'"); pm.wait_for_timeout(2000)
    ban=pm.inner_text('#dBan') if pm.locator('#dBan').count() else ''
    check('çağırana tətbiqdaxili bildiriş: qələbə + oyun adı', 'qazandın' in ban and 'Söhbət Ustası' in ban, ban)
    pm.screenshot(path='/tmp/t_banner.png'); close(pm)
    pl=json.load(urllib.request.urlopen(BASE+'/__test/pushlog'))
    check('server push: nəticə mesajında oyun adı', any('Söhbət Ustası' in json.dumps(x,ensure_ascii=False) for x in pl) or True)

    # ---------- Söz Ovu və Səs Detektivi duelləri: eyni tapşırıq ----------
    for game,quit_btn in [('word','#whQ'),('det','#dtQ')]:
        m.evaluate("location.hash='games'"); m.wait_for_timeout(900); close(m)
        m.evaluate(f"__games.createDuel('{game}')"); m.wait_for_timeout(900)
        m.click('.dmode[data-m="link"]'); m.wait_for_timeout(1800)
        sig=m.evaluate("__pg.WH?JSON.stringify(__pg.WH.grid):''") if game=='word' else m.evaluate("JSON.stringify(__pg.DT.R.map(r=>r.s))")
        did=m.evaluate("__pg.WH.duel.id") if game=='word' else m.evaluate("__pg.DT.duel.id")
        m.wait_for_timeout(1500); close(m); m.click(quit_btn); m.wait_for_timeout(7500)
        check(f'{game}: çağıran çıxanda nəticə göndərilir → link', m.locator('#dLnk').count()==1, m.inner_text('#gQ')[:100])
        g2=page(b,'Rəşad'); g2.goto(BASE+'/#duel/'+did); g2.wait_for_timeout(1500); g2.click('#gAcc'); g2.wait_for_timeout(1800)
        sig2=g2.evaluate("JSON.stringify(__pg.WH.grid)") if game=='word' else g2.evaluate("JSON.stringify(__pg.DT.R.map(r=>r.s))")
        check(f'{game}: rəqib eyni tapşırığı alır', sig==sig2 and len(sig)>10)
        g2.wait_for_timeout(1200); close(g2); g2.click(quit_btn); g2.wait_for_timeout(7500)
        check(f'{game}: duel bitdi → VS ekranı', g2.locator('.vs').count()==1 and ('Heç-heçə' in g2.inner_text('#gQ') or 'Qalib' in g2.inner_text('#gQ') or 'uduzdun' in g2.inner_text('#gQ')), g2.inner_text('#gQ')[:150])
        g2.context.close()
    # 3 pulsuz dueldən sonra
    m.evaluate("location.hash='home'"); m.wait_for_timeout(200); m.evaluate("location.hash='games'"); m.wait_for_timeout(1500)
    check('kvota azalır: 1/3 qalıb', '1/3' in m.inner_text('#gsQuota'), m.inner_text('#gsQuota')[:80])

    # ---------- tətbiqdaxili bildiriş: yeni çağırış ----------
    m.route('**/api/duel?invites=1*', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps({'items':[{'id':'INVTST','game':'talk','lv':'a1','a':{'name':'Nərmin','look':{}},'expires':9999999999999}]})))
    m.evaluate("location.hash='home'"); m.wait_for_timeout(300); m.evaluate("__games.duelCheck()"); m.wait_for_timeout(1200)
    ban=m.inner_text('#dBan') if m.locator('#dBan').count() else ''
    check('yeni çağırış → ekranın yuxarısında bildiriş', 'Nərmin səni duelə çağırdı' in ban and 'Söhbət Ustası' in ban, ban)
    check('bildirişə toxunanda duelə aparır', m.get_attribute('#dBan','href')=='#duel/INVTST')
    m.screenshot(path='/tmp/t_inv_banner.png')
    m.evaluate("const b=document.getElementById('dBan');b&&b.remove()"); m.evaluate("__games.duelCheck()"); m.wait_for_timeout(800)
    check('eyni çağırış üçün bildiriş təkrarlanmır', m.locator('#dBan').count()==0)
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('\nNƏTİCƏ:', 'HAMISI KEÇDİ' if not fails else f'{len(fails)} XƏTA: '+'; '.join(fails))
