"""Botların nişanı, şikayət və bloklama. Server təzə işləyərkən: python3 tests/safety.py"""
import json, sys, urllib.request
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[];K='test-admin-key-123'
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(' — '+str(i)[:200] if i and not c else ''))
    if not c:F.append(n)
def get(p):
    try:return json.load(urllib.request.urlopen(B+p))
    except urllib.error.HTTPError as e:return json.load(e)
def post(p,b):
    r=urllib.request.Request(B+p,data=json.dumps(b).encode(),headers={'content-type':'application/json'})
    try:return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e:return json.load(e)
A,C='safe-user-0001','safe-user-0002'
join=lambda i,n,x:post('/api/board',{'id':i,'name':n,'color':1,'xp':x,'day':'2026-12-29','streak':3})
join(A,'Aynur T',40);join(C,'Pis Ad',90)
bd=get('/api/board?id='+A);bots=[x for x in bd['top'] if x.get('bot')]
check('botlar serverdə nişanlıdır, real istifadəçilər yox',len(bots)==bd['bots']>0 and not [x for x in bd['top'] if x['name'] in('Aynur T','Pis Ad') and x.get('bot')])
check('bota dostluq sorğusu getmir',post('/api/friends',{'uid':A,'action':'request','pid':bots[0]['pid']}).get('error')=='bot')
cp=[x for x in bd['top'] if x['name']=='Pis Ad'][0]['pid'];ap=get('/api/friends?uid='+A)['pid']
post('/api/friends',{'uid':C,'action':'request','pid':ap});post('/api/friends',{'uid':A,'action':'accept','pid':cp})
check('əvvəl dost idilər',len(get('/api/friends?uid='+A)['friends'])==1)
check('şikayət göndərilir',post('/api/friends',{'uid':A,'action':'report','pid':cp,'reason':'name'}).get('ok'))
check('özündən şikayət olmur',post('/api/friends',{'uid':A,'action':'report','pid':ap}).get('error')=='self')
check('bloklanır',post('/api/friends',{'uid':A,'action':'block','pid':cp}).get('ok'))
f=get('/api/friends?uid='+A);n=[x for x in get('/api/board?id='+A)['top'] if x['pid']==cp][0]
check('dostluq silinib, ad gizlidir, bloklananlar siyahısında var',not f['friends'] and n['name']=='Gizli istifadəçi' and f['blocked'][0]['name']=='Pis Ad',(f,n))
check('başqaları onu görməyə davam edir',any(x['name']=='Pis Ad' for x in get('/api/board?id=other-user-001')['top']))
check('bloklananın sorğusu çatmır',post('/api/friends',{'uid':C,'action':'request','pid':ap}).get('status')=='sent' and not get('/api/friends?uid='+A)['incoming'])
check('bloklananın kart linki açılmır',get(f'/api/friends?uid={A}&pid={cp}').get('error')=='not_found')
d=post('/api/duel',{'action':'create','uid':C,'name':'Pis Ad','lv':'a1','game':'mix','mode':'public'});post('/api/duel',{'action':'start','uid':C,'id':d['id']});post('/api/duel',{'action':'play','uid':C,'id':d['id'],'score':500,'correct':5,'ms':9000,'name':'Pis Ad'})
check('açıq duellərdə bloklanan görünmür, başqasında görünür',not get('/api/duel?open=1&uid='+A)['items'] and len(get('/api/duel?open=1&uid=other-user-001')['items'])==1)
check('duel linkində adı gizlidir',get(f"/api/duel?id={d['id']}&uid={A}")['a']['name']=='Gizli istifadəçi')
check('duel ilə şikayət (pid olmadan)',post('/api/friends',{'uid':'other-user-001','action':'report','duel':d['id'],'reason':'imp'}).get('ok'))
fb=post('/api/admin',{'key':K,'action':'feedback'});u=[x for x in fb['items'] if x['kind']=='user']
check('admin şikayətləri görür, gizli uid görünmür',len(u)==2 and u[0]['q']=='Pis Ad' and C not in json.dumps(fb),u)
post('/api/admin',{'key':K,'action':'hideuser','id':u[0]['id']})
check('admin adı hamıdan gizlədir, özü öz adını görür',not any(x['name']=='Pis Ad' for x in get('/api/board?id=other-user-001')['top']) and any(x['name']=='Pis Ad' for x in get('/api/board?id='+C)['top']))
post('/api/admin',{'key':K,'action':'hideuser','id':u[0]['id'],'off':1})
post('/api/friends',{'uid':A,'action':'unblock','pid':cp})
check('blokdan çıxarılır və admin geri qaytarır',any(x['name']=='Pis Ad' for x in get('/api/board?id='+A)['top']) and not get('/api/friends?uid='+A)['blocked'])
with sync_playwright() as p:
    b=p.chromium.launch();errs=[];m=b.new_page(viewport={'width':360,'height':800});m.on('pageerror',lambda e:errs.append(str(e)));m.goto(B+'/')
    m.evaluate("u=>localStorage.setItem('addim2',JSON.stringify({uid:u,me:{id:u,name:'Aynur T',color:1},onboarded:1,goalAsked:1,itAnn:1,esAnn:1,nudgeDay:'2099-01-01',lvl:'a1',placed:'a1'}))",A)
    m.goto(B+'/#league');m.reload();m.wait_for_timeout(2500);m.evaluate("['sheet','cel','strike'].forEach(i=>document.getElementById(i).classList.remove('on','dark'))")
    check('UI: liqada bot nişanı və izah var',m.locator('.lrow .botb').count()>=5 and 'nişanlılar real istifadəçi deyil' in m.inner_text('#v-league'),m.locator('.lrow .botb').count())
    ov=m.evaluate("[...document.querySelectorAll('.lrow .botb')].filter(e=>{const r=e.getBoundingClientRect(),q=e.closest('.nm').getBoundingClientRect();return r.right>q.right+1}).length")
    check('UI: nişan kəsilmir (360px), pyedestalda da var',ov==0 and m.locator('.pod .botb').count()>=1,ov);m.screenshot(path='/tmp/sf_league.png',full_page=True)
    m.locator('.lrow:has(.botb)').first.click();m.wait_for_timeout(500);t=m.inner_text('#sheet');check('UI: bot kartında dostluq düyməsi yoxdur','real istifadəçi deyil' in t and m.locator('#pcReq').count()==0);m.click('#shClose');m.wait_for_timeout(300)
    m.evaluate("()=>{const p=__A.BOARD.top.find(x=>x.name==='Pis Ad');playerCard(p)}");m.wait_for_timeout(700);m.screenshot(path='/tmp/sf_card.png');m.click('#pcSafe');m.wait_for_timeout(400);m.screenshot(path='/tmp/sf_sheet.png')
    m.click('.pmsg[data-r=spam]');m.wait_for_timeout(500);check('UI: şikayət göndərildi','✓' in m.inner_text('.pmsg[data-r=spam]'))
    m.click('#sfBlk');m.wait_for_timeout(1500);check('UI: bloklandı, liqada adı yoxdur','Pis Ad' not in m.inner_text('#v-league') and 'Gizli istifadəçi' in m.inner_text('#v-league'))
    m.evaluate("location.hash='profile'");m.wait_for_timeout(1200);m.click('#frCard summary');check('UI: bloklananlar siyahısı','Pis Ad' in m.inner_text('#frCard'));m.click('.fub');m.wait_for_timeout(1200);check('UI: blokdan çıxarıldı',m.locator('.fub').count()==0)
    m.evaluate("i=>location.hash='duel/'+i",d['id']);m.wait_for_timeout(1500);m.screenshot(path='/tmp/sf_duel.png');check('UI: duel dəvətində şikayət düyməsi',m.locator('#gSafe').count()==1);m.click('#gSafe');m.wait_for_timeout(300);check('UI: duel şikayət pəncərəsi',m.locator('#sfBlk').count()==1)
    check('JS xətası yoxdur',not errs,errs)
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ'));sys.exit(1 if F else 0)
