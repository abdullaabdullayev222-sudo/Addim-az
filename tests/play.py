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
    w=b.new_page();w.goto(B+'/#premium');w.wait_for_timeout(1200)
    check('Sayt: əvvəlki kimi Instagram + kod',('Instagram' in w.inner_text('#prBox')) and w.locator('#prCode').count()==1)
    check('JS xətası yoxdur',not errs)
print('NƏTİCƏ: '+('HAMISI KEÇDİ' if not F else 'UĞURSUZ'));sys.exit(1 if F else 0)
