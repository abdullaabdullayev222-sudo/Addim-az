/* Addım — Premium oyunlar: «Söz Ovu» (bayquş ovçu ilə söz axtarışı) və «Səs Detektivi» (pişik detektivlə səhv sözü tap).
   games.js və social.js-dən sonra yüklənir; onların köməkçilərindən istifadə edir. */

/* ---------- personajlar (SVG + CSS animasiya) ---------- */
const OWL=`<svg class="chr owl" viewBox="0 0 120 130" aria-hidden="true"><defs><radialGradient id="owB" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#b9875a"/><stop offset="1" stop-color="#7a4f2c"/></radialGradient></defs>
  <g class="ow-body"><path class="ow-wl" d="M22 70c-12 6-14 26-4 36 6-10 10-20 10-30z" fill="#6a4324"/><path class="ow-wr" d="M98 70c12 6 14 26 4 36-6-10-10-20-10-30z" fill="#6a4324"/>
  <ellipse cx="60" cy="78" rx="38" ry="42" fill="url(#owB)"/><ellipse cx="60" cy="90" rx="24" ry="28" fill="#f2dcb8"/>
  <path d="M48 84q4 3 8 0M60 92q4 3 8 0M48 100q4 3 8 0M64 104q4 3 8 0" stroke="#d1b48a" stroke-width="2" fill="none"/>
  <path d="M26 44l8-18 10 16zM94 44l-8-18-10 16z" fill="#7a4f2c"/>
  <g class="ow-eyes"><circle cx="45" cy="58" r="15" fill="#fff" stroke="#5a3a1e" stroke-width="3"/><circle cx="75" cy="58" r="15" fill="#fff" stroke="#5a3a1e" stroke-width="3"/>
  <g class="ow-pup"><circle cx="47" cy="59" r="7" fill="#2b1d10"/><circle cx="77" cy="59" r="7" fill="#2b1d10"/><circle cx="49" cy="56" r="2.4" fill="#fff"/><circle cx="79" cy="56" r="2.4" fill="#fff"/></g>
  <path class="ow-lid" d="M30 58a15 15 0 0 1 30 0zM60 58a15 15 0 0 1 30 0z" fill="#8f6038"/></g>
  <path d="M55 70l5 9 5-9z" fill="#ff9f1c" stroke="#c46a00" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M46 118l-4 6M52 119l0 7M68 119l0 7M74 118l4 6" stroke="#ff9f1c" stroke-width="3.5" stroke-linecap="round"/></g>
  <g class="ow-hat"><ellipse cx="60" cy="36" rx="34" ry="7" fill="#c9a25b"/><path d="M38 36q2-20 22-20t22 20z" fill="#d9b46a"/><path d="M39 31h42" stroke="#7a5a1e" stroke-width="4"/></g>
  <g class="ow-bino"><rect x="34" y="60" width="16" height="12" rx="4" fill="#333"/><rect x="70" y="60" width="16" height="12" rx="4" fill="#333"/><rect x="48" y="62" width="24" height="6" fill="#444"/><circle cx="42" cy="66" r="4" fill="#7dd3fc"/><circle cx="78" cy="66" r="4" fill="#7dd3fc"/></g></svg>`;
