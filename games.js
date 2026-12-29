/* Addım — Oyunlar: «Şimşək Qarışığı» (hamı üçün) və asinxron duellər (çağırmaq — Premium, qəbul etmək — hamı, qonaqlar da)
   Əsas skriptdən sonra yüklənir və onun qlobal funksiyalarından istifadə edir (S, COURSE, circlePool, shuffle, mulberry, speak, play, addXP…). */
const shuffle=(...a)=>__A.shuffle(...a),mulberry=x=>__A.mulberry(x),$=id=>__A.$(id),esc=x=>__A.esc(x),track=(...a)=>__A.track(...a),play=k=>__A.play(k),
  speak=(...a)=>__A.speak(...a),closeSheet=()=>__A.closeSheet(),isPrem=()=>__A.isPrem(),avatar=(...a)=>__A.avatar(...a);
const GM=()=>{S.gm=S.gm||{};const g=S.gm;g.best=g.best||0;g.games=g.games||{};g.duels=g.duels||{};g.seen=g.seen||{};g.open=g.open||[];return g};
const G_N=10,G_XP_GAMES=5,G_XP_DUELS=5,DUEL_XP={win:10,tie:5,loss:3};
const G_LIM={mc:10,tf:7,listen:15,spell:20,order:25};
const pickL=a=>a[Math.floor(Math.random()*a.length)];
const G_SAY={
  start:['Hazırsan? Mən şərh edəcəm, sən də qazan! 🎙️','Barmaqlarını isit — başlayırıq! 🔥','Bu gün kim qalib olacaq? Mən sənə inanıram 😎'],
  ok:['Vay! Sən lüğətsən, yoxsa insan? 📖','Bax bu! Şimşək kimi ⚡','Düz! Müəllimin fəxr edərdi 👏','Bu cavab Oksforddan gəlib? 🎓','Hə-hə, bunu bilirdin 😎','Əla! Ağıllı başdır bu 🧠','Düzdür! Alqışlar 👏👏'],
  fast:['Bu nə sürətdir?! Mən hələ sualı oxumurdum 😳','Turbo rejim aktivdir 🚀','Barmaqların od tutub 🔥'],
  c3:['3 ardıcıl! Kombo başladı 🔥 ×1.5','Kombo! Dayanma 🔥'],
  c5:['5 ardıcıl! İkiqat xal! 🔥🔥 ×2','Dayan, ekran əriyir! 🫠 ×2','Sən maşınsan?! 🤖 ×2'],
  no:['Uff… bu ağrıtdı 😅','Heç nə, Şekspir də səhv edirdi 🙃','Yox… amma yaxşı cəhd idi 😬','Ay aman! Lüğət ağlayır 😢','Bunu sonra birlikdə öyrənərik 🤝','Az qalmışdı! 🤏'],
  late:['Vaxt bitdi! Çay içməyə getmişdin? ☕','Zzz… yatdın? 😴','Saat tıqqıldadı, sən yox 🕰️'],
  boss:['Son sual — BOSS! İkiqat xal 💣','Final! Bütün güc bura 💣']};
const G_TITLE=c=>c>=10?['İngilis Dili Kralı 👑','Mükəmməl! Səndən müəllim çıxar.']:c>=8?['Lüğət Ninjası 🥷','Sürətli və dəqiq — çox az qalmışdı.']:c>=6?['Söz Ovçusu 🏹','Yaxşıdır! Bir az da məşq və zirvədəsən.']:c>=4?['Cəsur Tələbə 🎒','Başlanğıc pis deyil — yenə oyna, xalı qaldır.']:['Gələcəyin Ulduzu 🌱','Hər səhv bir dərsdir. Yenə cəhd et!'];


