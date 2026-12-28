"""İspan dili kursu (AZ → ES, A1): dil keçidi, dərslərin sona qədər keçilməsi, oyun, məşqlər, izahlar. Server işləyərkən: python3 tests/spanish.py"""
import sys,re,json,urllib.request
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(' — '+str(i) if i and not c else ''))
    if not c:F.append(n)
def close(m): m.evaluate("['sheet','cel','strike'].forEach(i=>{const e=document.getElementById(i);e&&e.classList.remove('on')})")
def play(m,lid,part):
    """Dərs hissəsini real düymələrlə düzgün cavab verərək keçir"""
    m.evaluate("([l,p])=>{S.en&&(S.en.n=20);startLesson(l,p)}",[lid,part]);m.wait_for_timeout(250);seen=set()
    for _ in range(80):
        if not m.evaluate("!!LS"):break
        if m.locator('#lNext').count():m.locator('#lNext').first.click();m.wait_for_timeout(20);continue
        it=m.evaluate("LS.items[LS.i]");seen.add(it['t'])
        if it['t'] in('mc','listen'):
            r=it['en'] if it['t']=='listen' else it['o'][0]
            m.evaluate("r=>[...document.querySelectorAll('.opt')].find(b=>b.textContent===r).click()",r)
        elif it['t'] in('order','dict'):
            for w in it['en'].split():
                w=re.sub(r'[.,!?¿¡]','',w)
                if w and not m.evaluate("w=>{const c=[...document.querySelectorAll('#oBank .chip:not(.used)')].find(b=>b.textContent===w);c&&c.click();return !!c}",w):return seen,'kart yoxdur: '+w+' / '+it['en']
            m.click('#oChk')
        elif it['t']=='speak':m.click('#kSkip')
        m.wait_for_timeout(20)
        if it['t']!='speak' and m.locator('#lBox').inner_text().find('Düzgün cavab:')>=0:return seen,'düz cavab səhv sayıldı: '+json.dumps(it,ensure_ascii=False)
    return seen,('' if 'tamamlandı' in m.inner_text('#lBox') else 'bitmədi')