const CAT=`<svg class="chr cat" viewBox="0 0 130 130" aria-hidden="true"><g class="ct-body">
  <path class="ct-tail" d="M96 112c22 0 26-24 12-30" stroke="#e9963d" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M34 128c0-30 12-46 30-46s30 16 30 46z" fill="#6b4a2e"/><path d="M52 84l12 16 12-16" fill="#f3e5cf"/><path d="M58 92l6 8 6-8" fill="#c0392b"/>
  <path d="M30 34l6-24 18 16zM98 34l-6-24-18 16z" fill="#e9963d"/><path d="M34 30l4-14 10 10zM94 30l-4-14-10 10z" fill="#ffc2a8"/>
  <circle cx="64" cy="54" r="34" fill="#f0a24d"/><path d="M48 26q16-8 32 0M44 36q20-8 40 0" stroke="#d8822b" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="64" cy="66" rx="18" ry="13" fill="#fff4e4"/>
  <g class="ct-eyes"><ellipse cx="51" cy="52" rx="7" ry="8.5" fill="#fff"/><ellipse cx="77" cy="52" rx="7" ry="8.5" fill="#fff"/>
  <g class="ct-pup"><ellipse cx="52" cy="53" rx="3.6" ry="5.4" fill="#1f6f3a"/><ellipse cx="78" cy="53" rx="3.6" ry="5.4" fill="#1f6f3a"/><circle cx="53" cy="51" r="1.4" fill="#fff"/><circle cx="79" cy="51" r="1.4" fill="#fff"/></g>
  <path class="ct-lid" d="M43 47q8-6 16 0M69 47q8-6 16 0" stroke="#c46a1f" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <path d="M61 62h6l-3 4z" fill="#e05a7a"/><path class="ct-mouth" d="M58 69q6 5 12 0" stroke="#7a3b10" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M40 63h-16M40 68l-15 4M88 63h16M88 68l15 4" stroke="#7a3b10" stroke-width="1.6" stroke-linecap="round"/>
  <g class="ct-hat"><path d="M30 30q34-26 68 0l-6 6H36z" fill="#8a6a43"/><path d="M36 22h56M34 28h60M50 12v20M64 9v24M78 12v20" stroke="#6b5232" stroke-width="2" opacity=".7"/><path d="M28 32q36 6 72 0" stroke="#5a4428" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M96 30l14 4-14 2z" fill="#8a6a43"/></g></g>
  <g class="ct-mag"><path d="M104 104l14 18" stroke="#5a3a1e" stroke-width="7" stroke-linecap="round"/><circle cx="96" cy="92" r="15" fill="#d6f1ff" fill-opacity=".55" stroke="#c9a25b" stroke-width="5"/><path d="M88 86q4-6 10-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></svg>`;

function chrSay(t,mood){const s=$('cSay'),c=document.querySelector('#gBox .chr');if(s){s.textContent=t;s.classList.remove('on');void s.offsetWidth;s.classList.add('on')}
  if(c){c.classList.remove('happy','sad','think','jump');void c.getBoundingClientRect();c.classList.add(mood||'happy','jump')}}
const OWL_SAY={start:['Durbinim hazırdır! Sözləri birlikdə ovlayaq 🔭','Hərflərin arasında sözlər gizlənib… tapaq! 🦉'],
  ok:['Tutdun! Bu söz qaça bilmədi 🎯','Bayquş gözləri! 👀','Əla ov! 🏹','Uhu-uhu! Möhtəşəm! 🦉'],no:['Yox, bu söz deyil 🤔','Bir də bax — gizlənib 🔍'],
  last:['Son söz qaldı! 🔥','Bir az da! Az qalıb 💪']};
const CAT_SAY={start:['Detektiv Mırmır işə başlayır! Diqqətlə dinlə 🔍','Bir söz yalan deyir… tapaq onu! 🕵️'],
  ok:['Cinayətkar söz yaxalandı! 🚔','Elementar, əzizim! 🎩','Qulaqların detektiv qulağıdır 👂','Mırr! Düz tapdın 🐾'],
  no:['Hmm… bu söz günahsızdır 😼','İz yanlış çıxdı. Əsl şübhəli bu idi 👇'],late:['Şübhəli qaçdı! Vaxt bitdi ⏰']};

/* ---------- ümumi: Premium yoxlaması, nəticə ---------- */
function premGame(name,fn){if(!isPrem()){track('pgame','locked');return sheet(name+' — Premium',`<p><b>${name}</b> Premium oyunudur. Premium ilə bütün oyunlar, duellər və limitsiz şimşəkcik açılır.</p>`,'<a class="btn sun" href="#premium" id="gPr">👑 Premium-a bax</a><button class="btn ghost" id="shClose">Sonra</button>'),$('gPr').onclick=closeSheet,$('shClose').onclick=closeSheet}fn()}
function pgEnd(kind,score,correct,total,extra,host){const g=GM(),t=today(),k='best_'+kind,rec=score>(g[k]||0)&&score>0;if(rec)g[k]=score;g.games[t]=(g.games[t]||0)+1;save();
  const xp=g.games[t]<=G_XP_GAMES?Math.min(10,correct):0,c=document.querySelector('#gBox .chr');
  (host||$('gQ')).innerHTML=`<div class="gres"><div class="gbig">${score}</div><div class="note">xal · ${correct}/${total} ${extra||''}</div>${rec?'<div class="grec">🏆 Yeni rekord!</div>':`<div class="note">Rekordun: <b>${g[k]||0}</b></div>`}
    ${xp?`<p class="gxp" id="gXp">+${xp} XP</p>`:`<p class="lim">Bugünkü oyun XP-si ${G_XP_GAMES} oyunla məhdudlaşır.</p>`}
    <button class="btn" id="pgAgain">🔁 Yenə oyna</button><button class="btn duelb" id="pgDuel">⚔️ Dostunu duelə çağır</button><a class="btn ghost" href="#games">Oyunlar</a></div>`;
  if(correct>=total*.8){confettiOnly();if(rec)fireworks(2500)}if(xp)setTimeout(()=>addXP(xp,null,$('gXp')),400);
  $('pgAgain').onclick=()=>kind==='w'?wordHunt():kind==='t'?__talk.start():kind==='x'?__tree.start():detective();$('pgDuel').onclick=()=>__games.createDuel(kind==='w'?'word':kind==='t'?'talk':'det');return c}

