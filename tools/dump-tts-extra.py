#!/usr/bin/env python3
"""Oyunlarda və «Söhbət Ustası»nda səsləndirilən bütün mətnləri toplayır -> content-src/tts-extra.json.
İşə salmazdan əvvəl test serverini aç: node tests/server.mjs "$PWD" (port 8790). Sonra: node tools/build-tts-keys.mjs"""
import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); m=b.new_page(); m.goto('http://localhost:8790/#home'); m.wait_for_timeout(1500)
    texts=m.evaluate("""(()=>{const out=new Set(),add=t=>{if(t&&typeof t==='string'&&t.length<300)out.add(t)};
      for(const lv of ['a1','a2','b1','b2','c1']){const P=__games.gamePool(lv);(P.words||[]).forEach(w=>add(w.en));(P.lis||[]).forEach(add);(P.sents||[]).forEach(s=>add(s.en||s));
        for(let s=1;s<400;s++)__games.genGame(s*7919,lv).forEach(q=>{add(q.say);if(q.k==='order'||q.k==='listen')add(q.a)})}
      (window.TALK||[]).forEach(sc=>sc.l.forEach(l=>add(l[1])));return [...out]})()""")
    b.close()
json.dump(sorted(texts),open('content-src/tts-extra.json','w'),ensure_ascii=False,indent=0)
print('oyun və dialoq mətnləri:',len(texts))
