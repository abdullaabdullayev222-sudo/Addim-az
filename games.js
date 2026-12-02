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

/* ---------- suallar: eyni seed + səviyyə = eyni suallar (duel üçün vacibdir) ---------- */
const GPOOL={};
function gamePool(lv){if(GPOOL[lv])return GPOOL[lv];
  const L=(window.COURSE||[]).find(l=>l.id===lv)||COURSE[0],words=[],sents=[],lis=[],sw=new Set(),ss=new Set();
  L.units.forEach(u=>u.lessons.forEach(x=>{if(x.review||!x.items)return;let P;try{P=circlePool(x)}catch(e){return}
    P.vocab.forEach(w=>{const en=String(w.en).trim(),k=en.toLowerCase();if(w.az&&/^[A-Za-z][A-Za-z' -]{1,18}$/.test(en)&&!sw.has(k)){sw.add(k);words.push({en,az:w.az})}});
    P.sents.forEach(s=>{const n=s.en.split(/\s+/).length;if(ss.has(s.en))return;ss.add(s.en);if(n>=3&&n<=9)lis.push(s.en);if(s.az&&n>=3&&n<=7)sents.push(s)})}));
  return GPOOL[lv]={words,sents,lis}}
function genGame(seed,lv){const P=gamePool(lv),r=mulberry(seed>>>0),used=new Set();
  const pick=(arr,f)=>{if(!arr.length)return null;for(let t=0;t<80;t++){const x=arr[Math.floor(r()*arr.length)],k=x.en||x;if(!used.has(k)&&(!f||f(x))){used.add(k);return x}}return null};
  const dist=(arr,cur,k,g)=>{const out=[],seen=new Set([g(cur)]);for(let t=0;t<300&&out.length<k;t++){const v=g(arr[Math.floor(r()*arr.length)]);if(v&&!seen.has(v)){seen.add(v);out.push(v)}}return out};
  const B={
    vAz:()=>{const w=pick(P.words);return w&&{k:'mc',q:`«${w.az}»`,sub:'ingiliscə necədir?',a:w.en,o:shuffle([w.en,...dist(P.words,w,3,o=>o.en)],r),say:w.en}},
    vEn:()=>{const w=pick(P.words);return w&&{k:'mc',q:`«${w.en}»`,sub:'nə deməkdir?',a:w.az,o:shuffle([w.az,...dist(P.words,w,3,o=>o.az)],r),say:w.en}},
    listen:()=>{const s=pick(P.lis);return s&&{k:'listen',a:s,o:shuffle([s,...dist(P.lis,s,2,o=>o)],r)}},
    tf:()=>{const w=pick(P.words);if(!w)return null;const t=r()<.5,f=dist(P.words,w,1,o=>o.az)[0];return {k:'tf',en:w.en,az:t||!f?w.az:f,a:t||!f}},
    spell:()=>{const w=pick(P.words,x=>/^[a-z]{3,8}$/i.test(x.en));if(!w)return null;const a=w.en.toLowerCase();let t=a.split('');for(let i=0;i<6&&t.join('')===a;i++)t=shuffle(t,r);return {k:'spell',az:w.az,a,tiles:t}},
    order:()=>{const s=pick(P.sents);if(!s)return null;const toks=s.en.split(/\s+/);let t=toks;for(let i=0;i<6&&t.join(' ')===s.en;i++)t=shuffle(toks,r);return {k:'order',az:s.az,a:s.en,tiles:t}}};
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
      if(got.length===q.tiles.length){const norm=s=>s.toLowerCase().replace(/[.,!?]/g,'').trim(),ok=norm(got.map(i=>q.tiles[i]).join(' '))===norm(q.a);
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
  // duel
  $('gQ').innerHTML='<p class="note" style="text-align:center;margin:30px 0">Nəticə göndərilir…</p>';
  let d=null;try{d=await gApi({action:'play',id:G.duel.id,score:G.score,correct:G.correct,ms:G.ms})}catch(e){}
  if(!d||d.error){$('gQ').innerHTML=`<div class="card"><p>Nəticəni göndərmək alınmadı (${esc((d&&d.error)||'şəbəkə')}). İnternetini yoxla və yenidən cəhd et.</p><button class="btn" id="gRetry">Yenidən göndər</button></div>`;$('gRetry').onclick=()=>{G.done=false;gEnd()};return}
  if(G.duel.role==='a'){g.open=[...new Set([d.id].concat(g.open))].slice(0,20);save();return gResultDuelA(d)}
  gResultDuel(d)}
const gApi=async b=>{const r=await fetch('/api/duel',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:S.uid,name:S.me&&S.me.name,look:S.look,...b})});return r.json()};
function gConf(){const c=['#ffc83d','#ff9f1c','#2f7de1','#7b56d6','#16956a','#ef5d5d'];for(let i=0;i<50;i++){const d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=c[i%c.length];d.style.setProperty('--x',(Math.random()*160-80)+'px');d.style.setProperty('--r',(Math.random()*720)+'deg');d.style.setProperty('--d',(1.6+Math.random()*1.4)+'s');document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}}
function gResultSolo(rec,xp){const [tt,tx]=G_TITLE(G.correct),g=GM();
  $('gQ').innerHTML=`<div class="gres"><div class="gbig">${G.score}</div><div class="note">xal · ${G.correct}/${G.qs.length} düzgün</div>${rec?'<div class="grec">🏆 Yeni rekord!</div>':`<div class="note">Rekordun: <b>${g.best}</b></div>`}
    <h2>${tt}</h2><p>${tx}</p>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:`<p class="lim">Bugünkü oyun XP-si ${G_XP_GAMES} oyunla məhdudlaşır — amma rekord qırmaq olar!</p>`}
    <button class="btn" id="gAgain">🔁 Yenə oyna</button><button class="btn duelb" id="gDuel">⚔️ Dostunu duelə çağır${isPrem()?'':' <span class="pchip">👑 Premium</span>'}</button><a class="btn ghost" href="#games">Oyunlar</a></div>`;
  gSay(G.correct>=8?'Möhtəşəm oyun idi! 🎉':G.correct>=5?'Pis deyil! Yenə oynayaq? 😄':'Növbəti dəfə mütləq! 💪',G.correct>=8?'love':G.correct>=5?'laugh':'worried');
  if(rec||G.correct>=8){gConf();if(rec&&G.correct>=8)fireworks(2500)}
  if(xp)setTimeout(()=>addXP(xp,null,$('gXp')),400);
  $('gAgain').onclick=soloGame;$('gDuel').onclick=createDuel}

/* ---------- duellər ---------- */
const duelUrl=id=>location.origin+'/#duel/'+id;
function duelShare(id,score){const u=duelUrl(id),nm=S.me&&S.me.name?S.me.name:'Dostun',T=`${nm} səni ingilis dili duelinə çağırır ⚔️ ${score?`Xalı: ${score}. Keçə bilərsən? `:''}Eyni 10 sual — gəl görək kim qalib olacaq!`;
  track('duel','share');if(navigator.share)navigator.share({title:'Addım duel',text:T,url:u}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(T+' '+u).then(()=>toast('Link kopyalandı')).catch(()=>{});}}
const duelLinks=(id,score)=>{const u=duelUrl(id),nm=S.me&&S.me.name?S.me.name:'Dostun',T=encodeURIComponent(`${nm} səni ingilis dili duelinə çağırır ⚔️ Keçə bilərsən? ${u}`);
  return `<div class="dlink"><input readonly value="${esc(u)}" id="dLnk" aria-label="Duel linki"><button class="w" id="dCp">Kopyala</button></div>
  <button class="btn" id="dSh">📤 Linki göndər</button><a class="btn wa" href="https://wa.me/?text=${T}" target="_blank" rel="noopener">WhatsApp</a>`};
function bindLinks(id,score){$('dSh').onclick=()=>duelShare(id,score);$('dCp').onclick=()=>{const i=$('dLnk');i.select();navigator.clipboard&&navigator.clipboard.writeText(i.value).then(()=>toast('Link kopyalandı')).catch(()=>{})}}
function needName(then){if(S.me&&S.me.name)return then();
  sheet('Adın nədir?','<p>Rəqibin səni bu adla görəcək.</p><input type="text" id="gNm" maxlength="20" placeholder="Məs: Leyla" style="width:100%">','<button class="btn" id="gNmOk">Davam et</button>');
  setTimeout(()=>$('gNm')&&$('gNm').focus(),50);
  $('gNmOk').onclick=()=>{const v=$('gNm').value.trim().replace(/\s+/g,' ');if(v.length<2){toast('Ən azı 2 hərf yaz.');return}
    S.me={id:S.uid,name:v,color:Math.floor(Math.random()*(__A.COLORS?__A.COLORS.length:6))};save();drawHeader();closeSheet();then()}}
function duelPremSheet(why){track('duel','locked');sheet('Duel — Premium',`<p>${why||'Dostunu duelə çağırmaq'} <b>Premium</b> istifadəçilər üçündür. Sənə gələn duel çağırışlarını isə hər zaman pulsuz qəbul edə bilərsən.</p><p class="lim">Premium-da: limitsiz şimşəkcik, +50% XP, duellər və tezliklə yeni Premium oyunlar.</p>`,'<a class="btn sun" href="#premium" id="gPr">👑 Premium-a bax</a><button class="btn ghost" id="shClose">Sonra</button>');
  $('gPr').onclick=closeSheet;$('shClose').onclick=closeSheet}
function createDuel(){if(!isPrem())return duelPremSheet();
  needName(async()=>{let r=null;try{r=await gApi({action:'create',lv:S.lvl||'a1'})}catch(e){}
    if(!r||r.error){if(r&&r.error==='premium')return duelPremSheet();toast(r&&r.error==='limit'?'Bu gün çox duel yaratdın — sabah davam et.':'Duel yaradılmadı — interneti yoxla.');return}
    track('duel','create');startGame({mode:'duel',duel:{id:r.id,role:'a'},seed:r.seed,lv:r.lv})})}
function gResultDuelA(d){$('gQ').innerHTML=`<div class="gres"><div class="gbig">${G.score}</div><div class="note">xal · ${G.correct}/${G.qs.length} düzgün</div>
  <h2>Növbən bitdi! ⚔️</h2><p>İndi linki dostuna göndər. O, eyni 10 suala istədiyi vaxt cavab verəcək (48 saat ərzində). Xalın ona gizli qalacaq 🤫</p>
  ${duelLinks(d.id,G.score)}<a class="btn ghost" href="#games">Oyunlar</a></div>`;bindLinks(d.id,G.score);gSay('Göndər, qoy titrəsin! 😏','laugh')}
function vsHTML(d){const A=d.a,B=d.b||{name:'?',look:{}},w=d.winner;
  const side=(p,k)=>`<div class="vsp ${w===k?'win':''}">${w===k?'<span class="vscr">👑</span>':''}${avatar(p.name||'?',0,p.look)}<b>${esc(p.name||'?')}</b><span class="vss">${p.score!=null?p.score:'🤫'}</span><small>${p.correct!=null?p.correct+'/10':p.done?'gizli':'gözlənilir'}</small></div>`;
  return `<div class="vs">${side(A,'a')}<div class="vsx">VS</div>${side(B,'b')}</div>`}
function duelXP(d){const g=GM(),t=today(),me=d.you;if(!me||d.status!=='done'||g.seen[d.id])return 0;g.seen[d.id]=1;g.duels[t]=(g.duels[t]||0)+1;save();
  if(g.duels[t]>G_XP_DUELS)return 0;return d.winner==='tie'?DUEL_XP.tie:d.winner===me?DUEL_XP.win:DUEL_XP.loss}
function gResultDuel(d){const me=d.you,won=d.winner===me,tie=d.winner==='tie',xp=duelXP(d),newbie=!S.onboarded;
  const title=tie?'Heç-heçə! 🤝':won?'Qalib gəldin! 🏆':'Bu dəfə uduzdun 😅',
    line=tie?'Eyni xal! Bu, ancaq revanşla həll olunar.':won?pickL(['Rəqibin indi lüğət axtarır 😂','Ağıllı və sürətli — qalib sənsən!','Zirvə səninlədir 👑']):pickL(['Amma az qalmışdı! Revanş?','Heç nə, növbəti dəfə sən qazanacaqsan 💪','Rəqibin yaxşı hazırlaşıb, sən daha yaxşı hazırlaş 😉']);
  $('gQ').innerHTML=`<div class="gres">${vsHTML(d)}<h2>${title}</h2><p>${line}</p>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:''}
    <button class="btn duelb" id="gRev">⚔️ Revanş${isPrem()?'':' <span class="pchip">👑 Premium</span>'}</button>
    ${newbie?'<a class="btn sun" href="#welcome" id="gJoin">🚀 Addım-da ingilis dilini öyrənməyə başla</a>':''}<a class="btn ghost" href="#games">Oyunlar</a></div>`;
  gSay(won?'Qalib! Rəqs edirəm 💃':tie?'Heç-heçə? Bu nə gərginlikdir! 😳':'Ağlamıram, gözümə toz düşüb 🥲',won?'love':tie?'worried':'sad');
  if(won){gConf();fireworks(2500)}else if(!tie)play('sad');
  if(xp)setTimeout(()=>addXP(xp,null,$('gXp')),400);
  $('gRev').onclick=()=>isPrem()?createDuel():duelPremSheet('Revanş üçün dueli çağırmaq')}

/* duel linki açılanda (#duel/ID) */
async function openDuel(id){id=String(id||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);GACT=true;G=null;
  $('gBox').innerHTML='<a class="back" href="#games">‹ Oyunlar</a><div id="gQ"><p class="note" style="text-align:center;margin:40px 0">Duel yüklənir…</p></div>';
  let d=null;try{d=await (await fetch('/api/duel?id='+id+'&uid='+encodeURIComponent(S.uid))).json()}catch(e){}
  const q=$('gQ');if(!q)return;
  if(!d||d.error){q.innerHTML=`<div class="card gres"><h2>Duel tapılmadı 🤔</h2><p>Link səhv ola bilər. Yenisini istə və ya özün oyna.</p><button class="btn" id="gSolo">⚡ Şimşək Qarışığı oyna</button></div>`;$('gSolo').onclick=soloGame;return}
  track('duel','open');
  if(d.status==='done'){const xp=duelXP(d);q.innerHTML=`<div class="gres">${vsHTML(d)}<h2>${d.you?(d.winner==='tie'?'Heç-heçə 🤝':d.winner===d.you?'Qalib sənsən! 🏆':'Bu dəfə uduzdun 😅'):'Duel bitib'}</h2>${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:''}<button class="btn duelb" id="gRev">⚔️ Yeni duel${isPrem()?'':' <span class="pchip">👑 Premium</span>'}</button><a class="btn ghost" href="#games">Oyunlar</a></div>`;
    if(xp){if(d.winner===d.you){gConf()}setTimeout(()=>addXP(xp,null,$('gXp')),400)}$('gRev').onclick=()=>isPrem()?createDuel():duelPremSheet();return}
  if(d.you==='a'){q.innerHTML=`<div class="gres">${vsHTML(d)}<h2>${d.status==='expired'?'Rəqib gəlmədi ⌛':'Rəqibini gözləyirsən ⏳'}</h2><p>${d.status==='expired'?'48 saat ərzində heç kim oynamadı. Yeni duel yarat.':'Linki hələ göndərməmisənsə, indi göndər.'}</p>${d.status==='expired'?'':duelLinks(d.id)}<a class="btn ghost" href="#games">Oyunlar</a></div>`;if(d.status!=='expired')bindLinks(d.id);return}
  if(d.status==='expired'||!d.canPlay){q.innerHTML=`<div class="card gres"><h2>${d.status==='expired'?'Duelin vaxtı bitib ⌛':'Bu duel artıq başqası tərəfindən qəbul edilib'}</h2><p>Narahat olma — özün oyna və rekord qır!</p><button class="btn" id="gSolo">⚡ Şimşək Qarışığı oyna</button></div>`;$('gSolo').onclick=soloGame;return}
  const left=Math.max(1,Math.round((d.expires-Date.now())/3600e3));
  q.innerHTML=`<div class="gres ginv">${avatar(d.a.name,0,d.a.look)}<h2><b>${esc(d.a.name)}</b> səni duelə çağırdı! ⚔️</h2>
    <div class="ginfo"><span>📚 Səviyyə: <b>${esc(d.lv.toUpperCase())}</b></span><span>❓ 10 sual</span><span>🤫 Rəqibin xalı: gizli</span><span>⏳ ${left} saat qalıb</span></div>
    <p class="note">Eyni 10 sual: tərcümə, dinləmə, hərflərdən söz, cümlə qurma. Sürətli cavab daha çox xal gətirir, ardıcıl düzgün cavablar kombo verir 🔥</p>
    <button class="btn sun" id="gAcc">Qəbul et və başla</button><a class="btn ghost" href="#games">Sonra</a></div>`;
  $('gAcc').onclick=()=>needName(async()=>{const b=$('gAcc');if(b)b.disabled=true;let r=null;try{r=await gApi({action:'start',id:d.id})}catch(e){}
    if(!r||r.error){toast(r&&r.error==='taken'?'Bu duel artıq qəbul edilib.':r&&r.error==='expired'?'Duelin vaxtı bitib.':'Başlamaq alınmadı — interneti yoxla.');if(b)b.disabled=false;return}
    track('duel','accept');startGame({mode:'duel',duel:{id:d.id,role:'b'},seed:r.seed,lv:r.lv})})}

/* ---------- oyunlar səhifəsi ---------- */
function soloGame(){startGame({mode:'solo',seed:Math.floor(Math.random()*2**31),lv:S.lvl||'a1'})}
async function renderGames(){const g=GM(),P=isPrem(),b=$('gsBox');
  b.innerHTML=`<h2>Oyunlar 🎮</h2><p class="note" style="margin-top:-6px">Oyna, gül, öyrən. Oyunlar şimşəkcik xərcləmir.</p>
  <div class="gcard g1"><div class="gico">⚡</div><div><b>Şimşək Qarışığı</b><span>10 qarışıq sual: tərcümə, dinləmə, hərflərdən söz, cümlə qurma, doğru/səhv. Şimşək şərh edir!</span><small>Rekordun: <b>${g.best||0}</b> · hər düzgün cavab +1 XP</small></div><button class="btn" id="gsPlay">Oyna</button></div>
  <div class="gcard g2"><div class="gico">⚔️</div><div><b>Duel ${P?'':'<span class="pchip">👑 Premium</span>'}</b><span>Dostunu çağır: eyni 10 sual, hər kəs öz vaxtında oynayır. Qalib +${DUEL_XP.win} XP, iştirak +${DUEL_XP.loss} XP.</span><small>Sənə gələn çağırışları hamı pulsuz qəbul edə bilər.</small></div><button class="btn duelb" id="gsDuel">${P?'Duelə çağır':'Aç'}</button></div>
  <h3 class="pgh">👑 Premium oyunlar</h3>
  <div class="gcard g3"><div class="gico">🦉</div><div><b>Söz Ovu ${P?'':'<span class="pchip">👑 Premium</span>'}</b><span>Bayquş Ovçu ilə hərf şəbəkəsində gizlənmiş 6 sözü tap. Tərcüməsi ipucudur — 2 dəqiqə vaxtın var!</span><small>Rekordun: <b>${g.best_w||0}</b></small></div><button class="btn ${P?'':'ghost'}" id="gsWord">${P?'Oyna':'🔒 Aç'}</button></div>
  <div class="gcard g4"><div class="gico">🕵️</div><div><b>Səs Detektivi ${P?'':'<span class="pchip">👑 Premium</span>'}</b><span>Detektiv Mırmır ilə cümləni dinlə və ekranda «yalan deyən» sözü tap. 8 sübut, hər biri 20 saniyə.</span><small>Rekordun: <b>${g.best_d||0}</b></small></div><button class="btn ${P?'':'ghost'}" id="gsDet">${P?'Oyna':'🔒 Aç'}</button></div>
  <h3 style="margin:22px 0 8px">Duellərim</h3><div id="gsList"><p class="note">Yüklənir…</p></div>`;
  $('gsPlay').onclick=soloGame;$('gsDuel').onclick=createDuel;$('gsWord').onclick=()=>wordHunt();$('gsDet').onclick=()=>detective();
  let r=null;try{r=await (await fetch('/api/duel?mine=1&uid='+encodeURIComponent(S.uid))).json()}catch(e){}
  const L=$('gsList');if(!L)return;const items=(r&&r.items)||[];
  if(!items.length){L.innerHTML=`<p class="note">Hələ duel yoxdur.${P?' Birinci dueli sən başlat! ⚔️':''}</p>`;return}
  L.innerHTML=items.map(d=>{const op=d.you==='a'?d.b:d.a,st=d.status==='done'?(d.winner==='tie'?'🤝 Heç-heçə':d.winner===d.you?'🏆 Qazandın':'😅 Uduzdun'):d.status==='expired'?'⌛ Vaxtı bitdi':'⏳ Rəqib gözlənilir';
    const sc=d.status==='done'?`${d.you==='a'?d.a.score:d.b.score} – ${d.you==='a'?d.b.score:d.a.score}`:'';
    return `<a class="grow" href="#duel/${esc(d.id)}">${avatar(op&&op.name||'?',0,op&&op.look)}<span><b>${esc(op&&op.name||'Rəqib hələ yoxdur')}</b><small>${st}${sc?' · '+sc:''}</small></span><span class="go">›</span></a>`}).join('');
  duelCheck(items)}
/* çağıranın duelləri bitəndə: XP və bildiriş (bir dəfə) */
async function duelCheck(items){const g=GM();if(!items){if(!g.open.length)return;try{items=(await (await fetch('/api/duel?mine=1&uid='+encodeURIComponent(S.uid))).json()).items||[]}catch(e){return}}
  const fresh=items.filter(d=>d.you==='a'&&d.status==='done'&&!g.seen[d.id]);g.open=items.filter(d=>d.you==='a'&&(d.status==='open'||d.status==='playing')).map(d=>d.id);save();
  if(!fresh.length)return;const d=fresh[0],xp=duelXP(d);fresh.slice(1).forEach(x=>{const v=duelXP(x);if(v)addXP(v)});
  if(location.hash==='#game'&&G&&!G.done)return;
  sheet('Duel nəticəsi ⚔️',`${vsHTML(d)}<p style="text-align:center"><b>${d.winner==='tie'?'Heç-heçə! 🤝':d.winner==='a'?'Qalib gəldin! 🏆':(esc(d.b.name)+' qalib gəldi 😅')}</b>${xp?` · +${xp} XP`:''}</p>`,`<button class="btn duelb" id="gRev2">⚔️ Revanş</button><button class="btn ghost" id="shClose">Bağla</button>`);
  if(xp)addXP(xp);if(d.winner==='a')gConf();$('gRev2').onclick=()=>{closeSheet();createDuel()};$('shClose').onclick=closeSheet}
window.__games={GAU,genGame,gamePool,startGame,soloGame,openDuel,duelCheck,get G(){return G}};