/* ================= SÖZ OVU ================= */
let WH=null;
function whBuild(lv,rnd){rnd=rnd||Math.random;const P=gamePool(lv),N=8,cand=shuffle(P.words.filter(w=>/^[a-z]{3,7}$/i.test(w.en)),rnd);
  const dirs=lv==='a1'||lv==='a2'?[[0,1],[1,0],[1,1]]:[[0,1],[1,0],[1,1],[0,-1],[-1,1]];
  const G=Array.from({length:N},()=>Array(N).fill('')),words=[],seen=new Set();
  for(const w of cand){if(words.length>=6)break;const W=w.en.toLowerCase();if(seen.has(W)||words.some(x=>x.w.includes(W)||W.includes(x.w)))continue;
    for(let t=0;t<60;t++){const [dr,dc]=dirs[Math.floor(rnd()*dirs.length)],r=Math.floor(rnd()*N),c=Math.floor(rnd()*N),er=r+dr*(W.length-1),ec=c+dc*(W.length-1);
      if(er<0||er>=N||ec<0||ec>=N)continue;let ok=true;for(let i=0;i<W.length;i++){const x=G[r+dr*i][c+dc*i];if(x&&x!==W[i]){ok=false;break}}if(!ok)continue;
      const cells=[];for(let i=0;i<W.length;i++){G[r+dr*i][c+dc*i]=W[i];cells.push((r+dr*i)*N+c+dc*i)}words.push({w:W,az:w.az,cells,found:false});seen.add(W);break}}
  const L='eeeeaaaiiooonnrrsstttlldhcmupgbfwyk';for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!G[r][c])G[r][c]=L[Math.floor(rnd()*L.length)];
  return {N,grid:G.flat(),words}}
function wordHunt(o){o=o||{};{const lv=o.lv||S.lvl||'a1',B=whBuild(lv,o.seed!=null?mulberry(o.seed>>>0):null);if(B.words.length<4)return toast('Söz tapılmadı');
  WH={...B,lv,score:0,found:0,combo:0,t0:performance.now(),lim:120e3,done:false,sel:null,duel:o.duel||null};if(WH.duel)__games.DLIVE=()=>({duel:WH.duel,score:WH.score,correct:WH.found,ms:performance.now()-WH.t0});G=null;GACT=true;track('pgame','wordhunt');gPrefetch(B.words.map(w=>w.w));location.hash='game';
  $('gBox').innerHTML=`<div class="gtop"><button class="xbtn" id="whQ" aria-label="Oyundan çıx">×</button><div class="prog"><i id="gBar" style="width:0"></i></div><b class="gsc" id="gSc">0</b></div>
    <div class="gcom chrrow">${OWL}<span class="gsay" id="cSay"></span></div><div class="gtime"><i id="gTime"></i></div>
    <div id="gQ"><div class="whints" id="whH"></div><div class="wgrid" id="whG" lang="en" style="--n:${B.N}">${B.grid.map((l,i)=>`<button class="wc" data-i="${i}">${l}</button>`).join('')}</div>
    <p class="note" style="text-align:center">Barmağını sözün üzərində sürüşdür — və ya ilk və son hərfə toxun. Sözlər → ↓ ↘${lv==='a1'||lv==='a2'?'':' ← ↗'} istiqamətdədir.</p></div>`;
  $('whQ').onclick=()=>{if(WH.duel&&!WH.done){whFinish(false);return}WH.done=true;clearTimeout(WH.tm);location.hash='games'};whHints();chrSay(pickL(OWL_SAY.start),'happy');
  const tb=$('gTime');tb.style.transition='none';tb.style.width='100%';void tb.offsetWidth;tb.style.transition=`width ${WH.lim}ms linear`;tb.style.width='0%';
  WH.lowT=setTimeout(()=>tb.classList.add('low'),WH.lim*.75);WH.tm=setTimeout(()=>whFinish(false),WH.lim);whInput()}}
