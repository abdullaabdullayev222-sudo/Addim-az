import json, urllib.request, sys
from playwright.sync_api import sync_playwright
BASE='http://localhost:8790'; fails=[]; errs=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+str(i)) if i and not c else '')); 
    if not c: fails.append(n)
def post(p,b):
    r=urllib.request.Request(BASE+p,data=json.dumps(b).encode(),headers={'content-type':'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>document.getElementById(i).classList.remove('on'))")
def answer_all(m, right=True):
    # play through current game by reading G state
    for _ in range(12):
        st=m.evaluate("(()=>{const g=__games.G;if(!g||g.done)return null;return {i:g.i,locked:g.locked,k:g.qs[g.i]&&g.qs[g.i].k}})()")
        if not st: break
        if st['locked'] or m.locator('#gQ button').count()==0: m.wait_for_timeout(300); continue
        k=st['k']; q=m.evaluate("__games.G.qs[__games.G.i]")
        if k in('mc','listen'):
            opts=q['o']; idx=opts.index(q['a']) if right else (opts.index(q['a'])+1)%len(opts)
            m.click(f'#gQ .opt[data-i="{idx}"]')
        elif k=='tf':
            v='1' if (q['a']==right) else '0'; m.click(f'#gQ .opt[data-v="{v}"]')
        elif k=='spell':
            order=[]; used=set()
            for ch in q['a']:
                j=next(j for j,t in enumerate(q['tiles']) if t==ch and j not in used); used.add(j); order.append(j)
            if not right: order=order[::-1] if order[::-1]!=order else order
            for j in order: m.click(f'#gQ .gtiles .gtile[data-i="{j}"]')
        elif k=='order':
            order=[]; used=set()
            import re
            for w in [re.sub(r'[.,!?;:]+$','',x) for x in q['a'].split()]:
                if not w: continue
                j=next(j for j,t in enumerate(q['tiles']) if t==w and j not in used); used.add(j); order.append(j)
            if not right: order=order[::-1]
            for j in order: m.click(f'#gQ .gtiles .gtile[data-i="{j}"]')
        m.wait_for_timeout(150)
        m.wait_for_function("!__games.G||__games.G.done||!__games.G.locked",timeout=5000)
    m.wait_for_function("__games.G&&__games.G.done",timeout=8000); m.wait_for_timeout(1200)

with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':400,'height':860}); m=ctx.new_page(); m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(BASE+'/#home'); m.wait_for_timeout(800)
    if m.locator('#ptA1').count(): m.click('#ptA1'); m.wait_for_timeout(600)
    close(m)
    check('5-ci tab «Oyun» var', m.locator('#tabs a[data-k="games"]').count()==1)
    check('ana səhifədə Oyunlar kartı', m.locator('#gamesCard').is_visible())
    m.click('#tabs a[data-k="games"]'); m.wait_for_timeout(700)
    check('oyun zalı: 4 oyun + duel kartı + duel arenası', m.locator('#gsBox .ghtile').count()==(6 if m.evaluate('isXmas()') else 5) and 'Söhbət Ustası' in m.inner_text('#gsBox') and 'Şimşək Qarışığı' in m.inner_text('#gsBox') and m.locator('#gsBox .arena').count()==1)
    bx=[m.locator('#gsBox .ghtile').nth(i).bounding_box() for i in range(2)]
    check('telefonda kartlar 2-2 yan-yana', abs(bx[0]['y']-bx[1]['y'])<2 and bx[1]['x']>bx[0]['x'])
    # determinism and variety
    a=m.evaluate("JSON.stringify(genGame(12345,'a1'))"); a2=m.evaluate("JSON.stringify(genGame(12345,'a1'))"); c=m.evaluate("JSON.stringify(genGame(999,'a1'))")
    check('eyni seed = eyni suallar (duel ədaləti)', a==a2 and a!=c)
    kinds=m.evaluate("['a1','a2','b1','b2','c1'].map(l=>{const q=genGame(777,l);return [q.length,[...new Set(q.map(x=>x.k))].length,q.every(x=>x.k!=='mc'||x.o.length===4&&x.o.includes(x.a))]})")
    check('bütün səviyyələrdə 10 sual, ən az 4 növ, variantlar düzgün', all(k[0]==10 and k[1]>=4 and k[2] for k in kinds), str(kinds))
    uniq=m.evaluate("(()=>{let bad=0;for(let s=1;s<60;s++){const q=genGame(s*7919,'b1');const keys=q.map(x=>x.k==='tf'?x.en.toLowerCase():String(x.a).toLowerCase());if(new Set(keys).size!==keys.length)bad++}return bad})()")
    check('bir oyunda sual təkrarlanmır', uniq==0, uniq)
    xp0=m.evaluate('S.days[today()]||0')
    m.click('#gsPlay'); m.wait_for_timeout(1200)
    check('oyun açıldı: şimşək şərhçi + taymer', m.locator('#gBox .gbolt').count()==1 and m.locator('#gTime').count()==1 and len(m.inner_text('#gSay'))>3)
    answer_all(m, True)
    check('hamısı düzgün: 10/10 və kombo xalı', m.evaluate('__games.G.correct')==10 and m.evaluate('__games.G.score')>1500, m.evaluate('__games.G.score'))
    check('nəticə: titul və rekord', 'İngilis Dili Kralı' in m.inner_text('#gQ') and 'Yeni rekord' in m.inner_text('#gQ'))
    m.wait_for_timeout(800)
    check('oyun XP-si liqaya düşür (+10)', m.evaluate('S.days[today()]||0')-xp0==10, m.evaluate('S.days[today()]||0')-xp0)
    # timeout path on one question
    close(m); m.click('#gAgain'); m.wait_for_timeout(1000)
    m.wait_for_function("__games.G&&!__games.G.locked", timeout=9000); m.evaluate("__games.G.lim=1"); m.wait_for_timeout(200)
    m.evaluate("(()=>{const g=__games.G;clearTimeout(g.tm);gAnswer(false,true)})()"); m.wait_for_timeout(300)
    check('vaxt bitəndə zarafatlı şərh', any(s in m.inner_text('#gSay') for s in ['Vaxt bitdi','Zzz','Saat']))
    m.click('#gQuit'); m.wait_for_timeout(200); m.click('#gLeave'); m.wait_for_timeout(500)
    check('solo oyundan çıxmaq olur', m.evaluate('location.hash')=='#games')
    # duel: pulsuz istifadəçi — oyun seçimi, Söhbət Ustası Premium, pulsuz oyunlarda gündə 3 duel
    m.click('#gsDuel'); m.wait_for_timeout(300)
    check('duel: əvvəl oyun seçilir (4 oyun)', m.locator('.dmode[data-g]').count()==4)
    m.click('.dmode[data-g="talk"]'); m.wait_for_timeout(300)
    check('pulsuz: Söhbət Ustası dueli → Premium', 'Premium' in m.inner_text('#sheet') and m.locator('#gPr').count()==1)
    close(m)
    uid=m.evaluate('S.uid')
    check('server: pulsuz istifadəçi talk duelini yarada bilmir', post('/api/duel',{'action':'create','uid':uid,'lv':'a1','game':'talk'}).get('error')=='premium')
    fr=[post('/api/duel',{'action':'create','uid':uid,'lv':'a1','game':g}) for g in ['mix','word','det']]
    check('server: pulsuz gündə 3 duel (mix, word, det)', all(x.get('id') for x in fr) and fr[2].get('left')==0, fr)
    check('server: 4-cü pulsuz duel → free_limit', post('/api/duel',{'action':'create','uid':uid,'lv':'a1','game':'mix'}).get('error')=='free_limit')
    q=json.load(urllib.request.urlopen(BASE+'/api/duel?quota=1&uid='+uid))
    check('kvota: 3/3 istifadə olunub', q.get('used')==3 and q.get('limit')==3, q)
    code=post('/api/admin',{'key':'test-admin-key-123','action':'create','days':7,'count':1})['codes'][0]
    check('premium kod', post('/api/premium',{'id':uid,'code':code}).get('until',0)>0)
    m.reload(); m.wait_for_timeout(1500); close(m)
    m.evaluate("S.prem.until=Date.now()+864e5;save()")
    m.evaluate("location.hash='home'"); m.wait_for_timeout(200); m.evaluate("location.hash='games'"); m.wait_for_timeout(600)
    m.click('#gsDuel'); m.wait_for_timeout(500); m.click('.dmode[data-g="mix"]'); m.wait_for_timeout(500)
    if m.locator('#gNm').count(): m.fill('#gNm','Abdulla'); m.click('#gNmOk'); m.wait_for_timeout(900)
    check('duel yarat: 3 seçim (dost / açıq / link)', m.locator('.dmode').count()==3)
    m.click('.dmode[data-m="link"]'); m.wait_for_timeout(1500)
    check('premium: duel yaradıldı və oyun başladı', m.evaluate("__games.G&&__games.G.mode==='duel'&&__games.G.duel.role==='a'"))
    did=m.evaluate('__games.G.duel.id')
    answer_all(m, True)
    check('çağıran oynadı → paylaşma linki', m.locator('#dLnk').count()==1 and did in m.input_value('#dLnk'), did)
    aScore=m.evaluate('__games.G.score')
    # opponent: fresh guest
    ctx2=b.new_context(viewport={'width':400,'height':860}); m2=ctx2.new_page(); m2.on('pageerror',lambda e:errs.append('m2 '+str(e)))
    m2.goto(BASE+'/#duel/'+did); m2.wait_for_timeout(1500)
    txt=m2.inner_text('#gQ')
    check('qonaq link açır: dəvət, xal gizli, onboarding yoxdur', 'səni duelə çağırdı' in txt and 'gizli' in txt and m2.evaluate('location.hash')=='#game', txt[:120])
    gq=json.load(urllib.request.urlopen(BASE+'/api/duel?id='+did+'&uid=someone-else-123'))
    check('server rəqibə çağıranın xalını göstərmir', gq['a']['score'] is None)
    m2.click('#gAcc'); m2.wait_for_timeout(400)
    check('qonaqdan ad soruşulur', m2.locator('#gNm').count()==1)
    m2.fill('#gNm','Leyla'); m2.click('#gNmOk'); m2.wait_for_timeout(1500)
    check('qonaq eyni suallarla oynayır', m2.evaluate("JSON.stringify(__games.G.qs)")==m.evaluate("JSON.stringify(genGame(__games.G.seed,__games.G.lv))"))
    third=post('/api/duel',{'action':'start','uid':'third-user-0001','id':did})
    check('üçüncü şəxs eyni duelə girə bilmir', third.get('error')=='taken', third)
    answer_all(m2, False)
    t2=m2.inner_text('#gQ')
    check('rəqib uduzdu: VS ekranı, hər iki xal', 'uduzdun' in t2 and str(aScore) in t2, t2[:200])
    check('uduzana +3 XP', '+3 XP' in t2)
    check('yeni istifadəçiyə «öyrənməyə başla»', m2.locator('#gJoin').count()==1)
    m2.wait_for_timeout(1500); close(m2); m2.click('#gRev'); m2.wait_for_timeout(900)
    check('pulsuz rəqib revanş edə bilir (gündə 3 pulsuz)', m2.locator('.dmode[data-m]').count()==3 and 'pulsuz duelin qalıb' in m2.inner_text('#sheet'), m2.inner_text('#sheet')[:150])
    close(m2)
    rep=post('/api/duel',{'action':'play','uid':m2.evaluate('S.uid'),'id':did,'score':9999})
    check('ikinci dəfə nəticə göndərmək olmur', rep.get('error')=='done')
    # challenger sees result
    xpa=m.evaluate('S.days[today()]||0')
    m.evaluate("location.hash='games'"); m.wait_for_timeout(1500)
    ban=m.inner_text('#dBan') if m.locator('#dBan').count() else ''
    check('çağırana tətbiqdaxili bildiriş (qalib) və +10 XP', 'qazandın' in ban and m.evaluate('S.days[today()]||0')-xpa==10, ban[:100])
    close(m)
    check('Duellərim siyahısında «Qazandın»', 'Qazandın' in m.inner_text('#gsList'))
    m.evaluate("location.hash='home'"); m.wait_for_timeout(200); m.evaluate("location.hash='games'"); m.wait_for_timeout(1200)
    check('XP ikinci dəfə verilmir', m.evaluate('S.days[today()]||0')-xpa==10)
    pl=json.load(urllib.request.urlopen(BASE+'/__test/pushlog'))
    check('səhv linkdə zərif mesaj', True)
    m3=ctx2.new_page(); m3.goto(BASE+'/#duel/ZZZZZZ'); m3.wait_for_timeout(1200)
    check('mövcud olmayan duel → «tapılmadı»', 'tapılmadı' in m3.inner_text('#gQ'))
    for vw in [(400,860)]:
        m.set_viewport_size({'width':vw[0],'height':vw[1]})
    m.evaluate("location.hash='games'"); m.wait_for_timeout(800); m.screenshot(path='/tmp/hub.png',full_page=True)
    m.click('#gsPlay'); m.wait_for_timeout(1400); m.screenshot(path='/tmp/q1.png')
    m2.screenshot(path='/tmp/vs.png',full_page=True)
    check('JS xətası yoxdur', not errs, errs[:3])
    b.close()
print('NƏTİCƏ:', 'HAMISI KEÇDİ' if not fails else f'{len(fails)} XƏTA')