/* oyun içi hərf/söz kartları: zal kartlarının stilindən asılı olmasın (köhnə keşdə belə düz görünsün) */
(function(){if(document.getElementById('gTileFix'))return;const st=document.createElement('style');st.id='gTileFix';
st.textContent='#gQ .gtile{position:static;display:inline-flex;align-items:center;justify-content:center;flex-direction:row;min-width:44px;min-height:0;height:48px;padding:0 12px;border-radius:14px;border:2px solid #d9d3f5;background:#fff;color:#1e1b3a;font-size:22px;font-weight:900;box-shadow:0 3px 0 #d9d3f5;overflow:visible;transform:none}#gQ .gtile.w2{font-size:17px;height:44px}#gQ .gtile:disabled{opacity:.25;box-shadow:none}#gQ .gtile.in{opacity:1}';
document.head.appendChild(st)})();
/* ---------- suallar: eyni seed + səviyyə = eyni suallar (duel üçün vacibdir) ---------- */
const GPOOL={};
function gamePool(lv){lv=String(lv||'a1').replace(/^(it|es)-/,'');if(GPOOL[lv])return GPOOL[lv];
  const L=(window.COURSE||[]).find(l=>l.id===lv)||COURSE[0],words=[],sents=[],lis=[],sw=new Set(),ss=new Set();
  L.units.forEach(u=>u.lessons.forEach(x=>{if(x.review||!x.items)return;let P;try{P=circlePool(x)}catch(e){return}
    P.vocab.forEach(w=>{const en=String(w.en).trim(),k=en.toLowerCase();if(w.az&&/^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ' -]{1,18}$/.test(en)&&!sw.has(k)){sw.add(k);words.push({en,az:w.az})}});
    P.sents.forEach(s=>{const n=s.en.split(/\s+/).length;if(ss.has(s.en))return;ss.add(s.en);if(n>=3&&n<=9)lis.push(s.en);if(s.az&&n>=3&&n<=7)sents.push(s)})}));
  return GPOOL[lv]={words,sents,lis}}
function genGame(seed,lv){const P=gamePool(lv),r=mulberry(seed>>>0),used=new Set();
  const pick=(arr,f)=>{if(!arr.length)return null;for(let t=0;t<80;t++){const x=arr[Math.floor(r()*arr.length)],k=x.en||x;if(!used.has(k)&&(!f||f(x))){used.add(k);return x}}return null};
  const dist=(arr,cur,k,g,ok)=>{const out=[],seen=new Set([g(cur)]);for(let t=0;t<300&&out.length<k;t++){const x=arr[Math.floor(r()*arr.length)],v=g(x);if(v&&!seen.has(v)&&(!ok||ok(x))){seen.add(v);out.push(v)}}return out};
  const same=(a,b)=>String(a).toLowerCase().trim()===String(b).toLowerCase().trim();
  const B={
    vAz:()=>{const w=pick(P.words);return w&&{k:'mc',q:`«${w.az}»`,sub:window.TLI.q+' necədir?',a:w.en,o:shuffle([w.en,...dist(P.words,w,3,o=>o.en,o=>!same(o.az,w.az))],r),say:w.en}},
    vEn:()=>{const w=pick(P.words);return w&&{k:'mc',q:`«${w.en}»`,sub:'nə deməkdir?',a:w.az,o:shuffle([w.az,...dist(P.words,w,3,o=>o.az,o=>!same(o.az,w.az))],r),say:w.en}},
    listen:()=>{const s=pick(P.lis);return s&&{k:'listen',a:s,o:shuffle([s,...dist(P.lis,s,2,o=>o)],r)}},
    tf:()=>{const w=pick(P.words);if(!w)return null;const t=r()<.5,f=dist(P.words,w,1,o=>o.az,o=>!same(o.az,w.az)&&!same(o.en,w.en))[0];return {k:'tf',en:w.en,az:t||!f?w.az:f,a:t||!f}},
    spell:()=>{const w=pick(P.words,x=>/^[a-z]{3,8}$/i.test(x.en));if(!w)return null;const a=w.en.toLowerCase();let t=a.split('');for(let i=0;i<6&&t.join('')===a;i++)t=shuffle(t,r);return {k:'spell',az:w.az,a,tiles:t}},
    order:()=>{const s=pick(P.sents);if(!s)return null;const toks=s.en.split(/\s+/).map(w=>w.replace(/^[¿¡]+|[.,!?;:]+$/g,'')).filter(Boolean),plain=toks.join(' ');let t=toks;for(let i=0;i<6&&t.join(' ')===plain;i++)t=shuffle(toks,r);return {k:'order',az:s.az,a:s.en,tiles:t}}};
  const plan=shuffle(['vAz','vEn','listen','tf','spell','order','vAz','tf','listen'],r).concat([r()<.5?'order':'spell']);
  return plan.map((k,i)=>{const q=B[k]()||B.vAz()||B.vEn();if(q&&i===plan.length-1)q.boss=1;return q}).filter(Boolean)}
window.genGame=genGame;

/* ---------- səslər: oyun başlayan kimi hamısı arxa planda yüklənir (dinləmə sualı gecikməsin, telefonun pis səsinə keçməsin) ---------- */
const GAU={};
function gPrefetch(texts){if(!__A.aiOn()||__A.AI_DOWN)return;const q=[...new Set(texts)].filter(t=>t&&!GAU[t]);
  q.forEach(t=>{let ok,ko;GAU[t]=new Promise((a,b)=>{ok=a;ko=b});GAU[t].catch(()=>{});GAU[t]._ok=ok;GAU[t]._ko=ko});
  const worker=async()=>{while(q.length){const t=q.shift();try{const r=await fetch(__A.ttsUrl(t));if(!r.ok)throw 0;await r.arrayBuffer();GAU[t].done=1;GAU[t]._ok(1)}catch(e){GAU[t]._ko(e);delete GAU[t]}}};
  worker();worker();worker()}
const gReady=(t,ms)=>Promise.race([GAU[t]||Promise.resolve(),new Promise(r=>setTimeout(r,ms))]).catch(()=>{});

/* ---------- oyun ---------- */
let G=null,GACT=false;
const gBolt=()=>{const b=$('bigBolt');if(!b)return '';const c=b.cloneNode(true);c.removeAttribute('id');c.setAttribute('class','gbolt bolt m-happy');return c.outerHTML};
function gSay(t,mood){const s=$('gSay'),b=document.querySelector('#gBox .gbolt');if(s){s.textContent=t;s.classList.remove('on');void s.offsetWidth;s.classList.add('on')}
  if(b){b.setAttribute('class','gbolt bolt m-'+(mood||'happy'));b.classList.remove('jump');void b.getBoundingClientRect();b.classList.add('jump')}}
function startGame(o){G={mode:o.mode||'solo',duel:o.duel||null,lv:o.lv||S.lvl||'a1',seed:o.seed>>>0,qs:genGame(o.seed,o.lv||S.lvl||'a1'),i:0,score:0,correct:0,combo:0,ms:0,done:false};
  if(G.qs.length<5){toast('Bu səviyyə üçün sual tapılmadı');return}
  gPrefetch(G.qs.filter(q=>q.k==='listen').map(q=>q.a).concat(G.qs.filter(q=>q.say).map(q=>q.say)));
  GACT=true;track('game',G.mode);location.hash='game';
  $('gBox').innerHTML=`<div class="gtop"><button class="xbtn" id="gQuit" aria-label="Oyundan çıx">×</button><div class="prog"><i id="gBar" style="width:0"></i></div><b class="gsc" id="gSc">0</b></div>
    <div class="gcom">${gBolt()}<span class="gsay" id="gSay"></span><span class="gcombo" id="gCombo" hidden></span></div>
    <div class="gtime"><i id="gTime"></i></div><div id="gQ"></div>`;
  $('gQuit').onclick=gQuit;gSay(pickL(G_SAY.start),'laugh');setTimeout(gShow,900)}
function gQuit(){if(!G||G.done){location.hash='games';return}
  if(G.mode==='duel')sheet('Dueldən çıxırsan?','<p>Çıxsan, növbən bitmiş sayılacaq və indiki xalın qeydə alınacaq.</p>','<button class="btn" id="gStay">Davam et</button><button class="btn ghost" id="gLeave">Çıx</button>');
  else sheet('Oyundan çıxırsan?','<p>Bu oyunun xalı saxlanmayacaq.</p>','<button class="btn" id="gStay">Davam et</button><button class="btn ghost" id="gLeave">Çıx</button>');
  $('gStay').onclick=closeSheet;$('gLeave').onclick=()=>{closeSheet();if(G.mode==='duel'){G.i=G.qs.length;gEnd()}else{clearTimeout(G.tm);G=null;GACT=false;location.hash='games'}}}
function gShow(){if(!G||G.done)return;if(G.i>=G.qs.length)return gEnd();
  const q=G.qs[G.i],lim=G_LIM[q.k]*1000,box=$('gQ');G.lim=lim;G.locked=false;
  $('gBar').style.width=(G.i/G.qs.length*100)+'%';
  if(q.boss){gSay(pickL(G_SAY.boss),'grr');play('thunder')}
  const head=`<div class="gnum">${q.boss?'<b class="boss">BOSS ×2</b> ':''}Sual ${G.i+1} / ${G.qs.length}</div>`;
  if(q.k==='mc')box.innerHTML=head+`<p class="gq">${esc(q.q)}</p><p class="gsub">${esc(q.sub)}</p><div class="opts gopts2">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  else if(q.k==='listen')box.innerHTML=head+`<p class="gsub">Eşitdiyin cümləni seç</p><button class="bigplay" id="gPlay" aria-label="Dinlə">${__A.IC.spk}</button><div class="opts">${q.o.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
  else if(q.k==='tf')box.innerHTML=head+`<p class="gsub">Tərcümə düzdürmü?</p><div class="gtf"><b>${esc(q.en)}</b><span>=</span><b>${esc(q.az)}</b></div><div class="gtfb"><button class="opt yes" data-v="1">✅ Düzdür</button><button class="opt no" data-v="0">❌ Səhvdir</button></div>`;
  else if(q.k==='spell')box.innerHTML=head+`<p class="gsub">Hərflərdən sözü düzəlt</p><p class="gq">«${esc(q.az)}»</p><div class="gslots" id="gSl">${q.a.split('').map(()=>'<i></i>').join('')}</div><div class="gtiles">${q.tiles.map((t,i)=>`<button class="gtile" data-i="${i}">${esc(t)}</button>`).join('')}</div><button class="w gback" id="gBk">⌫ sil</button>`;
  else box.innerHTML=head+`<p class="gsub">Cümləni qur</p><p class="gq gsm">«${esc(q.az)}»</p><div class="gline" id="gLn"></div><div class="gtiles">${q.tiles.map((t,i)=>`<button class="gtile w2" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
  const tb=$('gTime'),go=()=>{if(!G||G.done||G.qs[G.i]!==q)return;G.locked=false;tb.style.transition='none';tb.style.width='100%';tb.classList.remove('low');void tb.offsetWidth;tb.style.transition=`width ${lim}ms linear`;tb.style.width='0%';
    clearTimeout(G.lowT);G.lowT=setTimeout(()=>tb.classList.add('low'),lim*.7);G.t0=performance.now();clearTimeout(G.tm);G.tm=setTimeout(()=>gAnswer(false,true),lim)};
  tb.style.transition='none';tb.style.width='100%';
  if(q.k==='mc'||q.k==='listen')box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(G.locked)return;const ok=q.o[+b.dataset.i]===q.a;
    box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(q.o[+x.dataset.i]===q.a)x.classList.add('right')});if(!ok)b.classList.add('wrong');gAnswer(ok)});
  if(q.k==='listen'){const pl=()=>speak([{text:q.a}]);$('gPlay').onclick=pl;G.locked=true;const pb=$('gPlay');pb.classList.add('wait');
    gReady(q.a,7000).then(()=>{if(!G||G.qs[G.i]!==q)return;pb.classList.remove('wait');pl();setTimeout(go,350)})}
  else go();
  if(q.k==='tf')box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=(b.dataset.v==='1')===q.a;box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if((x.dataset.v==='1')===q.a)x.classList.add('right')});if(!ok)b.classList.add('wrong');gAnswer(ok)});
  if(q.k==='spell'){const got=[],sl=[...$('gSl').children],tiles=[...box.querySelectorAll('.gtile')];
    const draw=()=>sl.forEach((s,i)=>s.textContent=got[i]!=null?q.tiles[got[i]]:'');
    tiles.forEach(t=>t.onclick=()=>{if(G.locked||t.disabled)return;play('tap');t.disabled=true;got.push(+t.dataset.i);draw();
      if(got.length===q.a.length){const ok=got.map(i=>q.tiles[i]).join('')===q.a;$('gSl').classList.add(ok?'ok':'bad');if(!ok)sl.forEach((s,i)=>s.textContent=q.a[i]);gAnswer(ok)}});
    $('gBk').onclick=()=>{if(G.locked||!got.length)return;const i=got.pop();tiles[i].disabled=false;draw()}}
  if(q.k==='order'){const got=[],ln=$('gLn'),tiles=[...box.querySelectorAll('.gtile')];
    const draw=()=>{ln.innerHTML=got.map((i,n)=>`<button class="gtile w2 in" data-n="${n}">${esc(q.tiles[i])}</button>`).join('');
      ln.querySelectorAll('.in').forEach(b=>b.onclick=()=>{if(G.locked)return;const [i]=got.splice(+b.dataset.n,1);tiles[i].disabled=false;draw()})};
    tiles.forEach(t=>t.onclick=()=>{if(G.locked||t.disabled)return;play('tap');t.disabled=true;got.push(+t.dataset.i);draw();
      if(got.length===q.tiles.length){const norm=s=>(window.fold?fold(s):s).toLowerCase().replace(/[’`]/g,"'").replace(/(\d),(\d)/g,'$1$2').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim(),ok=norm(got.map(i=>q.tiles[i]).join(' '))===norm(q.a);
        ln.classList.add(ok?'ok':'bad');if(!ok)ln.insertAdjacentHTML('afterend',`<p class="gfix">✔ ${esc(q.a)}</p>`);gAnswer(ok)}})}}
function gAnswer(ok,late){if(!G||G.locked||G.done)return;G.locked=true;clearTimeout(G.tm);clearTimeout(G.lowT);
  const q=G.qs[G.i],used=Math.min(G.lim,performance.now()-G.t0),left=1-used/G.lim;G.ms+=Math.round(used);
  const tb=$('gTime');tb.style.transition='none';tb.style.width=(Math.max(0,left)*100)+'%';
  $('gQ').querySelectorAll('button').forEach(b=>b.disabled=true);
  if(ok){G.correct++;G.combo++;const mult=(G.combo>=5?2:G.combo>=3?1.5:1)*(q.boss?2:1),pts=Math.round((100+50*left)*mult);G.score+=pts;play('ok');
    const sc=$('gSc');sc.textContent=G.score;sc.classList.remove('pop');void sc.offsetWidth;sc.classList.add('pop');gFloat('+'+pts);
    if(G.combo===5||G.combo>5&&G.combo%2===1)gSay(pickL(G_SAY.c5),'love');else if(G.combo===3)gSay(pickL(G_SAY.c3),'laugh');else if(left>.65)gSay(pickL(G_SAY.fast),'laugh');else gSay(pickL(G_SAY.ok),'happy');
    if(q.k==='mc'&&q.say&&(GAU[q.say]&&GAU[q.say].done||!__A.aiOn()))setTimeout(()=>speak([{text:q.say}]),150)}
  else{G.combo=0;play('no');if(late){gSay(pickL(G_SAY.late),'sleep');const r=$('gQ').querySelector('.opt.right')||null;$('gQ').querySelectorAll('.opt').forEach(x=>{const v=x.dataset.v!=null?(x.dataset.v==='1')===q.a:q.o&&q.o[+x.dataset.i]===q.a;if(v)x.classList.add('right')});
      if(q.k==='spell'||q.k==='order'){$('gQ').insertAdjacentHTML('beforeend',`<p class="gfix">✔ ${esc(q.a)}</p>`)}}else gSay(pickL(G_SAY.no),'sad')}
  const c=$('gCombo');c.hidden=G.combo<3;c.textContent='🔥 '+G.combo+' ardıcıl'+(G.combo>=5?' · ×2':' · ×1.5');
  setTimeout(()=>{if(!G||G.done)return;G.i++;gShow()},ok?1100:2000)}
function gFloat(t){const b=$('gSc');if(!b)return;const r=b.getBoundingClientRect(),f=document.createElement('div');f.className='float gfl';f.textContent=t;f.style.left=(r.left-10)+'px';f.style.top=(r.top+18)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1100)}
async function gEnd(){if(!G||G.done)return;G.done=true;clearTimeout(G.tm);clearTimeout(G.lowT);$('gBar').style.width='100%';
  const g=GM(),t=today();
  if(G.mode==='solo'){const rec=G.score>g.best&&G.score>0;if(rec)g.best=G.score;g.games[t]=(g.games[t]||0)+1;save();
    const xp=g.games[t]<=G_XP_GAMES?G.correct:0;return gResultSolo(rec,xp)}
  return duelFinish({game:'mix',score:G.score,correct:G.correct,total:G.qs.length,ms:G.ms,duel:G.duel,host:$('gQ')})}
const gApi=async b=>{const r=await fetch('/api/duel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:S.uid,name:S.me&&S.me.name,look:S.look,...b})});return r.json()};
function gConf(){const c=['#ffc83d','#ff9f1c','#2f7de1','#7b56d6','#16956a','#ef5d5d'];for(let i=0;i<50;i++){const d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=c[i%c.length];d.style.setProperty('--x',(Math.random()*160-80)+'px');d.style.setProperty('--r',(Math.random()*720)+'deg');d.style.setProperty('--d',(1.6+Math.random()*1.4)+'s');document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}}
function gResultSolo(rec,xp){const [tt,tx]=G_TITLE(G.correct),g=GM();
  $('gQ').innerHTML=`<div class="gres"><div class="gbig">${G.score}</div><div class="note">xal · ${G.correct}/${G.qs.length} düzgün</div>${rec?'<div class="grec">🏆 Yeni rekord!</div>':`<div class="note">Rekordun: <b>${g.best}</b></div>`}
    <h2>${tt}</h2><p>${tx}</p>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:`<p class="lim">Bugünkü oyun XP-si ${G_XP_GAMES} oyunla məhdudlaşır — amma rekord qırmaq olar!</p>`}
    <button class="btn" id="gAgain">🔁 Yenə oyna</button><button class="btn duelb" id="gDuel">⚔️ Dostunu duelə çağır</button><a class="btn ghost" href="#games">Oyunlar</a></div>`;
  gSay(G.correct>=8?'Möhtəşəm oyun idi! 🎉':G.correct>=5?'Pis deyil! Yenə oynayaq? 😄':'Növbəti dəfə mütləq! 💪',G.correct>=8?'love':G.correct>=5?'laugh':'worried');
  if(rec||G.correct>=8){gConf();if(rec&&G.correct>=8)fireworks(2500)}
  if(xp)setTimeout(()=>addXP(xp,null,$('gXp')),400);
  $('gAgain').onclick=soloGame;$('gDuel').onclick=()=>createDuel('mix')}


/* ---------- duellər: bütün oyunlar üçün ümumi ----------
   mix — Şimşək Qarışığı, word — Söz Ovu, det — Səs Detektivi (pulsuz oyunlar: duel gündə 3 dəfə pulsuz, sonra Premium)
   talk — Söhbət Ustası (Premium oyun: dueli yalnız Premium yaradır). Çağırışı qəbul etmək həmişə hamı üçün pulsuzdur. */
const DG={mix:{n:'Şimşək Qarışığı',i:'⚡',d:'Eyni 10 qarışıq sual: tərcümə, dinləmə, hərflərdən söz, cümlə qurma.'},
  word:{n:'Söz Ovu',i:'🦉',d:'Eyni hərf şəbəkəsi — kim gizli sözləri daha tez tapacaq?'},
  det:{n:'Səs Detektivi',i:'🐱',d:'Eyni 8 cümlə — eşitdiyindən fərqli yazılmış sözü tap.'},
  talk:{n:'Söhbət Ustası',i:'💬',d:'Eyni səhnə, fərqli rollar: biriniz bir tərəfi, digəriniz o biri tərəfi oynayır. Kim öz rolunu daha yaxşı oynayacaq?'}};
const DG_PREM=['talk'],FREE_DUELS=3;
let DLIVE=null;   // aktiv duel oyunu — oyundan çıxanda nəticə yenə də göndərilsin
const dSay=(t,m)=>{if($('gSay'))gSay(t,m);else if(window.chrSay&&$('cSay'))chrSay(t,m==='laugh'||m==='love'?'happy':m==='sad'?'sad':'think')};
const duelUrl=id=>location.origin+'/#duel/'+id;
const dgOf=d=>DG[d&&d.game]?d.game:'mix';
function duelShare(id,score,game){const u=duelUrl(id),nm=S.me&&S.me.name?S.me.name:'Dostun',T=`${nm} səni «${DG[game||'mix'].n}» duelinə çağırır ⚔️ ${score?`Xalı: ${score}. Keçə bilərsən? `:''}Gəl görək kim qalib olacaq!`;
  track('duel','share');if(navigator.share)navigator.share({title:'Addım duel',text:T,url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(T+' '+u).then(()=>toast('Link kopyalandı')).catch(()=>{});}}
const duelLinks=(id,score,game)=>{const u=duelUrl(id),nm=S.me&&S.me.name?S.me.name:'Dostun',T=encodeURIComponent(`${nm} səni «${DG[game||'mix'].n}» duelinə çağırır ⚔️ Keçə bilərsən? ${u}`);
  return `<div class="dlink"><input readonly value="${esc(u)}" id="dLnk" aria-label="Duel linki"><button class="w" id="dCp">Kopyala</button></div>
  <button class="btn" id="dSh">📤 Linki göndər</button><a class="btn wa" href="https://wa.me/?text=${T}" target="_blank" rel="noopener">WhatsApp</a>`};
function bindLinks(id,score,game){$('dSh').onclick=()=>duelShare(id,score,game);$('dCp').onclick=()=>{const i=$('dLnk');i.select();navigator.clipboard&&navigator.clipboard.writeText(i.value).then(()=>toast('Link kopyalandı')).catch(()=>{})}}
function needName(then){if(S.me&&S.me.name)return then();
  sheet('Adın nədir?','<p>Rəqibin səni bu adla görəcək.</p><input type="text" id="gNm" maxlength="20" placeholder="Məs: Leyla" style="width:100%">','<button class="btn" id="gNmOk">Davam et</button>');
  setTimeout(()=>$('gNm')&&$('gNm').focus(),50);
  $('gNmOk').onclick=()=>{const v=$('gNm').value.trim().replace(/\s+/g,' ');if(v.length<2){toast('Ən azı 2 hərf yaz.');return}
    S.me={id:S.uid,name:v,color:Math.floor(Math.random()*(__A.COLORS?__A.COLORS.length:6))};save();drawHeader();closeSheet();then()}}
function duelPremSheet(why){track('duel','locked');sheet('Duel — Premium',`<p>${why||'Bu dueli yaratmaq'} <b>Premium</b> istifadəçilər üçündür. Sənə gələn duel çağırışlarını isə hər zaman pulsuz qəbul edə bilərsən.</p><p class="lim">Pulsuz oyunlarda (Şimşək Qarışığı, Söz Ovu, Səs Detektivi) gündə ${FREE_DUELS} duel pulsuzdur. Premium-da: limitsiz duel, «Söhbət Ustası» oyunu, limitsiz şimşəkcik və +50% XP.</p>`,'<a class="btn sun" href="#premium" id="gPr">👑 Premium-a bax</a><button class="btn ghost" id="shClose">Sonra</button>');
  $('gPr').onclick=closeSheet;$('shClose').onclick=closeSheet}
async function duelQuota(){if(isPrem())return {prem:true,left:Infinity};try{const r=await (await fetch('/api/duel?quota=1&uid='+encodeURIComponent(S.uid))).json();if(r&&r.prem)return {prem:true,left:Infinity};return {prem:false,left:Math.max(0,(r.limit||FREE_DUELS)-(r.used||0))}}catch(e){return {prem:false,left:null}}}
/* duel yarat: əvvəl oyunu seç, sonra kimə (dost / açıq lobbi / link) */
function createDuel(game){if(!game)return pickDuelGame();
  if(DG_PREM.includes(game)&&!isPrem())return duelPremSheet(`«${DG[game].n}» duelini yaratmaq`);
  needName(async()=>{const q=await duelQuota();if(!q.prem&&q.left===0)return duelPremSheet(`Bu günün ${FREE_DUELS} pulsuz duelini istifadə etdin. Sabah yenə ${FREE_DUELS} duel pulsuz olacaq — indi daha çox duel`);
    const lim=q.prem?'':q.left==null?'':`<p class="dquota">🎟️ Bu gün <b>${q.left}</b> pulsuz duelin qalıb</p>`;
    sheet(`${DG[game].i} ${DG[game].n} — duel`,`<p class="note" style="margin-top:-4px">${esc(DG[game].d)} Əvvəl sən oynayırsan, sonra rəqib istədiyi vaxt oynayır (48 saat).</p>${lim}<div class="dmodes">
    <button class="dmode" data-m="friend"><span class="dmi">👥</span><span><b>Dostuna göndər</b><small>Yalnız seçdiyin dost qoşula bilər — ona bildiriş gedir</small></span></button>
    <button class="dmode" data-m="public"><span class="dmi">🌍</span><span><b>Açıq duel</b><small>Lobbidə görünür — istənilən oyunçu qoşula bilər</small></span></button>
    <button class="dmode" data-m="link"><span class="dmi">🔗</span><span><b>Link ilə</b><small>Linki WhatsApp, Instagram və ya istədiyin yerə göndər</small></span></button></div>`,'<button class="btn ghost" id="shClose">Bağla</button>');
    $('shClose').onclick=closeSheet;document.querySelectorAll('.dmode').forEach(b=>b.onclick=()=>b.dataset.m==='friend'?pickFriend(game):doCreateDuel(game,b.dataset.m))})}
function pickDuelGame(){const P=isPrem();
  sheet('Hansı oyunda duel? ⚔️',`<div class="dmodes">${Object.keys(DG).filter(k=>window.TL==='en'||k!=='talk').map(k=>`<button class="dmode" data-g="${k}"><span class="dmi">${DG[k].i}</span><span><b>${DG[k].n}</b><small>${DG_PREM.includes(k)?(P?'👑 Premium oyun':'🔒 Premium'):(P?'Limitsiz':`Gündə ${FREE_DUELS} duel pulsuz`)}</small></span></button>`).join('')}</div>`,'<button class="btn ghost" id="shClose">Bağla</button>');
  $('shClose').onclick=closeSheet;document.querySelectorAll('.dmode[data-g]').forEach(b=>b.onclick=()=>{closeSheet();createDuel(b.dataset.g)})}
async function pickFriend(game){const F=window.__social?await __social.frLoad():null,list=(F&&F.friends)||[];
  if(!list.length){sheet('Dost seç 👥','<p>Hələ dostun yoxdur. Liqada birinin adına toxunub dostluq göndər və ya Profil → Dostlar bölməsindən dost linkini paylaş.</p>','<a class="btn" href="#profile" id="pfGo">Dostlar bölməsinə keç</a><button class="btn ghost" id="shClose">Bağla</button>');$('pfGo').onclick=closeSheet;$('shClose').onclick=closeSheet;return}
  sheet('Kimi çağırırsan? ⚔️',`<div class="fpick">${list.map(f=>`<button class="frow fp" data-p="${f.pid}">${avatar(f.name,f.color,f.look)}<span><b>${esc(f.name)}</b><small>${esc(f.tierName||'')} · 🔥 ${f.streak} · ⚡ ${f.xp} XP</small></span><span class="go">›</span></button>`).join('')}</div>`,'<button class="btn ghost" id="shClose">Geri</button>');
  $('shClose').onclick=()=>createDuel(game);document.querySelectorAll('.fp').forEach(b=>b.onclick=()=>doCreateDuel(game,'friend',b.dataset.p))}
const dlOf=d=>(/^(it|es)-/.exec(String(d.lv||''))||[,'en'])[1];
async function doCreateDuel(game,mode,pid){closeSheet();let r=null;try{r=await gApi({action:'create',lv:(window.TL&&window.TL!=='en'?window.TL+'-':'')+(S.lvl||'a1'),mode,pid,game})}catch(e){}
  if(!r||r.error){if(r&&r.error==='premium')return duelPremSheet(`«${DG[game].n}» duelini yaratmaq`);if(r&&r.error==='free_limit')return duelPremSheet(`Bu günün ${FREE_DUELS} pulsuz duelini istifadə etdin. Sabah yenə ${FREE_DUELS} duel pulsuz olacaq — indi daha çox duel`);
    toast(r&&r.error==='limit'?'Bu gün çox duel yaratdın — sabah davam et.':r&&r.error==='not_friends'?'Bu istifadəçi dost siyahında deyil.':'Duel yaradılmadı — interneti yoxla.');return}
  track('duel','create_'+game+'_'+mode);startDuelGame(r.game||game,{id:r.id,role:'a',kind:r.mode,to:r.to,game:r.game||game,left:r.left},r.seed,r.lv,null)}
/* duel oyununu başlat (çağıran — role a, qəbul edən — role b) */
function startDuelGame(game,duel,seed,lv,talkRole){duel.game=game;
  if(game==='word')return window.__pg&&__pg.wordHunt({seed,lv,duel});
  if(game==='det')return window.__pg&&__pg.detective({seed,lv,duel});
  if(game==='talk')return window.__talk&&__talk.start({seed,lv,duel,role:talkRole});
  return startGame({mode:'duel',duel,seed,lv})}
/* hər oyunun sonunda: nəticəni göndər və duel ekranını göstər */
async function duelFinish(res){const host=res.host||$('gQ');if(!host)return;DLIVE=null;
  host.innerHTML='<p class="note" style="text-align:center;margin:30px 0">Nəticə göndərilir…</p>';
  let d=null;try{d=await gApi({action:'play',id:res.duel.id,score:res.score,correct:res.correct,ms:Math.round(res.ms||0),detail:res.detail||'',role:res.role||null})}catch(e){}
  if(!d||d.error){host.innerHTML=`<div class="card"><p>Nəticəni göndərmək alınmadı (${esc((d&&d.error)||'şəbəkə')}). İnternetini yoxla və yenidən cəhd et.</p><button class="btn" id="gRetry">Yenidən göndər</button></div>`;$('gRetry').onclick=()=>duelFinish(res);return}
  if(res.duel.role==='a'){const g=GM();g.open=[...new Set([d.id].concat(g.open))].slice(0,20);save();return gResultDuelA(d,res,host)}
  gResultDuel(d,res,host)}
const notifBtn=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&Notification.permission==='default'&&S.notif!==0?'<button class="btn ghost" id="dNotif">🔔 Nəticəni bildirişlə al</button>':'';
function bindNotif(){const b=$('dNotif');if(b)b.onclick=()=>{askNotif();b.remove()}}
function gResultDuelA(d,res,host){const k=res.duel.kind,to=res.duel.to,game=dgOf(d),left=res.duel.left;
  const txt=k==='friend'?`<h2>Çağırış göndərildi! 📨</h2><p><b>${esc(to||'Dostun')}</b> bildiriş alacaq və 48 saat ərzində öz növbəsini oynayacaq. Xalın ona gizli qalacaq 🤫</p>`
    :k==='public'?`<h2>Açıq duel lobbidədir! 🌍</h2><p>İstənilən oyunçu «Açıq duellər» siyahısından qoşula bilər. Kimsə oynayan kimi sənə bildiriş gələcək. İstəsən, linki də paylaş:</p>`
    :`<h2>Növbən bitdi! ⚔️</h2><p>İndi linki dostuna göndər. O, 48 saat ərzində istədiyi vaxt oynayacaq. Xalın ona gizli qalacaq 🤫</p>`;
  host.innerHTML=`<div class="gres"><div class="gbig">${res.score}</div><div class="note">xal · ${res.correct}/${res.total} düzgün</div>${txt}
  ${left!=null&&left>=0?`<p class="dquota">🎟️ Bu gün daha <b>${left}</b> pulsuz duelin qalıb</p>`:''}
  ${k==='friend'?'':duelLinks(d.id,res.score,game)}${notifBtn()}<a class="btn ghost" href="#games">Oyunlar</a></div>`;if(k!=='friend')bindLinks(d.id,res.score,game);bindNotif();dSay(k==='friend'?'Qoy cavab versin, görək! 😏':'Göndər, qoy titrəsin! 😏','laugh')}
const safeBtn=d=>{const o=d.you==='a'?d.b:d.a;return !o||!o.name||o.hidden||d.you==='a'&&!d.b?'':'<button class="sfl" id="gSafe">⚑ Rəqibdən şikayət et və ya blokla</button>'};
const bindSafe=d=>{const b=$('gSafe');if(b)b.onclick=()=>safetySheet((d.you==='a'?d.b:d.a).name,{duel:d.id},()=>{location.hash='games'})};
function vsHTML(d){const A=d.a,B=d.b||{name:'?',look:{}},w=d.winner;
  const side=(p,k)=>`<div class="vsp ${w===k?'win':''}">${w===k?'<span class="vscr">👑</span>':''}${avatar(p.name||'?',0,p.look)}<b>${esc(p.name||'?')}</b><span class="vss">${p.score!=null?p.score:'🤫'}</span><small>${p.correct!=null?p.correct+' düz':p.done?'gizli':'gözlənilir'}</small></div>`;
  return `<div class="vsg">${DG[dgOf(d)].i} ${DG[dgOf(d)].n}</div><div class="vs">${side(A,'a')}<div class="vsx">VS</div>${side(B,'b')}</div>`}
function duelXP(d){const g=GM(),t=today(),me=d.you;if(!me||d.status!=='done'||g.seen[d.id])return 0;g.seen[d.id]=1;g.duels[t]=(g.duels[t]||0)+1;save();
  if(d.winner===me)g.wins=(g.wins||0)+1;if(g.duels[t]>G_XP_DUELS)return 0;return d.winner==='tie'?DUEL_XP.tie:d.winner===me?DUEL_XP.win:DUEL_XP.loss}
const talkReplay=d=>window.__talk&&d.game==='talk'&&d.status==='done'?__talk.replayHTML(d):'';
function gResultDuel(d,res,host){const me=d.you,won=d.winner===me,tie=d.winner==='tie',xp=duelXP(d),newbie=!S.onboarded,game=dgOf(d);
  const title=tie?'Heç-heçə! 🤝':won?'Qalib gəldin! 🏆':'Bu dəfə uduzdun 😅',
    line=tie?'Eyni xal! Bu, ancaq revanşla həll olunar.':won?pickL(['Rəqibin indi lüğət axtarır 😂','Ağıllı və sürətli — qalib sənsən!','Zirvə səninlədir 👑']):pickL(['Amma az qalmışdı! Revanş?','Heç nə, növbəti dəfə sən qazanacaqsan 💪','Rəqibin yaxşı hazırlaşıb, sən daha yaxşı hazırlaş 😉']);
  host.innerHTML=`<div class="gres">${vsHTML(d)}<h2>${title}</h2><p>${line}</p>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:''}${talkReplay(d)}
    <button class="btn duelb" id="gRev">⚔️ Revanş</button>
    ${newbie?'<a class="btn sun" href="#welcome" id="gJoin">🚀 Addım-da ingilis dilini öyrənməyə başla</a>':''}<a class="btn ghost" href="#games">Oyunlar</a>${safeBtn(d)}</div>`;bindSafe(d);
  dSay(won?'Qalib! Rəqs edirəm 💃':tie?'Heç-heçə? Bu nə gərginlikdir! 😳':'Ağlamıram, gözümə toz düşüb 🥲',won?'love':tie?'worried':'sad');
  if(won){gConf();fireworks(2500)}else if(!tie)play('sad');
  if(xp)setTimeout(()=>addXP(xp,null,$('gXp')),400);
  $('gRev').onclick=()=>createDuel(game)}

/* duel linki açılanda (#duel/ID) */
async function openDuel(id){id=String(id||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);GACT=true;G=null;
  $('gBox').innerHTML='<a class="back" href="#games">‹ Oyunlar</a><div id="gQ"><p class="note" style="text-align:center;margin:40px 0">Duel yüklənir…</p></div>';
  let d=null;try{d=await (await fetch('/api/duel?id='+id+'&uid='+encodeURIComponent(S.uid))).json()}catch(e){}
  const q=$('gQ');if(!q)return;
  if(!d||d.error){q.innerHTML=`<div class="card gres"><h2>Duel tapılmadı 🤔</h2><p>Link səhv ola bilər. Yenisini istə və ya özün oyna.</p><button class="btn" id="gSolo">⚡ Şimşək Qarışığı oyna</button></div>`;$('gSolo').onclick=soloGame;return}
  track('duel','open');const game=dgOf(d),G0=DG[game];
  const dl=dlOf(d);if(d.status!=='done'&&d.you!=='a'&&dl!==(window.TL||'en')){const N=window.TLS[dl].n;q.innerHTML=`<div class="card gres"><h2>Bu duel ${esc(N.toLowerCase())} üçündür</h2><p>Qəbul etmək üçün tətbiqdə ${esc(N.toLowerCase())} kursuna keç. İrəliləyişin itmir — hər dilin öz irəliləyişi saxlanılır.</p><button class="btn" id="gSw">${esc(N)}nə keç</button><a class="btn ghost" href="#games">Oyunlar</a></div>`;$('gSw').onclick=()=>{try{sessionStorage.setItem('addim-duel-after',d.id)}catch(e){}window.setTL(dl)};return}
  if(d.status==='done'){const xp=duelXP(d);q.innerHTML=`<div class="gres">${vsHTML(d)}<h2>${d.you?(d.winner==='tie'?'Heç-heçə 🤝':d.winner===d.you?'Qalib sənsən! 🏆':'Bu dəfə uduzdun 😅'):'Duel bitib'}</h2>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:''}${talkReplay(d)}<button class="btn duelb" id="gRev">⚔️ Yeni duel</button><a class="btn ghost" href="#games">Oyunlar</a>${d.you?safeBtn(d):''}</div>`;bindSafe(d);
    if(xp){if(d.winner===d.you){gConf()}setTimeout(()=>addXP(xp,null,$('gXp')),400)}$('gRev').onclick=()=>createDuel(game);return}
  if(d.you==='a'){q.innerHTML=`<div class="gres">${vsHTML(d)}<h2>${d.status==='expired'?'Rəqib gəlmədi ⌛':'Rəqibini gözləyirsən ⏳'}</h2><p>${d.status==='expired'?'48 saat ərzində heç kim oynamadı. Yeni duel yarat.':'Linki hələ göndərməmisənsə, indi göndər.'}</p>${d.status==='expired'?'':duelLinks(d.id,0,game)}<a class="btn ghost" href="#games">Oyunlar</a></div>`;if(d.status!=='expired')bindLinks(d.id,0,game);return}
  if(d.status==='expired'||!d.canPlay){q.innerHTML=`<div class="card gres"><h2>${d.status==='expired'?'Duelin vaxtı bitib ⌛':d.private&&!d.forMe?'Bu duel başqası üçün nəzərdə tutulub 🔒':'Bu duel artıq başqası tərəfindən qəbul edilib'}</h2><p>Narahat olma — özün oyna və rekord qır!</p><button class="btn" id="gSolo">⚡ Şimşək Qarışığı oyna</button></div>`;$('gSolo').onclick=soloGame;return}
  const left=Math.max(1,Math.round((d.expires-Date.now())/3600e3)),roleInfo=game==='talk'&&window.__talk?__talk.inviteRole(d):'';
  q.innerHTML=`<div class="gres ginv">${avatar(d.a.name,0,d.a.look)}<h2>${d.pub&&!d.forMe?`<b>${esc(d.a.name)}</b> açıq duel açıb! 🌍`:`<b>${esc(d.a.name)}</b> səni duelə çağırdı! ⚔️`}</h2>
    <div class="ginfo"><span>${G0.i} Oyun: <b>${G0.n}</b></span><span>📚 Səviyyə: <b>${esc(d.lv.toUpperCase())}</b></span><span>🤫 Rəqibin xalı: gizli</span><span>⏳ ${left} saat qalıb</span></div>
    <p class="note">${esc(G0.d)} Sürətli və düzgün cavab daha çox xal gətirir 🔥</p>${roleInfo}
    <button class="btn sun" id="gAcc">Qəbul et və başla</button><a class="btn ghost" href="#games">Sonra</a>${safeBtn(d)}</div>`;bindSafe(d);
  $('gAcc').onclick=()=>needName(async()=>{const b=$('gAcc');if(b)b.disabled=true;let r=null;try{r=await gApi({action:'start',id:d.id})}catch(e){}
    if(!r||r.error){toast(r&&r.error==='taken'?'Bu duel artıq qəbul edilib.':r&&r.error==='private'?'Bu duel başqası üçündür.':r&&r.error==='expired'?'Duelin vaxtı bitib.':'Başlamaq alınmadı — interneti yoxla.');if(b)b.disabled=false;return}
    track('duel','accept_'+(r.game||'mix'));startDuelGame(r.game||'mix',{id:d.id,role:'b',game:r.game||'mix'},r.seed,r.lv,r.role?(r.role==='a'?1:0):null)})}

/* ---------- oyunlar səhifəsi ---------- */
function soloGame(){startGame({mode:'solo',seed:Math.floor(Math.random()*2**31),lv:S.lvl||'a1'})}
const SWORDS=`<svg class="tsw" viewBox="0 0 120 110" aria-hidden="true"><g class="sw1"><path d="M22 14l58 58-6 6L16 20z" fill="#e8ecf3" stroke="#8b97ab" stroke-width="2"/><path d="M68 66l16-4-4 16z" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/><path d="M78 76l14 14" stroke="#7b4a1e" stroke-width="8" stroke-linecap="round"/><circle cx="95" cy="93" r="6" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/></g>
  <g class="sw2"><path d="M98 14L40 72l6 6 58-58z" fill="#e8ecf3" stroke="#8b97ab" stroke-width="2"/><path d="M52 66l-16-4 4 16z" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/><path d="M42 76L28 90" stroke="#7b4a1e" stroke-width="8" stroke-linecap="round"/><circle cx="25" cy="93" r="6" fill="#ffd84d" stroke="#b8860b" stroke-width="2"/></g>
  <g class="spk"><path d="M60 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fff"/></g><text x="60" y="108" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" opacity=".9">VS</text></svg>`;
function duelRow(d,kind){const op=kind==='mine'?(d.you==='a'?d.b:d.a):d.a,lv=esc(String(d.lv||'').toUpperCase()),gi=DG[dgOf(d)];
  if(kind!=='mine')return `<div class="grow">${avatar(op.name,0,op.look)}<span><b>${esc(op.name)}</b><small>${gi.i} ${gi.n} · ${kind==='inv'?'səni çağırdı ⚔️':'açıq duel 🌍'} · ${lv} · ⏳ ${Math.max(1,Math.round((d.expires-Date.now())/3600e3))} saat</small></span><a class="btn sm ${kind==='inv'?'sun':''}" href="#duel/${esc(d.id)}">${kind==='inv'?'Qəbul et':'Qoşul'}</a></div>`;
  const st=d.status==='done'?(d.winner==='tie'?'🤝 Heç-heçə':d.winner===d.you?'🏆 Qazandın':'😅 Uduzdun'):d.status==='expired'?'⌛ Vaxtı bitdi':d.pub?'🌍 Lobbidə gözləyir':d.private?'📨 Dostun gözlənilir':'⏳ Rəqib gözlənilir';
  const sc=d.status==='done'?`${d.you==='a'?d.a.score:d.b.score} – ${d.you==='a'?d.b.score:d.a.score}`:'';
  return `<a class="grow" href="#duel/${esc(d.id)}">${avatar(op&&op.name||'?',0,op&&op.look)}<span><b>${esc(op&&op.name||'Rəqib hələ yoxdur')}</b><small>${gi.i} ${gi.n} · ${st}${sc?' · '+sc:''}</small></span><span class="go">›</span></a>`}
async function renderGames(){const g=GM(),P=isPrem(),b=$('gsBox'),t=today(),played=Math.min(G_XP_GAMES,g.games[t]||0);
  const tile=(id,cls,art,title,sub,best,prem)=>`<button class="ghtile ${cls}" id="${id}"><span class="tbg"></span><span class="ttag ${prem?'pt':''}">${prem?(P?'👑 Premium':'🔒 Premium'):'Hamı üçün'}</span><span class="tart">${art}</span><b>${title}</b><small>${sub}</small>${best!=null?`<span class="tbest">🏆 ${best}</span>`:''}</button>`;
  b.innerHTML=`<div class="ghero"><div><h2>Oyun zalı 🎮</h2><p>Oyna, gül, öyrən — oyunlar şimşəkcik xərcləmir.</p></div>
    <div class="gstats"><span>🎯 Bu gün <b>${played}/${G_XP_GAMES}</b> XP-li oyun</span><span>🏆 Rekord <b>${g.best||0}</b></span><span>⚔️ Duel qələbəsi <b>${g.wins||0}</b></span></div></div>
  <div class="gwrap"><div class="ggrid">${window.__tree&&window.isXmas&&isXmas()?tile('gsTree','t-tree',__tree.tileArt(),'🆕 Yolkanı bəzə','Hər sözə bir bəzək 🎄',g.best_x||0,false):''}${tile('gsPlay','t-bolt',gBolt().replace('gbolt bolt m-happy','gbolt bolt m-happy tchr'),'Şimşək Qarışığı','10 qarışıq sual · kombo 🔥',g.best||0,false)}
    ${window.TL==='en'?tile('gsTalk','t-talk',window.__talk?__talk.ART:'💬','Söhbət Ustası','Rolu oyna, qarşı tərəfi razı sal 💬',g.best_t||0,true):''}
    ${tile('gsWord','t-owl',OWL,'Söz Ovu','Gizli sözləri tap 🔍',g.best_w||0,false)}
    ${tile('gsDet','t-cat',CAT,'Səs Detektivi','Yalan deyən sözü tut 🎧',g.best_d||0,false)}
    ${tile('gsDuel','t-duel',SWORDS,'Duel','İstənilən oyunda rəqibə meydan oxu',null,false)}</div></div>
  <div class="arena"><div class="arh"><h3>⚔️ Duel arenası</h3><button class="btn sm duelb" id="gsNew">+ Duel yarat</button></div>
    <p class="note" style="margin-top:8px" id="gsQuota">Pulsuz oyunlarda gündə ${FREE_DUELS} duel pulsuzdur, «Söhbət Ustası» dueli — Premium. Çağırışları və açıq duelləri isə hamı pulsuz qəbul edə bilər.</p>
    <div id="gsInv"></div><h4>🌍 Açıq duellər</h4><div id="gsOpen"><p class="note">Yüklənir…</p></div><h4>📜 Duellərim</h4><div id="gsList"><p class="note">Yüklənir…</p></div></div>`;
  $('gsPlay').onclick=soloGame;$('gsDuel').onclick=()=>createDuel();$('gsNew').onclick=()=>createDuel();$('gsWord').onclick=()=>__pg.wordHunt();$('gsDet').onclick=()=>__pg.detective();if($('gsTalk'))$('gsTalk').onclick=()=>window.__talk&&__talk.start();if($('gsTree'))$('gsTree').onclick=()=>__tree.start();
  const U=encodeURIComponent(S.uid),J=u=>fetch(u).then(r=>r.json()).catch(()=>null);
  const [mine,open,inv,qt]=await Promise.all([J('/api/duel?mine=1&uid='+U),J('/api/duel?open=1&uid='+U),J('/api/duel?invites=1&uid='+U),P?null:J('/api/duel?quota=1&uid='+U)]);
  if(!$('gsList'))return;const dlang=d=>dlOf(d),items=(mine&&mine.items)||[],oi=((open&&open.items)||[]).filter(d=>dlang(d)===(window.TL||'en')),ii=(inv&&inv.items)||[];
  if(qt&&!qt.prem&&$('gsQuota'))$('gsQuota').innerHTML=`🎟️ Bu gün <b>${Math.max(0,(qt.limit||FREE_DUELS)-(qt.used||0))}/${qt.limit||FREE_DUELS}</b> pulsuz duelin qalıb (Şimşək Qarışığı, Söz Ovu, Səs Detektivi). «Söhbət Ustası» dueli — Premium. Çağırışları qəbul etmək həmişə pulsuzdur.`;
  else if(P&&$('gsQuota'))$('gsQuota').textContent='👑 Premium: bütün oyunlarda limitsiz duel. Çağırışları və açıq duelləri hamı pulsuz qəbul edə bilər.';
  $('gsInv').innerHTML=ii.length?`<h4>📨 Sənə gələn çağırışlar</h4>${ii.map(d=>duelRow(d,'inv')).join('')}`:'';
  $('gsOpen').innerHTML=oi.length?oi.map(d=>duelRow(d,'open')).join(''):`<p class="note">Hazırda açıq duel yoxdur. Birincisini sən aç! 🌍</p>`;
  $('gsList').innerHTML=items.length?items.map(d=>duelRow(d,'mine')).join(''):`<p class="note">Hələ duel yoxdur.</p>`;
  duelCheck(items)}

/* ---------- tətbiq daxilində bildirişlər: yeni çağırış və duel nəticəsi ---------- */
function dBanner(icon,title,body,href){let el=$('dBan');if(el)el.remove();el=document.createElement('a');el.id='dBan';el.className='dban';el.href=href||'#games';
  el.innerHTML=`<span class="dbi">${icon}</span><span><b>${esc(title)}</b><small>${esc(body)}</small></span><button class="dbx" aria-label="Bağla">×</button>`;document.body.appendChild(el);
  play('ok');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}
  requestAnimationFrame(()=>el.classList.add('on'));const hide=()=>{el.classList.remove('on');setTimeout(()=>el.remove(),400)};
  el.querySelector('.dbx').onclick=e=>{e.preventDefault();e.stopPropagation();hide()};el.onclick=()=>setTimeout(hide,50);setTimeout(hide,8000)}
const busyNow=()=>location.hash==='#game'||location.hash==='#lesson'||location.hash==='#quiz';
async function invCheck(){const g=GM();g.inv=g.inv||{};let r=null;try{r=await (await fetch('/api/duel?invites=1&uid='+encodeURIComponent(S.uid))).json()}catch(e){return}
  const n=((r&&r.items)||[]).filter(d=>!g.inv[d.id]);if(!n.length)return;if(busyNow())return;n.forEach(d=>g.inv[d.id]=1);save();
  const d=n[0],gi=DG[dgOf(d)];dBanner('⚔️',`${d.a.name} səni duelə çağırdı!`,`${gi.i} ${gi.n} · ${n.length>1?`daha ${n.length-1} çağırış · `:''}qəbul etmək üçün toxun`,'#duel/'+d.id)}
async function duelCheck(items){const g=GM();if(!items){invCheck();if(!g.open.length)return;try{items=(await (await fetch('/api/duel?mine=1&uid='+encodeURIComponent(S.uid))).json()).items||[]}catch(e){return}}
  const fresh=items.filter(d=>d.you==='a'&&d.status==='done'&&!g.seen[d.id]);g.open=items.filter(d=>d.you==='a'&&(d.status==='open'||d.status==='playing')).map(d=>d.id);save();
  if(!fresh.length)return;if(busyNow())return;const d=fresh[0],xp=duelXP(d);fresh.slice(1).forEach(x=>{const v=duelXP(x);if(v)addXP(v)});
  if(xp)addXP(xp);const won=d.winner==='a',tie=d.winner==='tie';
  dBanner(won?'🏆':tie?'🤝':'⚔️',won?'Dueli qazandın!':tie?'Duel heç-heçə bitdi':`${d.b.name} dueli qazandı`,`${DG[dgOf(d)].i} ${DG[dgOf(d)].n} · ${d.a.score} : ${d.b.score}${xp?` · +${xp} XP`:''} · bax`,'#duel/'+d.id);if(won)gConf()}
/* tətbiq açıq olanda hər dəqiqə yoxla (arxa planda — push bildirişi) */
setInterval(()=>{if(document.visibilityState==='visible'&&S.uid&&S.onboarded)duelCheck()},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.uid&&S.onboarded)setTimeout(()=>duelCheck(),800)});
function duelSilent(){if(!DLIVE)return;const r=DLIVE();DLIVE=null;gApi({action:'play',id:r.duel.id,score:r.score,correct:r.correct,ms:Math.round(r.ms||0),detail:r.detail||'',role:r.role||null}).catch(()=>{})}
window.__games={duelSilent,GAU,genGame,gamePool,startGame,soloGame,openDuel,duelCheck,createDuel,duelFinish,startDuelGame,DG,get G(){return G},get DLIVE(){return DLIVE},set DLIVE(v){DLIVE=v}};