function whHints(end){$('whH').innerHTML=WH.words.map((w,i)=>w.found?`<span class="wh f c${i%6}" lang="en">✓ <b>${w.w}</b> · ${esc(w.az)}</span>`:end?`<span class="wh mi c${i%6}" data-w="${w.w}">✗ <b lang="en">${w.w}</b> · ${esc(w.az)}</span>`:`<span class="wh">${esc(w.az)} <i>(${w.w.length})</i></span>`).join('')}
function whLine(a,b){const N=WH.N,ar=Math.floor(a/N),ac=a%N,br=Math.floor(b/N),bc=b%N,dr=Math.sign(br-ar),dc=Math.sign(bc-ac),n=Math.max(Math.abs(br-ar),Math.abs(bc-ac));
  if(!(ar===br||ac===bc||Math.abs(br-ar)===Math.abs(bc-ac)))return null;const out=[];for(let i=0;i<=n;i++)out.push((ar+dr*i)*N+ac+dc*i);return out}
function whInput(){const grid=$('whG'),cells=[...grid.children];let start=null,cur=null,drag=false,moved=false;
  const paint=l=>cells.forEach((c,i)=>c.classList.toggle('sel',!!l&&l.includes(i)));
  const at=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList.contains('wc')?+el.dataset.i:null};
  grid.onpointerdown=e=>{if(WH.done)return;const i=at(e);if(i==null)return;e.preventDefault();
    if(WH.sel!=null&&WH.sel!==i){const l=whLine(WH.sel,i);WH.sel=null;paint(l);whCheck(l);return}
    start=cur=i;drag=true;moved=false;paint([i]);try{grid.setPointerCapture(e.pointerId)}catch(x){}};
  grid.onpointermove=e=>{if(!drag)return;const i=at(e);if(i==null||i===cur)return;cur=i;moved=true;paint(whLine(start,i)||[start])};
  grid.onpointerup=e=>{if(!drag)return;drag=false;if(!moved||cur===start){WH.sel=start;cells[start].classList.add('sel');return}const l=whLine(start,cur);WH.sel=null;whCheck(l)};
  grid.onpointercancel=()=>{drag=false;paint(null)}}
function whCheck(l){const cells=[...$('whG').children],clear=()=>cells.forEach(c=>c.classList.remove('sel'));if(!l||l.length<2){clear();return}
  const s=l.map(i=>WH.grid[i]).join(''),r=[...s].reverse().join(''),w=WH.words.find(x=>!x.found&&(x.w===s||x.w===r)&&(x.cells.join()===l.join()||x.cells.join()===[...l].reverse().join())||!x.found&&(x.w===s||x.w===r));
  if(!w){clear();WH.combo=0;cells.forEach((c,i)=>l.includes(i)&&c.classList.add('bad'));setTimeout(()=>cells.forEach(c=>c.classList.remove('bad')),400);play('no');chrSay(pickL(OWL_SAY.no),'think');return}
  w.found=true;WH.found++;WH.combo++;const k=WH.words.indexOf(w)%6,left=Math.max(0,1-(performance.now()-WH.t0)/WH.lim),pts=Math.round((100+w.w.length*10)*(WH.combo>=3?1.5:1));WH.score+=pts;
  clear();l.forEach((i,n)=>{const c=cells[i];c.classList.add('f','c'+k);c.style.animationDelay=(n*45)+'ms'});
  $('gSc').textContent=WH.score;$('gBar').style.width=(WH.found/WH.words.length*100)+'%';play('ok');gFloat('+'+pts);whHints();
  if(GAU[w.w]&&GAU[w.w].done||!__A.aiOn())speak([{text:w.w}]);
  const rest=WH.words.length-WH.found;chrSay(rest===1?pickL(OWL_SAY.last):pickL(OWL_SAY.ok),'happy');if(!rest)setTimeout(()=>whFinish(true,left),600)}
