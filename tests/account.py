"""Hesabı silmək. Server işləyərkən: python3 tests/account.py"""
import json, sys, urllib.request
from playwright.sync_api import sync_playwright
B='http://localhost:8790';F=[]
def check(n,c,i=''):
    print(('  OK  ' if c else '  FAIL ')+n+(('  — '+i) if i and not c else ''))
    if not c:F.append(n)
def post(path, body):
    r = urllib.request.Request(B + path, data=json.dumps(body).encode(), headers={'content-type': 'application/json'})
    try: return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e: return json.load(e)
gt=json.load(urllib.request.urlopen(B+'/__test/gtoken?sub=del-1&email=del@gmail.com'))['token']
a=post('/api/auth',{'credential':gt,'uid':'del-device-00001'})
check('girişsiz silmək olmur', post('/api/account',{'action':'delete'}).get('error')=='need_login')
with sync_playwright() as p:
    b=p.chromium.launch();m=b.new_page(viewport={'width':390,'height':844});errs=[];m.on('pageerror',lambda e:errs.append(str(e)))
    m.goto(B+'/');m.evaluate("t=>{localStorage.setItem('addim-auth',JSON.stringify({token:t,email:'del@gmail.com',at:0}));const s=JSON.parse(localStorage.getItem('addim2')||'{}');s.onboarded=1;s.uid='del-device-00001';localStorage.setItem('addim2',JSON.stringify(s))}",a['token'])
    m.goto(B+'/#profile');m.reload();m.wait_for_timeout(1500)
    check('profildə «Hesabımı sil» düyməsi', m.locator('#delAcc').count()==1)
    m.click('#delAcc');m.wait_for_timeout(300);m.click('#delYes');m.wait_for_timeout(500)
    check('«SİL» yazmadan silinmir', post('/api/admin',{'action':'whoami','token':a['token']}).get('signedIn') is True)
    m.fill('#delTxt','sil');m.click('#delYes');m.wait_for_timeout(1500)
    check('silindi: sessiya etibarsızdır', post('/api/admin',{'action':'whoami','token':a['token']}).get('signedIn') is False)
    check('cihaz qonaq rejiminə keçdi, yeni uid', m.evaluate("!AUTH && S.uid!=='del-device-00001'"))
    a2=post('/api/auth',{'credential':gt,'uid':'del-device-00002'})
    check('yenidən girəndə təzə hesab açılır (köhnə məlumat yoxdur)', a2.get('isNew') is True and a2.get('state') is None, str(a2)[:120])
    m.goto(B+'/delete-account.html');check('ictimai silmə səhifəsi açılır', 'Hesabımı sil' in m.inner_text('body'))
    check('JS xətası yoxdur', not errs, str(errs[:2]))
    b.close()
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ'));sys.exit(1 if F else 0)
