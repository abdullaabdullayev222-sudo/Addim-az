#!/usr/bin/env python3
"""Söz lüğəti və çatışmayan tərcümələr: gloss-en.js, gloss-it.js, gloss-es.js

Mənbə: content-src/gloss/words-<dil>.txt (söz=tərcümə), sent-<dil>.txt (cümlə|tərcümə) + dərslərdəki söz cədvəlləri.
Dərslərdə rast gələn hər söz üçün: əvvəl əl ilə yazılmış lüğət, sonra dərsin söz cədvəli, sonra lüğət forması (hablo → hablar).
Dərs mətnləri dəyişəndə yenidən işlət (server işləyərkən: node tests/server.mjs .):  python3 tools/build-gloss.py
"""
import json, re, sys, pathlib
from collections import Counter
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
TOK = r"[^\W\d_]+(?:['’][^\W\d_]+)*"
AZ = re.compile('[əğışƏĞŞ]')
DUMP = """()=>{const L=[];COURSE.forEach(l=>(l.units||[]).forEach(u=>(u.lessons||[]).forEach(x=>L.push({id:x.id,items:x.items,ex:((window.A1_EX||{})[x.id]||(window.EX_MORE||{})[x.id]||[]),ms:(window.MORE_SENT||{})[x.id]||[]}))));return L}"""
def en_l(w):
    c=[]
    if w.endswith("'s"):c.append(w[:-2])
    for a,b in [('ies','y'),('ied','y'),('ier','y'),('iest','y'),('ily','y'),('es',''),('s',''),('ed',''),('ed','e'),('ing',''),('ing','e'),('er',''),('er','e'),('est',''),('est','e'),('ly','')]:
        if w.endswith(a) and len(w)-len(a)>=2:
            x=w[:-len(a)]+b;c.append(x)
            if not b and len(x)>3 and x[-1]==x[-2]:c.append(x[:-1])
    return c
def es_l(w):
    c=[]
    P=lambda a,bs:[c.append(w[:-len(a)]+b) for b in bs] if w.endswith(a) and len(w)-len(a)>=2 else None
    for a,b in [('ces',['z']),('ones',['ón']),('es',['','e']),('s',['']),('as',['o','a']),('os',['o']),('a',['o'])]:P(a,b)
    ar="o as a amos áis an é aste ó asteis aron aba abas ábamos aban ando ado ada e es en ad".split()
    er="o es e emos éis en í iste ió imos isteis ieron ía ías íamos ían iendo ido ida a as an".split()
    ir="o es e imos ís en í iste ió imos isteis ieron ía ías íamos ían iendo ido ida a as an".split()
    for s in ar:P(s,['ar','arse'])
    for s in er:P(s,['er','erse'])
    for s in ir:P(s,['ir','irse'])
    for s in "é ás á emos éis án ía ías íamos íais ían".split():
        if w.endswith('r'+s):c+= [w[:-len(s)],w[:-len(s)]+'se']
    # kök dəyişməsi
    for x in list(c):
        for a,b in [('ue','o'),('ie','e'),('i','e')]:
            k=x.rfind(a,0,-2)
            if x.endswith(('ar','er','ir')) and k>0:c.append(x[:k]+b+x[k+len(a):])
        if x.endswith('car'):c.append(x)
        if x.endswith(('quar','quer')):c.append(x[:-4]+'car')
        if x.endswith('guar'):c.append(x[:-4]+'gar')
        if x.endswith('zcer'):c.append(x[:-4]+'cer')
    for p in ['me','te','se','lo','la','le','los','las','nos']:
        if w.endswith(('ar'+p,'er'+p,'ir'+p)):c+=[w[:-len(p)],w[:-len(p)]+'se']
    return c