function whFinish(all,left){if(WH.done)return;WH.done=true;clearTimeout(WH.tm);clearTimeout(WH.lowT);const grid=$('whG');if(!grid)return;const cells=[...grid.children];grid.classList.add('over');
  const miss=WH.words.filter(w=>!w.found);
  if(!all){$('gTime').style.width='0%';chrSay(miss.length===1?'Vaxt bitdi! Bax, son söz burada gizlənmişdi 👇':`Vaxt bitdi! Tapılmayan ${miss.length} söz şəbəkədə göstərildi 👇`,'think');
    // tapılmayan sözlər bir-bir, hərf-hərf göstərilir və üstündə sözün özü yazılır
    // tapılmayan hər söz öz rəngi ilə hərf-hərf göstərilir; aşağıdakı siyahıda eyni rəngdə yazılır
    miss.forEach((w,k)=>setTimeout(()=>{const c='c'+(WH.words.indexOf(w)%6);w.cells.forEach((i,n)=>setTimeout(()=>{cells[i].classList.remove('c0','c1','c2','c3','c4','c5');cells[i].classList.add('miss',c)},n*70));
      const chip=document.querySelector('#whH .wh[data-w="'+w.w+'"]');if(chip){chip.classList.add('on');chip.scrollIntoView({block:'nearest'})}},k*650))}
  else{const bonus=Math.round((left||0)*300);WH.score+=bonus;$('gSc').textContent=WH.score;chrSay(`Hamısını tapdın! Vaxt bonusu +${bonus} 🎉`,'happy')}
  whHints(true);const note=$('gQ').querySelector('p.note');if(note)note.remove();
  const W=WH;setTimeout(()=>{if(location.hash!=='#game'||!$('gQ'))return;$('gQ').insertAdjacentHTML('beforeend','<div id="whRes"></div>');if(W.duel)__games.duelFinish({game:'word',score:W.score,correct:W.found,total:W.words.length,ms:performance.now()-W.t0,duel:W.duel,host:$('whRes')});else pgEnd('w',W.score,W.found,W.words.length,'söz tapıldı',$('whRes'));
    $('whRes').scrollIntoView({behavior:'smooth',block:'nearest'})},all?1200:miss.length*650+900)}

