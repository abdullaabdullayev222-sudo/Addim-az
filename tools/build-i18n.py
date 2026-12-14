#!/usr/bin/env python3
"""content-src/en-ui.txt (+ en-ex.txt) → i18n-en.js
Açarlar normallaşdırılır: rəqəm → #, «3-cü» → «#-». * — istənilən mətn (regex olur)."""
import re, json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent.parent
SUF = re.compile(r'#-(?:nc[iıuü]|c[iıuü]|[iıuüəa]|d[aə]n?|d[aə]k|[iıuü]n)(?=[\s.,!?)»]|$)')
def norm(t):
    t = re.sub(r'\d+(?:[.,]\d+)?', '#', t.strip())
    return SUF.sub('#-', t)
W, P, errs = {}, [], []
def load(fn, into_w=True):
    f = root / 'content-src' / fn
    if not f.exists(): return 0
    n = 0
    for i, line in enumerate(f.read_text(encoding='utf8').splitlines(), 1):
        if not line.strip() or line.startswith('//'): continue
        if ' => ' not in line: errs.append(f'{fn}:{i} " => " yoxdur'); continue
        az, en = line.split(' => ', 1)
        az, en = az.strip(), en.strip()
        k = norm(az)
        if '*' in k:
            rx = re.escape(k).replace(r'\*', '(.+?)').replace(r'\#', r'(\d+(?:[.,]\d+)?)')
            rx = rx.replace(r'(\d+(?:[.,]\d+)?)\-', r'(\d+(?:[.,]\d+)?)-[^\s.,!?)»]*')
            types = ''.join('n' if c == '#' else 'w' for c in k if c in '#*')
            P.append(['^' + rx + '$', en, types])
        else:
            if k in W and W[k] != en: errs.append(f'{fn}:{i} təkrar fərqli tərcümə: {az}')
            W[k] = en
        n += 1
    return n
a = load('en-ui.txt'); b = load('en-ex.txt')
EX = {}
az_lines = (root / 'content-src/ex-az.txt').read_text(encoding='utf8').split('\n')
for ln in (root / 'content-src/ex-en.txt').read_text(encoding='utf8').splitlines():
    if not ln.strip(): continue
    n, en = ln.split('|', 1)
    n = int(n)
    if n < 1 or n > len(az_lines) or not az_lines[n-1].strip(): errs.append(f'ex-en: {n} uyğun sətir yoxdur'); continue
    EX[az_lines[n-1].strip()] = en.strip()
if len(EX) < len([x for x in az_lines if x.strip()]): errs.append(f'ex: tərcüməsiz sətir var ({len(EX)})')
if errs: print('\n'.join(errs)); sys.exit(1)
js = '/* Avtomatik: tools/build-i18n.py — content-src/en-*.txt-i dəyiş */\nwindow.I18N_EN=' + json.dumps(W, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.I18N_EN_P=' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.I18N_EX=' + json.dumps(EX, ensure_ascii=False, separators=(',', ':')) + ';\n'
(root / 'i18n-en.js').write_text(js, encoding='utf8')
print(f'i18n-en.js: {len(W)} söz/ifadə, {len(P)} şablon, {len(js)//1024} KB  (ui {a}, ex {b})')
