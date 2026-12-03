#!/usr/bin/env python3
"""content-src/talk.txt -> talk.js (window.TALK). Hər sətri yoxlayır."""
import json,re,sys,collections
src=open('content-src/talk.txt',encoding='utf-8').read().splitlines()
scenes=[];cur=None;errs=[];ids=set()
AZ=re.compile('[əğıöüşçƏĞİÖÜŞÇ]');CYR=re.compile('[\u0400-\u04FF]');BAD=re.compile('[\u00ad\u200b\u200c\u200e\u200f\ufeff]')
for n,l in enumerate(src,1):
  l=l.rstrip()
  if not l or l.startswith('#'):continue
  if BAD.search(l) or CYR.search(l):errs.append(f'{n}: gizli və ya kiril simvol')
  if l.startswith('@'):
    p=l[1:].split('|')
    if len(p)!=9:errs.append(f'{n}: başlıqda 9 sahə olmalıdır');continue
    lv,i,em,t,ra,ea,rb,eb,goal=p
    if lv not in('a1','a2','b1','b2','c1'):errs.append(f'{n}: səviyyə');
    if i in ids:errs.append(f'{n}: təkrar id {i}')
    ids.add(i);cur={'lv':lv,'id':i,'e':em,'t':t,'r':[[ra,ea],[rb,eb]],'g':goal,'l':[]};scenes.append(cur);continue
  p=l.split('|')
  if len(p)!=5 or p[0] not in('A','B') or cur is None:errs.append(f'{n}: sətir formatı');continue
  r,ok,wr,off,az=p
  for k,x in (('düz',ok),('səhv',wr),('kobud',off)):
    if not x.strip():errs.append(f'{n}: boş {k}')
    if AZ.search(x):errs.append(f'{n}: ingiliscədə Azərbaycan hərfi ({k})')
    if not re.search(r'[.?!]$',x):errs.append(f'{n}: sonda durğu yoxdur ({k})')
  if len({ok.lower(),wr.lower(),off.lower()})<3:errs.append(f'{n}: variantlar eynidir')
  if not re.search(r'[.?!»]$',az):errs.append(f'{n}: tərcümədə sonda durğu yoxdur')
  if len(ok.split())>18:errs.append(f'{n}: çox uzun')
  cur['l'].append([0 if r=='A' else 1,ok,wr,off,az])
for s in scenes:
  if len(s['l'])<6:errs.append(f"{s['id']}: ən azı 6 sətir lazımdır")
  if any(s['l'][i][0]==s['l'][i+1][0] for i in range(len(s['l'])-1)):errs.append(f"{s['id']}: rollar növbələşməlidir")
  if sum(1 for x in s['l'] if x[0]==0)<3 or sum(1 for x in s['l'] if x[0]==1)<3:errs.append(f"{s['id']}: hər rolun ən azı 3 sətri olmalıdır")
c=collections.Counter(s['lv'] for s in scenes)
print('səhnələr:',dict(c),'cəmi',len(scenes))
if errs:print('\n'.join(errs[:60]));sys.exit(1)
open('talk.js','w',encoding='utf-8').write('/* Söhbət Ustası səhnələri — tools/build-talk.py ilə yaradılır, əl ilə dəyişmə */\nwindow.TALK='+json.dumps(scenes,ensure_ascii=False,separators=(',',':'))+';\n')