/* ================= SƏS DETEKTİVİ ================= */
let DT=null;
function dtBuild(lv,rnd){rnd=rnd||Math.random;const P=gamePool(lv),out=[],used=new Set(),vocab=P.words.map(w=>w.en.toLowerCase()).filter(w=>/^[a-z]{3,9}$/.test(w));
  const sents=shuffle(P.lis.filter(s=>{const n=s.split(/\s+/).length;return n>=4&&n<=10}),rnd);
  for(const s of sents){if(out.length>=8)break;if(used.has(s))continue;const toks=s.split(/\s+/),idx=toks.map((t,i)=>[t.replace(/[^A-Za-z']/g,''),i]).filter(([w])=>w.length>=3);if(!idx.length)continue;
    const [orig,i]=idx[Math.floor(rnd()*idx.length)],lo=orig.toLowerCase();
    const pool=vocab.filter(v=>v!==lo&&Math.abs(v.length-lo.length)<=2&&!toks.some(t=>t.toLowerCase().replace(/[^a-z']/g,'')===v)),same=pool.filter(v=>v[0]===lo[0]);
    const rep=(same.length?same:pool)[Math.floor(rnd()*(same.length?same:pool).length)];if(!rep)continue;
    const fake=orig[0]===orig[0].toUpperCase()?rep[0].toUpperCase()+rep.slice(1):rep;used.add(s);
    out.push({s,i,orig,fake,toks:toks.map((t,k)=>k===i?t.replace(orig,fake):t)})}
  return out}
function detective(o){o=o||{};{const lv=o.lv||S.lvl||'a1',R=dtBuild(lv,o.seed!=null?mulberry(o.seed>>>0):null);if(R.length<5)return toast('Cümlə tapılmadı');
  DT={R,i:0,score:0,correct:0,combo:0,done:false,ms:0,duel:o.duel||null};if(DT.duel)__games.DLIVE=()=>({duel:DT.duel,score:DT.score,correct:DT.correct,ms:DT.ms});G=null;GACT=true;track('pgame','detective');gPrefetch(R.map(r=>r.s));location.hash='game';
  $('gBox').innerHTML=`<div class="gtop"><button class="xbtn" id="dtQ" aria-label="Oyundan çıx">×</button><div class="prog"><i id="gBar" style="width:0"></i></div><b class="gsc" id="gSc">0</b></div>
    <div class="gcom chrrow">${CAT}<span class="gsay" id="cSay"></span></div><div class="gtime"><i id="gTime"></i></div><div id="gQ"></div>`;
  $('dtQ').onclick=()=>{if(DT.duel&&!DT.done){clearTimeout(DT.tm);clearTimeout(DT.lowT);stopSpeech&&stopSpeech();dtEnd();return}DT.done=true;clearTimeout(DT.tm);stopSpeech&&stopSpeech();location.hash='games'};chrSay(pickL(CAT_SAY.start),'think');setTimeout(dtShow,900)}}
function dtShow(){if(!DT||DT.done)return;if(DT.i>=DT.R.length)return dtEnd();const r=DT.R[DT.i],lim=20e3;DT.lock=true;DT.replay=2;
  $('gBar').style.width=(DT.i/DT.R.length*100)+'%';
  $('gQ').innerHTML=`<div class="gnum">Sübut ${DT.i+1} / ${DT.R.length}</div><p class="gsub">Dinlə: ekranda <b>bir söz</b> eşitdiyindən fərqlidir. O sözə toxun!</p>
    <div class="dsent" id="dS">${r.toks.map((t,k)=>`<button class="dw" data-k="${k}">${esc(t)}</button>`).join(' ')}</div>
    <button class="w dre" id="dRe">🔁 Yenidən dinlə (2)</button>`;
  const tb=$('gTime');tb.style.transition='none';tb.style.width='100%';tb.classList.remove('low');
  const pl=()=>speak([{text:r.s}]),go=()=>{if(!DT||DT.done||DT.R[DT.i]!==r)return;DT.lock=false;void tb.offsetWidth;tb.style.transition=`width ${lim}ms linear`;tb.style.width='0%';DT.t0=performance.now();
    clearTimeout(DT.lowT);DT.lowT=setTimeout(()=>tb.classList.add('low'),lim*.7);clearTimeout(DT.tm);DT.tm=setTimeout(()=>dtPick(-1),lim)};
  $('dRe').onclick=()=>{if(DT.replay<=0)return;DT.replay--;$('dRe').textContent=`🔁 Yenidən dinlə (${DT.replay})`;if(!DT.replay)$('dRe').disabled=true;pl()};
  $('dS').querySelectorAll('.dw').forEach(b=>b.onclick=()=>{if(!DT.lock)dtPick(+b.dataset.k,b)});
  gReady(r.s,7000).then(()=>{if(!DT||DT.R[DT.i]!==r)return;pl();setTimeout(go,400)})}
function dtPick(k,btn){if(!DT||DT.lock||DT.done)return;DT.lock=true;clearTimeout(DT.tm);clearTimeout(DT.lowT);const r=DT.R[DT.i],ok=k===r.i,left=Math.max(0,1-(performance.now()-DT.t0)/20e3);DT.ms+=Math.min(20e3,performance.now()-DT.t0);
  const tb=$('gTime');tb.style.transition='none';tb.style.width=(left*100)+'%';const words=[...$('dS').children],tw=words[r.i];
  if(ok){DT.correct++;DT.combo++;const pts=Math.round((100+60*left)*(DT.combo>=3?1.5:1));DT.score+=pts;$('gSc').textContent=DT.score;gFloat('+'+pts);play('ok');chrSay(pickL(CAT_SAY.ok),'happy')}
  else{DT.combo=0;play('no');if(btn)btn.classList.add('bad');chrSay(k<0?pickL(CAT_SAY.late):pickL(CAT_SAY.no),'sad')}
  tw.classList.add('caught');tw.innerHTML=`<s>${esc(r.fake)}</s> <b>${esc(r.toks[r.i].replace(r.fake,r.orig))}</b>`;
  const mg=document.createElement('span');mg.className='dmag';tw.appendChild(mg);
  words.forEach(w=>w.disabled=true);$('dRe').disabled=true;setTimeout(()=>{if(!DT||DT.done)return;DT.i++;dtShow()},ok?1500:2400)}
function dtEnd(){DT.done=true;$('gBar').style.width='100%';if(DT.duel){__games.DLIVE=null;return __games.duelFinish({game:'det',score:DT.score,correct:DT.correct,total:DT.R.length,ms:DT.ms,duel:DT.duel,host:$('gQ')})}pgEnd('d',DT.score,DT.correct,DT.R.length,'şübhəli tapıldı');
  chrSay(DT.correct>=7?'Sən əsl detektivsən! Şerlok qısqanır 🎩':DT.correct>=4?'Yaxşı iş! Növbəti işdə daha diqqətli 🔍':'Hər detektiv səhv edir. Yenə cəhd et! 🐾',DT.correct>=4?'happy':'sad')}
window.__pg={wordHunt,detective,whBuild,dtBuild,get WH(){return WH},get DT(){return DT}};