def it_l(w):
    c=[]
    m=re.match(r"^(l|un|dell|all|nell|dall|sull|d|c|quell|quest|bell|sant|po|m|t|s|v|n)'(.+)$",w)
    if m:c.append(m[2]);w=m[2]
    P=lambda a,bs:[c.append(w[:-len(a)]+b) for b in bs] if w.endswith(a) and len(w)-len(a)>=2 else None
    for a,b in [('chi',['co']),('che',['ca','co']),('ghi',['go']),('ghe',['ga','go']),('i',['o','e','a','io']),('e',['a','o']),('a',['o'])]:P(a,b)
    are="o i a iamo ate ano ai asti ò ammo aste arono avo avi ava avamo avate avano ando ato ata ati ate i ino".split()
    ere="o i e iamo ete ono ei esti é emmo este erono evo evi eva evamo evate evano endo uto uta uti ute a ano".split()
    ire="o i e iamo ite ono isco isci isce iscono ii isti ì immo iste irono ivo ivi iva ivamo ivate ivano endo ito ita iti ite a ano".split()
    for s in are:P(s,['are','arsi','iare'])
    for s in ere:P(s,['ere','ersi'])
    for s in ire:P(s,['ire','irsi'])
    for s in "ò ai à emo ete anno ei esti ebbe emmo este ebbero".split():
        if w.endswith('er'+s):
            b=w[:-len(s)-2];c+=[b+'are',b+'ere',b+'arsi',b+'ersi']
        if w.endswith('ir'+s):c+=[w[:-len(s)-2]+'ire']
    for p in ['mi','ti','si','lo','la','le','li','ci','vi','ne','gli']:
        for v in ('ar','er','ir'):
            if w.endswith(v+p):c+=[w[:-len(p)]+'e',w[:-len(p)]+'si']
    for x in list(c):
        if x.endswith(('hare','hiare')):c.append(x.replace('hiare','are').replace('hare','are'))
    return c
LEM={'en':en_l,'es':es_l,'it':it_l}

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        for t in ('en', 'it', 'es'):
            pg = b.new_page(); pg.goto('http://localhost:8790/'); pg.evaluate("t=>localStorage.setItem('addim-tl',t)", t); pg.reload(); pg.wait_for_timeout(2500)
            d = pg.evaluate(DUMP); T = Counter(); G = {}
            def add(s):
                if isinstance(s, str) and not AZ.search(s):
                    for w in re.findall(TOK, s.lower().replace('’', "'")): T[w] += 1
            for l in d:
                prs = []
                for it in l['items']:
                    if it['t'] == 'learn': prs += it['ex']
                    elif it['t'] == 'mc':
                        add(it['o'][0]); [add(x) for x in re.findall('«([^»]+)»', it['q'])]
                        if t == 'en' and not AZ.search(it['q']): add(it['q'])
                    else: [add(s) for s in ([it['en']] if isinstance(it['en'], str) else it['en'])]
                for e in l['ex'] + l['ms']: prs.append(e if isinstance(e, list) else e.split('|', 1))
                for q in prs:
                    if len(q) < 2: continue
                    add(q[0]); e = q[0].lower().replace('’', "'").strip(' .!?¡¿')
                    e = re.sub(r"^(the|a|an|to|el|la|los|las|un|una|il|lo|i|gli|le|uno)\s+|^(l'|un'|gl')", '', e)
                    if re.fullmatch(TOK, e) and len(q[1]) < 40: G.setdefault(e, q[1])
            W = dict(x.split('=', 1) for x in (ROOT / f'content-src/gloss/words-{t}.txt').read_text().splitlines() if '=' in x)
            A = {**G, **W}; out = {}; miss = 0
            for w, n in T.most_common():
                if w in A: out[w] = A[w]; continue
                lem = next((x for x in LEM[t](w) if x in A), None)
                if lem: out[w] = f'{lem} — {A[lem]}'
                else: miss += n
            S = {}; Q = {}
            for x in (ROOT / f'content-src/gloss/sent-{t}.txt').read_text().splitlines():
                if x.startswith('#') or '|' not in x: continue
                a, c = x.rsplit('|', 1); (Q if ' → ' in a and '___' in a else S)[a] = c
            js = '/* tools/build-gloss.py ilə yaradılır — əl ilə dəyişmə */\n' + ''.join(f'window.{k}={json.dumps(v, ensure_ascii=False, separators=(",", ":"))};\n' for k, v in (('GLOSS', out), ('TRX', S), ('GAPT', Q)))
            (ROOT / f'gloss-{t}.js').write_text(js)
            print(f'gloss-{t}.js: {len(out)} söz ({100 - 100 * miss / sum(T.values()):.1f}% örtük), {len(S)} cümlə, {len(Q)} boşluq sualı, {len(js) // 1024} KB')

if __name__ == '__main__': main()
