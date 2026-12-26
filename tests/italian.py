"""İtalyan dili kursu (AZ → IT): dil seçimi, ayrıca irəliləyiş, məzmun, oyunlar. Server işləyərkən: python3 tests/italian.py"""
import sys
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c):
    print(('  OK  ' if c else '  FAIL ')+n)
    if not c:F.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();m=b.new_page(viewport={'width':390,'height':844});errs=[];m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(B+'/');m.wait_for_timeout(600)
    m.evaluate("()=>{const s=JSON.parse(localStorage.getItem('addim2')||'{}');s.onboarded=1;s.goalAsked=1;s.lvl='b1';s.placed='b1';s.course={'a1-u1-l1':3};localStorage.setItem('addim2',JSON.stringify(s));localStorage.removeItem('addim-tl')}")
    m.goto(B+'/#course');m.reload();m.wait_for_timeout(1500)
    check('standart dil ingiliscədir',m.evaluate('window.TL')=='en' and m.evaluate("document.documentElement.classList.contains('tl-en')"))
    check('kurs başlığında dil seçimi düyməsi var',m.locator('#tlChip').is_visible() and 'İngilis' in m.inner_text('#tlChip'))
    m.click('#tlChip');m.wait_for_timeout(500)
    check('dil pəncərəsində ingilis və italyan seçimi',m.locator('.tlopt').count()==2 and 'İtalyan' in m.inner_text('#sheet'))
    m.click('.tlopt[data-tl="it"]');m.wait_for_timeout(2500)
    check('italyan dilinə keçid: səhifə yenidən açıldı',m.evaluate('window.TL')=='it' and m.evaluate("document.documentElement.classList.contains('tl-it')"))
    c=m.evaluate("({u:COURSE[0].units.length,id:COURSE[0].units[0].id,l:COURSE[0].units.reduce((a,u)=>a+u.lessons.filter(x=>!x.review).length,0)})")
    check('italyan A1: 12 bölmə, 72 dərs',c['u']==12 and c['l']==72 and c['id']=='ia1-u1')
    st=m.evaluate("JSON.parse(localStorage.getItem('addim2'))")
    check('ingilis irəliləyişi ayrıca saxlanıldı (B1, keçilmiş dərs)',st.get('tl')=='it' and st['tls']['en']['lvl']=='b1' and 'a1-u1-l1' in st['tls']['en']['course'] and st['lvl']=='a1' and not st['course'])
    m.goto(B+'/#course');m.wait_for_timeout(900)
    t=m.inner_text('#units')
    check('kurs xəritəsində italyan bölmələri',('Salamlaşma' in t) and ('Keçmiş zaman' in t))
    check('başlıqda IT bayraq düyməsi, interfeys Azərbaycanca',m.inner_text('#langBtn').strip()=='IT' and m.evaluate('I18N.lang')=='az')
    m.goto(B+'/#home');m.wait_for_timeout(800)
    check('ingilis gündəlik quiz və video gizlidir',not m.locator('#startQuiz').is_visible() and not m.locator('#vidHome').is_visible())
    m.goto(B+'/#practice');m.wait_for_timeout(600)
    check('məşq bölməsində italyan üçün qeyd, ingilis bacarıqları gizli',not m.locator('#skills').is_visible() and 'italyan' in m.inner_text('#v-practice'))
    # dərs
    m.goto(B+'/#course');m.wait_for_timeout(700);m.click('#units .node:not(.lock)');m.wait_for_timeout(900)
    if m.locator('#sheet.on').count():
        bt=m.locator('#sheet.on button:not(.btn)').first;bt.click();m.wait_for_timeout(1200)
    lt=m.inner_text('body')
    check('ilk dərs açılır, italyanca söz kartı görünür',m.evaluate('location.hash')=='#lesson' and ('Ciao' in lt or 'ciao' in lt or 'buongiorno' in lt))
    items=m.evaluate("(()=>{const x=COURSE[0].units[0].lessons[0];return [0,1,2,3].flatMap(p=>circleItems(x,p))})()")
    mcs=[i for i in items if i.get('t')=='mc']
    check('dərs tapşırıqları italyancadır («italyanca necədir?»)',any('italyanca necədir' in i['q'] for i in mcs) and not any('ingiliscə' in i['q'] for i in mcs))
    check('dörd hissənin hər birində ən az 12 tapşırıq',all(len([i for i in m.evaluate(f"circleItems(COURSE[0].units[0].lessons[0],{k})") if i.get('t')!='learn'])>=12 for k in range(4)))
    sp=m.evaluate("(()=>{for(const u of COURSE[0].units)for(const x of u.lessons)if(!x.review){const r=[0,1,2,3].map(p=>circleItems(x,p).filter(i=>i.t!=='learn').length);if(Math.min(...r)<12)return x.id}return ''})()")
    check('bütün 72 dərsdə tapşırıq kifayətdir',sp=='')
    check('səs və nitq tanıma italyanca (it-IT)',m.evaluate('TLI.sr')=='it-IT' and m.evaluate('__A.aiOn()')==False)
    check('vurğulu hərflər müqayisədə nəzərə alınır (perché = perche)',m.evaluate("norm2('Perché è qui?')===norm2('perche e qui')"))
    g=m.evaluate("(()=>{const q=genGame(12345,'a1');return {n:q.length,sub:q.map(x=>x.sub||'').join('|'),w:JSON.stringify(q).slice(0,4000)}})()")
    check('Şimşək Qarışığı oyunu italyan sözləri ilə qurulur',g['n']>=8 and ('italyanca' in g['sub'] or 'ciao' in g['w'].lower() or 'il ' in g['w']))
    m.goto(B+'/#games');m.wait_for_timeout(1200)
    check('oyunlar: ingilis «Söhbət Ustası» gizli, Söz Ovu və Səs Detektivi italyanca qurulur',m.locator('#gsTalk').count()==0 and m.evaluate("whBuild('a1').words.length>=4 && dtBuild('a1').length>=6"))
    # serverdən gələn ingilis vəziyyəti italyan irəliləyişini korlamır
    mg=m.evaluate("(()=>{const a=JSON.parse(JSON.stringify(S));a.course={'ia1-u1-l1':4};const r=JSON.parse(JSON.stringify(a));r.tl='en';r.course={'a1-u2-l1':4};r.lvl='b2';delete r.tls;const o=mergeState(a,r);return {c:Object.keys(o.course),en:o.tls.en&&Object.keys(o.tls.en.course),lv:o.lvl,enlv:o.tls.en&&o.tls.en.lvl,tl:o.tl}})()")
    check('hesab sinxronu: dillər qarışmır',mg['c']==['ia1-u1-l1'] and 'a1-u2-l1' in (mg['en'] or []) and mg['lv']=='a1' and mg['enlv'] in ('b1','b2') and mg['tl']=='it')
    # geri ingilis dilinə
    m.evaluate("S.course={'ia1-u1-l1':4};save()")
    m.goto(B+'/#course');m.wait_for_timeout(700);m.click('#tlChip');m.wait_for_timeout(400);m.click('.tlopt[data-tl="en"]');m.wait_for_timeout(2500)
    st=m.evaluate("JSON.parse(localStorage.getItem('addim2'))")
    check('ingiliscəyə qayıdanda B1 və keçilmiş dərslər yerindədir',m.evaluate('window.TL')=='en' and st['lvl']=='b1' and 'a1-u1-l1' in st['course'] and 'ia1-u1-l1' in st['tls']['it']['course'])
    check('ingilis kursu tam yüklənib',m.evaluate("COURSE.length>=4 && COURSE[0].units[0].id==='a1-u1'"))
    # yeni istifadəçi italyanca ilə başlayır
    n=b.new_page(viewport={'width':360,'height':780});n.on('pageerror',lambda e:errs.append(str(e)))
    n.goto(B+'/');n.evaluate("localStorage.setItem('addim-tl','it')");n.goto(B+'/#welcome');n.reload();n.wait_for_timeout(1500)
    wt=n.inner_text('#wBox') if n.locator('#wBox').count() else ''
    check('yeni istifadəçi: italyan xoş gəldin ekranı (səviyyə testi yoxdur)',('İtalyan' in wt) and n.locator('#ptGo').count()==0 and n.locator('#ptA1').is_visible())
    n.click('#ptA1');n.wait_for_timeout(900)
    check('«A1-dən başla» işləyir',n.evaluate('S.onboarded')==1 and n.evaluate('S.lvl')=='a1')
    n.screenshot(path='/tmp/it_home.png');n.goto(B+'/#course');n.wait_for_timeout(900);n.screenshot(path='/tmp/it_course.png')
    check('JS xətası yoxdur',not errs)
    if errs:print(errs[:5])
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ'));sys.exit(1 if F else 0)
