#!/usr/bin/env python3
"""content-src/gram-*.txt → grammar.js (window.GRAM = {T: mövzular, U: bölmə → mövzular}).
Format:
  # key | Başlıq
  - qısa qayda (pulsuz versiya)
  ## Bölmə başlığı
  sərbəst mətn (paraqraf)
  | cədvəl | sətri          (ilk sətir — başlıq)
  > english || azərbaycanca  (nümunə)
  x səhv || düzgün || izah   (tipik səhv)
"""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
UNITS = {
 'a1': ['be','poss','ps','art some','there','time','can','pc','this','imp','can ps','imp there','was','want','obj','rev1'],
 'a2': ['pastreg was','pastirr','comp','future','should','pp','must','pastcont','psvspc','could','few','comp there','adv','ppps','should must will','rev2'],
 'b1': ['forsince','willgoing','cond12','passive','gerinf','reported','relative','usedto','ought','cond12','gerinf comp','pastperf','passive opinion','relative usedto','cond12 opinion','rev3'],
 'b2': ['cond3','deduction','linkers','debate','star','passiveadv','phrasal','present','causinv','negotiate','verbmean','hedging','futureadv','reportverbs','mixedbiz','rev4'],
 'c1': ['inversion','stance','citation','formal','collocations','argument','participle','nominal','modalperf','datadesc','legal','science','policy','narrative','career','rev5'],
}
T = {}; errs = []
def parse(fn, lv, into):
    cur = None; sec = None
    for n, raw in enumerate((root / f'content-src/{fn}').read_text(encoding='utf8').splitlines(), 1):
        line = raw.rstrip()
        if not line.strip(): continue
        if line.startswith('# '):
            k, t = [x.strip() for x in line[2:].split('|', 1)]
            if k in into: errs.append(f'{fn}:{n} təkrar açar {k}')
            cur = into[k] = {'t': t, 'lv': lv, 's': [], 'f': []}; sec = None; continue
        if cur is None: errs.append(f'{fn}:{n} mövzudan kənar sətir'); continue
        if line.startswith('## '):
            sec = {'h': line[3:].strip(), 'b': []}; cur['f'].append(sec); continue
        if line.startswith('- ') and sec is None:
            cur['s'].append(line[2:].strip()); continue
        if sec is None: errs.append(f'{fn}:{n} bölməsiz sətir: {line[:40]}'); continue
        if line.startswith('|'):
            cells = [c.strip() for c in line.strip('|').split('|')]
            if sec['b'] and sec['b'][-1][0] == 'tb': sec['b'][-1][1].append(cells)
            else: sec['b'].append(['tb', [cells]])
        elif line.startswith('> '):
            p = [x.strip() for x in line[2:].split('||')]
            if len(p) != 2: errs.append(f'{fn}:{n} nümunə formatı'); continue
            if sec['b'] and sec['b'][-1][0] == 'ex': sec['b'][-1][1].append(p)
            else: sec['b'].append(['ex', [p]])
        elif line.startswith('x '):
            p = [x.strip() for x in line[2:].split('||')]
            if len(p) != 3: errs.append(f'{fn}:{n} səhv formatı'); continue
            if sec['b'] and sec['b'][-1][0] == 'bad': sec['b'][-1][1].append(p)
            else: sec['b'].append(['bad', [p]])
        else:
            sec['b'].append(['p', line.strip()])
EN = {}
for lv in UNITS:
    parse(f'gram-{lv}.txt', lv, T)
    if (root / f'content-src/gram-{lv}-en.txt').exists(): parse(f'gram-{lv}-en.txt', lv, EN)
for k in T:
    if k not in EN: errs.append(f'EN versiya yoxdur: {k}')
    else:
        e = EN[k]; e.pop('lv', None); T[k]['en'] = e
        if len(e['s']) != len(T[k]['s']): errs.append(f'{k}: EN qısa qayda sayı fərqlidir')
for k in EN:
    if k not in T: errs.append(f'EN-də artıq mövzu: {k}')
U = {}
for lv, arr in UNITS.items():
    for i, ks in enumerate(arr, 1):
        keys = ks.split()
        for k in keys:
            if k not in T: errs.append(f'{lv}-u{i}: naməlum mövzu {k}')
        U[f'{lv}-u{i}'] = keys
for k, t in T.items():
    if len(t['s']) < 2: errs.append(f'{k}: qısa qayda azdır')
    if not t['f']: errs.append(f'{k}: ətraflı bölmə yoxdur')
    if not any(b[0] == 'ex' for s in t['f'] for b in s['b']): errs.append(f'{k}: nümunə yoxdur')
    for s in t['f']:
        for b in s['b']:
            if b[0] == 'tb':
                w = len(b[1][0])
                for r in b[1]:
                    if len(r) != w: errs.append(f'{k}/{s["h"]}: cədvəl sütunu {len(r)}≠{w}: {r[0]}')
if errs:
    print('\n'.join(errs)); sys.exit(1)
out = '/* Avtomatik yaradılıb: tools/build-gram.py — əl ilə dəyişmə, content-src/gram-*.txt-i dəyiş */\nwindow.GRAM=' + json.dumps({'T': T, 'U': U}, ensure_ascii=False, separators=(',', ':')) + ';\n'
(root / 'grammar.js').write_text(out, encoding='utf8')
print(f'grammar.js: {len(T)} mövzu, {len(U)} bölmə, {len(out)//1024} KB')
