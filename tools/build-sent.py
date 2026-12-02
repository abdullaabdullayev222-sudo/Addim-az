#!/usr/bin/env python3
"""content-src/<lv>.txt -> sent-<lv>.js (window.MORE_SENT). Hər sətri yoxlayır.
Format:  @lesson-id  sonra hər sətir  English sentence.|Azərbaycan tərcüməsi
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'content-src'
ids = None
try:
    ids = {x['id'] for L in json.load(open('/tmp/lessons.json')) for u in L['units'] for x in u['ls']}
except Exception:
    pass
bad = 0
for f in sorted(src.glob('*.txt')):
    lv = f.stem; data = {}; cur = None
    for n, line in enumerate(f.read_text().splitlines(), 1):
        line = line.strip()
        if not line or line.startswith('#'): continue
        if line.startswith('@'):
            cur = line[1:].strip(); data.setdefault(cur, [])
            if ids is not None and cur not in ids: print(f'{f.name}:{n} naməlum dərs: {cur}'); bad += 1
            continue
        if '|' not in line: print(f'{f.name}:{n} | yoxdur: {line}'); bad += 1; continue
        en, az = [x.strip() for x in line.split('|', 1)]
        w = len(en.split())
        errs = []
        if not re.search(r'[.?!]$', en): errs.append('sonda nöqtə yoxdur')
        if w < 3 or w > 16: errs.append(f'{w} söz')
        if re.search(r'[/→—(]', en + az): errs.append('qadağan simvol')
        if re.search(r'[\u0400-\u04ff\u00ad\u200b-\u200f]', en + az): errs.append('kiril və ya gizli simvol')
        if re.search(r'[əğıöüçşƏĞİÖÜÇŞ]', en): errs.append('ingilis cümləsində Azərbaycan hərfi')
        if not az or not re.search(r'[.?!]$', az): errs.append('tərcümə')
        if en in [e.split('|')[0] for e in data[cur]]: errs.append('təkrar')
        if errs: print(f'{f.name}:{n} {", ".join(errs)}: {line}'); bad += 1; continue
        data[cur].append(en + '|' + az)
    out = root / f'sent-{lv}.js'
    out.write_text(f'// Addım — {lv.upper()} əlavə cümlə bankı (content-src/{lv}.txt-dən tools/build-sent.py ilə yaradılır)\n'
                   f'window.MORE_SENT=Object.assign(window.MORE_SENT||{{}},{json.dumps(data, ensure_ascii=False, separators=(",", ":"))});\n')
    cnt = [len(v) for v in data.values()]
    print(f'{lv}: {len(data)} dərs, {sum(cnt)} cümlə, min {min(cnt) if cnt else 0}, az olanlar: {[k for k,v in data.items() if len(v)<20][:8]}')
sys.exit(1 if bad else 0)