with sync_playwright() as p:
    b=p.chromium.launch();m=b.new_page(viewport={'width':360,'height':780});errs=[];m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(B+'/');m.wait_for_timeout(500)
    m.evaluate("()=>{localStorage.setItem('addim2',JSON.stringify({onboarded:1,goalAsked:1,itAnn:1,esAnn:1,nudgeDay:'2099-01-01',lvl:'b1',placed:'b1',tl:'en',course:{'a1-u1-l1':90}}));localStorage.removeItem('addim-tl')}")
    m.goto(B+'/#course');m.reload();m.wait_for_timeout(1300)
    m.click('#tlChip');m.wait_for_timeout(400);check('dil pəncərəsində 3 dil',m.locator('.tlopt').count()==3 and 'İspan' in m.inner_text('#sheet'));m.screenshot(path='/tmp/es_sheet.png')
    m.click('.tlopt[data-tl="es"]');m.wait_for_timeout(2300)
    st=m.evaluate("JSON.parse(localStorage.getItem('addim2'))")
    check('ispan dilinə keçid, ingilis irəliləyişi qorunur',m.evaluate('window.TL')=='es' and st['lvl']=='a1' and not st['course'] and st['tls']['en']['lvl']=='b1' and 'a1-u1-l1' in st['tls']['en']['course'])
    c=m.evaluate("({u:COURSE[0].units.length,l:COURSE[0].units.reduce((a,u)=>a+u.lessons.filter(x=>!x.review).length,0),l2:COURSE[1].units.reduce((a,u)=>a+u.lessons.filter(x=>!x.review).length,0),l3:COURSE[2].units.reduce((a,u)=>a+u.lessons.filter(x=>!x.review).length,0),s:COURSE.slice(3).every(l=>/hazırlanır/.test(l.units[0].title))})")
    check('A1, A2, B1: 72-şər dərs; qalan səviyyələr «hazırlanır»',c=={'u':12,'l':72,'l2':72,'l3':72,'s':True},c)
    m.goto(B+'/#course');m.wait_for_timeout(700);m.screenshot(path='/tmp/es_course.png')
    check('başlıqda ES bayrağı',m.inner_text('#langBtn').strip()=='ES')
    # bütün 72 dərsdə cavab məntiqi: düzgün cavab sual kartlarından qurula bilir
    bad=m.evaluate("""()=>{const o=[];COURSE.slice(0,3).forEach(L=>L.units.forEach(u=>u.lessons.forEach(l=>l.items.forEach(i=>{if(i.t==='order'||i.t==='dict'){const k=norm2(i.en.split(' ').map(w=>w.replace(/[.,!?¿¡]/g,'')).join(' '));if(k!==norm2(i.en))o.push(i.en)}
      if(i.o&&new Set(i.o.map(norm2)).size!==i.o.length)o.push(l.id+': '+i.o.join(' | '))}))));return o}""")
    check('kart sırası və variantlar birmənalıdır (yalnız vurğu / ¿ ilə fərqlənən variantlar siyahısı)',all(not re.match(r'^[^|]*$',x) for x in bad),bad);print('     vurğu ilə fərqlənən:',bad)
    al=set();e=''
    for lid in('sa1-u1-l2','sa1-u12-l3','sa2-u7-l3','sb1-u6-l2','sb1-u8-l3'):
        for part in range(5):
            s,e=play(m,lid,part);al|=s;m.wait_for_timeout(1500);close(m)
            if e:break
        check(f'{lid}: dairənin 5 hissəsi sona qədər keçilir',not e and m.evaluate("id=>S.course[id]>0",lid),e)
    check('bütün tapşırıq növləri göründü',{'mc','listen','order','dict','speak'}<=al,al)
    q=m.evaluate("(()=>{const a=speechScore('¿Cómo estás? Tengo 3 años.',['como estas tengo tres años']),b=speechScore('Mañana voy a trabajar.',['ayer comí pan']);return [a.pct,b.pct]})()")
    check('danışıq yoxlaması: vurğu və rəqəm düz sayılır, başqa cümlə keçmir',q[0]==100 and q[1]<50,q)
    n=m.evaluate("['Ayer fui al cine.','Me gustan los libros.','Mañana voy a estudiar.','Estoy en casa.','Hay un banco.'].map(s=>ITGRAM.notes(s,1,true)[0].k).join()")
    check('qrammatika izahları düzgün qaydanı seçir',n=='indef,gustar,ira,estar,hay',n)
    n=m.evaluate("['Hoy he trabajado mucho.','De pequeño jugaba en la calle.','Te llamaré el lunes.','Me gustaría vivir en otro país.','No hables con la boca llena.','Se lo digo mañana.','Madrid es más grande que Sevilla.','Me levanto a las siete.','Por fin encontré trabajo.','Turquía está cerca.'].map(s=>ITGRAM.notes(s,1,true)[0].k).join()")
    check('A2 qaydaları düzgün tanınır',n=='perf,imperf,fut,cond,noimp,pron2,cmp,refl,indef,estar',n)
    n=m.evaluate("['Quiero que vengas a mi boda.','Ojalá no llueva mañana.','Si tuviera dinero, viajaría por el mundo.','Se me olvidó tu cumpleaños.','Dijo que estaba enfermo.','Llevo dos años estudiando español.','Cuando llegué, el tren ya había salido.','Habla como si lo supiera todo.','La novela fue escrita por Cervantes.','Es la persona con quien hablé ayer.'].map(s=>ITGRAM.notes(s,1,true)[0].k).join()")
    check('B1 qaydaları düzgün tanınır',n=='subj,subj,siirr,seacc,indir,perif,plusc,comosi,pasiva,relprep',n)
    m.evaluate("S.lvl='a2';save()");m.goto(B+'/#course');m.wait_for_timeout(700);m.screenshot(path='/tmp/es_a2.png');check('A2 xəritəsi açılır','Keçmişi danışmaq' in m.inner_text('#units'));m.evaluate("S.lvl='a1';save()")
    w2=m.evaluate("(()=>{const q=genGame(99,'es-a2');return [q.length,whBuild('a2').words.length,dtBuild('a2').length]})()");check('A2 oyunları qurulur',w2[0]>=8 and w2[1]>=4 and w2[2]>=6,w2)
    # oyun
    m.goto(B+'/#games');m.wait_for_timeout(900);check('oyunlar bölməsi: ingiliscə söhbət oyunu gizlidir',m.locator('#gsTalk').count()==0)
    w=m.evaluate("(()=>{const q=genGame(4242,'es-a1'),wh=whBuild('a1').words.length,d=dtBuild('a1').length;return {n:q.length,wh,d,t:JSON.stringify(q)}})()")
    check('oyunlar ispan sözləri ilə qurulur, ¿ ¡ kartlara düşmür',w['n']>=8 and w['wh']>=4 and w['d']>=6 and 'ingiliscə' not in w['t'] and not re.search(r'"tiles":[^\]]*[¿¡]',w['t']),w['t'][:300])
    bt=m.evaluate("(()=>{const b=[],n=a=>norm2(a.join(' ')).split(' ').sort().join(' ');for(let i=1;i<150;i++)for(const q of genGame(i*77,'es-a1')){if(q.o&&q.o.length!==new Set(q.o).size)b.push(q.o);if(q.tiles&&q.k!=='spell'&&n(q.tiles)!==n(q.a.split(' ')))b.push(q.a)}return b.length})()")
    check('149 oyun variantında səhv kart / təkrar variant yoxdur',bt==0,bt);m.screenshot(path='/tmp/es_games.png')
    # məşqlər
    m.goto(B+'/#practice');m.wait_for_timeout(500);check('4 bacarıq kartı',m.locator('#skills a.skill').count()==4)
    for kind,box,k in(('listening','#lsBox',8),('reading','#rdBox',6)):
        m.goto(B+'/#'+kind);m.wait_for_timeout(500);check(f'{kind}: A1, A2, B1-də {k} material',m.locator(box+' .ep').count()==k and m.evaluate("k=>['a2','b1'].map(v=>PRAC[k].filter(e=>e.lvl===v).length).join()",kind)==f'{k},{k}' and m.locator(box+' .lvl').count()==3)
        m.click(box+' .ep >> nth=0');m.wait_for_timeout(500)
        if kind=='reading':m.click('#rText .w >> nth=0');m.wait_for_timeout(150);check('oxu: sözün tərcüməsi',' — ' in m.inner_text('#tip'));m.screenshot(path='/tmp/es_read.png')
        for i in range(3):
            a=m.evaluate("([k,i])=>PRAC[k][0].qs[i][1][0]",[kind,i]);m.locator(f"#epQs .opts[data-n='{i}'] .opt").filter(has_text=re.compile('^'+re.escape(a)+'$')).click()
        m.wait_for_timeout(1800);check(kind+': nəticə 100%',m.evaluate("k=>S.prac[PRAC[k][0].id]",kind)==100);close(m)
    m.goto(B+'/#speaking');m.wait_for_timeout(500);check('speaking: 10 ispan cümləsi','Buenos días' in m.inner_text('#sEn') and '/ 10' in m.inner_text('#sCount'))
    m.goto(B+'/#writing');m.wait_for_timeout(900);close(m);check('writing: ispanca yer tutucu',m.get_attribute('#wIn','placeholder')=='Escribe aquí en español…')
    m.fill('#wIn','Me llamo Aysel y tengo veinte años. Soy de Bakú y estudio.');m.click('#wCheck');m.wait_for_timeout(300);check('writing: nümunə açılır','Nümunə cavab' in m.inner_text('#wOut'))
    check('italyan və ingilis mətni qarışmayıb',m.evaluate("PRAC.listening.every(e=>/^es-/.test(e.id))&&!window.addIt.x&&VIDEOS&&!Object.keys(VIDEOS).length"))
    # duel səviyyəsi serverdə
    src=open('functions/api/duel.js').read();check('server es-a1 duelini tanıyır',"'es-a1'" in src and "es'].includes" in open('functions/api/stt.js').read())
    # yenidən ingiliscə
    m.goto(B+'/#course');m.wait_for_timeout(500);m.click('#tlChip');m.wait_for_timeout(300);m.click('.tlopt[data-tl="en"]');m.wait_for_timeout(2300)
    st=m.evaluate("JSON.parse(localStorage.getItem('addim2'))");check('ingiliscəyə qayıdış: hər iki irəliləyiş yerində',st['lvl']=='b1' and 'a1-u1-l1' in st['course'] and 'sa1-u1-l2' in st['tls']['es']['course'])
    # bildiriş: italyancanı görmüş köhnə istifadəçi
    k=b.new_page(viewport={'width':360,'height':780});k.on('pageerror',lambda e:errs.append(str(e)));k.goto(B+'/')
    k.evaluate("()=>{localStorage.removeItem('addim-tl');localStorage.setItem('addim2',JSON.stringify({onboarded:1,goalAsked:1,itAnn:1,nudgeDay:'2099-01-01',days:{'2026-12-20':30},lvl:'a1',placed:'a1'}))}")
    k.goto(B+'/#home');k.reload();k.wait_for_timeout(2800);t=k.inner_text('#sheet') if k.locator('#sheet.on').count() else ''
    check('«Yenilik: İspan dili!» bildirişi',t.startswith('Yenilik: İspan dili!') ,t[:80]);k.screenshot(path='/tmp/es_ann.png')
    k.reload();k.wait_for_timeout(2600);check('təkrar çıxmır',not(k.locator('#sheet.on').count() and 'Yenilik' in k.inner_text('#sheet')))
    check('JS xətası yoxdur',not errs,errs[:4])
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ: '+'; '.join(F)));sys.exit(1 if F else 0)
