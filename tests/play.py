"""Play Store (TWA) rejimi: kənar ödənişə yönləndirmə yoxdur. Server işləyərkən: python3 tests/play.py"""
import sys
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c):
    print(('  OK  ' if c else '  FAIL ')+n)
    if not c:F.append(n)
with sync_playwright() as p:
    b=p.chromium.launch();m=b.new_page(viewport={'width':390,'height':844});errs=[];m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(B+'/?src=play');m.evaluate("()=>{const s=JSON.parse(localStorage.getItem('addim2')||'{}');s.onboarded=1;localStorage.setItem('addim2',JSON.stringify(s))}")
    m.goto(B+'/?src=play#premium');m.reload();m.wait_for_timeout(1500);t=m.inner_text('#prBox')
    check('Play: Instagram/DM ödəniş təlimatı yoxdur',('Instagram' not in t) and m.locator('#igDm').count()==0)
    check('Play: kod daxil etmə yoxdur, qiymət planları gizlidir',m.locator('#prCode').count()==0 and not m.locator('.plans').is_visible())
    check('Play: «tezliklə Google Play-də» qeydi',('Google Play' in t))
    m.goto(B+'/#home');m.wait_for_timeout(800)
    check('Play rejimi yadda qalır, ana səhifədə Premium reklamı gizlidir',m.evaluate('IS_PLAY') and not m.locator('#promo').is_visible())
    import json,urllib.request
    def post(path,body):
        q=urllib.request.Request(B+path,data=json.dumps(body).encode(),headers={'content-type':'application/json'})
        try:return json.load(urllib.request.urlopen(q))
        except urllib.error.HTTPError as e:return json.load(e)
    K='test-admin-key-123';rc=post('/api/admin',{'key':K,'action':'create','days':366,'note':'google-review'})['codes'][0];nc=post('/api/admin',{'key':K,'action':'create','days':30,'note':'adi'})['codes'][0]
    check('Yoxlayıcı kodu adi yolla işləmir',post('/api/premium',{'id':'normal-user-0001','code':rc}).get('error')=='invalid_code')
    check('Adi kod yoxlayıcı girişində işləmir',post('/api/premium',{'id':'normal-user-0001','code':nc,'review':1}).get('error')=='invalid_code')
    check('Yoxlayıcı kodu bir neçə cihazda işləyir, 7 gün',all(post('/api/premium',{'id':f'review-dev-000{i}','code':rc,'review':1}).get('days')==7 for i in range(3)))
    m.goto(B+'/#premium');m.wait_for_timeout(800);check('Yoxlayıcı girişi əvvəlcə gizlidir',m.locator('#rvBox').count()==0)
    for _ in range(7):m.evaluate("document.querySelector('#prBox .crown3').click()")
    m.fill('#rvCode',rc.lower());m.click('#rvGo');m.wait_for_timeout(1200)
    check('Yoxlayıcı: tac 7 toxunuş + kod = Premium',m.evaluate('window.__A?__A.isPrem?__A.isPrem():null:null')!=False and 'Premium aktivdir' in m.inner_text('#prBox'))
    w=b.new_page();w.goto(B+'/#premium');w.wait_for_timeout(1200)
    check('Sayt: əvvəlki kimi Instagram + kod',('Instagram' in w.inner_text('#prBox')) and w.locator('#prCode').count()==1)
    check('JS xətası yoxdur',not errs)
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ'));sys.exit(1 if F else 0)
