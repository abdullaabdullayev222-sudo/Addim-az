/* Addım — «Söhbət Ustası»: rol dialoq oyunu (Premium). Səhnələr talk.js-dədir (content-src/talk.txt → tools/build-talk.py).
   Oyunçu bir rolu oynayır (ofisiant, müştəri, müəllim…), qarşı tərəf danışır, oyunçu düzgün və nəzakətli cavabı seçir.
   Duel: eyni səhnə, fərqli rollar — çağıran bir rolu, qəbul edən digər rolu oynayır. games.js və pgames.js-dən sonra yüklənir. */
(function(){
const LV=['a1','a2','b1','b2','c1'],MOOD=['😠','😕','😐','🙂','😍'],LIM=20e3,LIM_B=30e3;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const clean=s=>String(s).replace(/[.,!?;:]+$/,'');
const norm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/(\d),(\d)/g,'$1$2').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const ART=`<svg class="tkart" viewBox="0 0 130 110" aria-hidden="true">
  <g class="tk-b1"><rect x="6" y="6" width="58" height="30" rx="12" fill="#fff"/><path d="M22 34l-4 12 14-10z" fill="#fff"/><circle cx="24" cy="21" r="4" fill="#0ea5a4"/><circle cx="36" cy="21" r="4" fill="#0ea5a4"/><circle cx="48" cy="21" r="4" fill="#0ea5a4"/></g>
  <g class="tk-b2"><rect x="66" y="16" width="58" height="30" rx="12" fill="#fff4c2"/><path d="M108 44l4 12-14-10z" fill="#fff4c2"/><path d="M80 31h30" stroke="#b45309" stroke-width="4" stroke-linecap="round"/></g>
  <g class="tk-p1"><circle cx="30" cy="78" r="17" fill="#ffd9b3"/><path d="M13 74q2-18 17-18t17 18q-6-8-17-8t-17 8z" fill="#5b3a1e"/><circle cx="24" cy="78" r="2.4" fill="#2b1d10"/><circle cx="36" cy="78" r="2.4" fill="#2b1d10"/><path class="tk-m1" d="M25 86q5 4 10 0" stroke="#7a3b10" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M16 108q0-14 14-14t14 14z" fill="#2563eb"/></g>
  <g class="tk-p2"><circle cx="100" cy="80" r="17" fill="#f1c27d"/><path d="M83 78q0-20 17-20t17 20l-4-6h-26z" fill="#1f2937"/><circle cx="94" cy="80" r="2.4" fill="#2b1d10"/><circle cx="106" cy="80" r="2.4" fill="#2b1d10"/><path class="tk-m2" d="M95 88q5 4 10 0" stroke="#7a3b10" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M86 110q0-14 14-14t14 14z" fill="#db2777"/></g></svg>`;

function scenesFor(lv){const all=window.TALK||[];let a=all.filter(s=>s.lv===lv);if(a.length)return a;
  const i=Math.max(0,LV.indexOf(lv));for(let d=1;d<5;d++)for(const j of [i-d,i+d]){if(LV[j]){a=all.filter(s=>s.lv===LV[j]);if(a.length)return a}}return all}
// eyni seed + səviyyə = eyni səhnə və eyni variant sırası (duel üçün vacibdir)
function plan(seed,lv){const r=mulberry(seed>>>0),list=scenesFor(lv),sc=list[Math.floor(r()*list.length)];
  const opts=sc.l.map(l=>shuffle([0,1,2],r));
  // hər rolun ikinci növbəsi qısa cümlədirsə, onu sözlərdən qurmaq lazım gəlir
  const build=[0,1].map(role=>{const mine=sc.l.map((l,i)=>[l,i]).filter(([l])=>l[0]===role);const c=mine[1];return c&&c[0][1].split(/\s+/).length<=9?c[1]:-1});
  const tiles=sc.l.map(l=>{const t=l[1].split(/\s+/).map(clean).filter(Boolean);let s=t;for(let k=0;k<6&&s.join(' ')===t.join(' ');k++)s=shuffle(t,r);return s});
  return {sc,opts,build,tiles}}

let TK=null;
const tkSay=(t,face)=>{const s=$('tkSay');if(s){s.textContent=t;s.classList.remove('on');void s.offsetWidth;s.classList.add('on')}if(face!=null)setMood(null,face)};
function setMood(delta){if(!TK)return;if(delta)TK.mood=Math.max(0,Math.min(4,TK.mood+delta));const f=$('tkFace'),b=$('tkMb');
  if(f){f.textContent=MOOD[TK.mood];f.classList.remove('pop');void f.offsetWidth;f.classList.add('pop')}if(b){b.style.width=(TK.mood/4*100)+'%';b.dataset.m=TK.mood}}

/* başlanğıc: solo — Premium; duel çağırışını qəbul edən isə pulsuz oynayır */
function start(o){o=o||{};if(!o.duel)return premGame('Söhbət Ustası',()=>begin(o));begin(o)}
function begin(o){const lv=o.lv||S.lvl||'a1',seed=o.seed!=null?o.seed>>>0:Math.floor(Math.random()*2**31),P=plan(seed,lv);
  if(!P.sc)return toast('Səhnə tapılmadı');
  TK={...P,seed,lv,duel:o.duel||null,role:o.role!=null?o.role:null,i:0,score:0,correct:0,turns:0,codes:[],mood:2,combo:0,ms:0,done:false,lock:true};
  G=null;GACT=true;track('pgame','talk'+(TK.duel?'_duel':''));location.hash='game';
  if(TK.duel)__games.DLIVE=()=>({duel:TK.duel,score:TK.score,correct:TK.correct,ms:TK.ms,detail:detail(),role:TK.role===1?'b':'a'});
  intro()}
function intro(){const s=TK.sc,R=s.r,d=TK.duel;
  $('gBox').innerHTML=`<div class="gtop"><button class="xbtn" id="tkQ" aria-label="Oyundan çıx">×</button><div class="prog"><i id="gBar" style="width:0"></i></div><b class="gsc" id="gSc">0</b></div>
  <div id="gQ"><div class="tkintro"><div class="tkscene"><span class="tkse">${s.e}</span><b>${esc(s.t)}</b><small>🎯 ${esc(s.g)}</small><span class="tklv">${s.lv.toUpperCase()}</span></div>
    ${TK.role!=null?`<p class="tkrolehd">🎭 Sənin rolun: <b>${R[TK.role][1]} ${esc(R[TK.role][0])}</b>${d?` · rəqibin <b>${R[1-TK.role][1]} ${esc(R[1-TK.role][0])}</b> rolunu oynayıb`:''}</p><button class="btn sun" id="tkGo">Söhbətə başla 💬</button>`
    :`<p class="tkrolehd">Kimin rolunu oynayırsan?</p><div class="tkroles">${R.map((r,k)=>`<button class="tkrole" data-r="${k}"><span>${r[1]}</span><b>${esc(r[0])}</b><small>${k===0?'söhbəti başlayır':'cavab verir'}</small></button>`).join('')}</div>
      ${d?'<p class="note" style="text-align:center">Rəqibin o biri rolu oynayacaq ⚔️</p>':'<button class="w tkshuf" id="tkSh">🔀 Başqa səhnə</button>'}`}
    <p class="note tkhow">Qarşı tərəf danışır, sən ən uyğun cavabı seçirsən. Diqqət: variantlardan biri qrammatik səhvdir, biri isə kobud və ya yersizdir 😉 Sürətli və düzgün cavab daha çox xal və qarşı tərəfin rəğbətini qazandırır.</p></div></div>`;
  $('tkQ').onclick=quit;
  document.querySelectorAll('.tkrole').forEach(b=>b.onclick=()=>{TK.role=+b.dataset.r;play('tap');run()});
  if($('tkGo'))$('tkGo').onclick=()=>{play('tap');run()};
  if($('tkSh'))$('tkSh').onclick=()=>{play('tap');begin({lv:TK.lv})}}
function quit(){if(!TK)return;if(TK.duel&&!TK.done){finish(true);return}TK.done=true;stop();location.hash='games'}
function stop(){if(TK){TK.done=true;clearTimeout(TK.tm);clearTimeout(TK.lowT)}try{stopSpeech()}catch(e){}}

function run(){const s=TK.sc,R=s.r,me=TK.role,op=1-me;TK.lock=true;TK.t00=performance.now();
  gPrefetch(s.l.map(l=>l[1]));
  $('gQ').innerHTML=`<div class="tkbar"><span class="tkwho">${R[op][1]}<i id="tkFace" class="tkface">${MOOD[2]}</i></span><span class="tkmeter"><small>${esc(R[op][0])} razılığı</small><i><b id="tkMb" style="width:50%" data-m="2"></b></i></span></div>
    <div class="gtime"><i id="gTime"></i></div><div class="tkchat" id="tkC"></div><div class="tkans" id="tkA"></div>`;
  setMood(0);step()}
function bubble(role,text,az,cls){const R=TK.sc.r,mine=role===TK.role,c=$('tkC');if(!c)return null;
  const el=document.createElement('div');el.className='tkmsg '+(mine?'me':'them')+(cls?' '+cls:'');
  el.innerHTML=`<span class="tkav">${R[role][1]}</span><div class="tkbub"><small>${mine?(R[role][0]==='Sən'?'Sən':'Sən · '+esc(R[role][0])):esc(R[role][0])}</small><p lang="en">${esc(text)}</p>${az?`<em class="tkaz">${esc(az)}</em>`:''}</div>`;
  el.onclick=()=>el.classList.toggle('az');c.appendChild(el);requestAnimationFrame(()=>{el.classList.add('in');el.scrollIntoView({behavior:'smooth',block:'end'})});return el}
async function step(){if(!TK||TK.done)return;const s=TK.sc,L=s.l;if(TK.i>=L.length)return finish(false);
  $('gBar').style.width=(TK.i/L.length*100)+'%';const l=L[TK.i];
  if(l[0]!==TK.role){const el=bubble(l[0],l[1],l[4]);$('tkA').innerHTML='<p class="tktyping">'+esc(s.r[l[0]][0])+' danışır<span>…</span></p>';
    await gReady(l[1],5000);if(!TK||TK.done)return;const t0=performance.now();
    await Promise.race([speak([{text:l[1]}]).catch(()=>{}),sleep(Math.min(9000,1800+l[1].length*70))]);
    const left=900-(performance.now()-t0);if(left>0)await sleep(Math.min(left,900));if(!TK||TK.done)return;TK.i++;return step()}
  turn()}
function turn(){const l=TK.sc.l[TK.i],idx=TK.i,isB=TK.build[TK.role]===idx,lim=isB?LIM_B:LIM,R=TK.sc.r,me=TK.role;TK.turns++;
  const A=$('tkA');TK.hint=false;
  if(!isB){const o=TK.opts[idx];
    A.innerHTML=`<p class="tkq">${R[me][1]} <b>${esc(R[me][0])}</b> olaraq nə deyərsən?</p><div class="opts tkopts">${o.map(k=>`<button class="opt" lang="en" data-k="${k}">${esc(l[1+k])}</button>`).join('')}</div><button class="w tkhint" id="tkH">💡 İpucu (yarım xal)</button>`;
    A.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k,b))}
  else{const tiles=TK.tiles[idx],got=[];
    A.innerHTML=`<p class="tkq">${R[me][1]} Cavabını <b>sözlərdən qur</b>:</p><div class="gline" id="tkLn"></div><div class="gtiles" id="tkT">${tiles.map((t,i)=>`<button class="gtile w2" lang="en" data-i="${i}">${esc(t)}</button>`).join('')}</div><button class="w tkhint" id="tkH">💡 İpucu (yarım xal)</button>`;
    const ln=$('tkLn'),tb=[...A.querySelectorAll('#tkT .gtile')];
    const draw=()=>{ln.innerHTML=got.map((i,n)=>`<button class="gtile w2 in" lang="en" data-n="${n}">${esc(tiles[i])}</button>`).join('');
      ln.querySelectorAll('.in').forEach(b=>b.onclick=()=>{if(TK.lock)return;const [i]=got.splice(+b.dataset.n,1);tb[i].disabled=false;draw()})};
    tb.forEach(t=>t.onclick=()=>{if(TK.lock||t.disabled)return;play('tap');t.disabled=true;got.push(+t.dataset.i);draw();
      if(got.length===tiles.length){const ok=norm(got.map(i=>tiles[i]).join(' '))===norm(l[1]);ln.classList.add(ok?'ok':'bad');pick(ok?0:1,null,true)}})}
  $('tkH').onclick=()=>{if(TK.lock||TK.hint)return;TK.hint=true;$('tkH').outerHTML=`<p class="tkhintx">💡 «${esc(l[4])}»</p>`};
  requestAnimationFrame(()=>A.scrollIntoView({behavior:'smooth',block:'nearest'}));
  const tbar=$('gTime');tbar.style.transition='none';tbar.style.width='100%';tbar.classList.remove('low');void tbar.offsetWidth;
  tbar.style.transition=`width ${lim}ms linear`;tbar.style.width='0%';TK.lim=lim;TK.t0=performance.now();TK.lock=false;
  clearTimeout(TK.lowT);TK.lowT=setTimeout(()=>tbar.classList.add('low'),lim*.7);clearTimeout(TK.tm);TK.tm=setTimeout(()=>pick(3,null),lim)}
const REACT={1:['Hmm… nə demək istədin? 🤨','Bir az qəribə səsləndi 🤔','Başa düşmədim… 😕'],2:['Bu nə tərzdir?! 😠','Çox kobud idi… 😤','Mən belə danışığı sevmirəm 😒'],3:['Alo? Burdasan? 🙄','Mən gözləyirəm… ⏰']};
function pick(code,btn,built){if(!TK||TK.lock||TK.done)return;TK.lock=true;clearTimeout(TK.tm);clearTimeout(TK.lowT);
  const l=TK.sc.l[TK.i],used=Math.min(TK.lim,performance.now()-TK.t0),left=Math.max(0,1-used/TK.lim);TK.ms+=used;TK.codes.push(code);
  const tbar=$('gTime');tbar.style.transition='none';tbar.style.width=(left*100)+'%';
  const A=$('tkA');A.querySelectorAll('button').forEach(b=>b.disabled=true);
  if(!built&&A.querySelector('.opt'))A.querySelectorAll('.opt').forEach(b=>{const k=+b.dataset.k;if(k===0)b.classList.add('right');else if(b===btn)b.classList.add('wrong')});
  if(code===0){TK.correct++;TK.combo++;const pts=Math.round((100+60*left)*(TK.combo>=2?1.5:1)*(TK.hint?.5:1));TK.score+=pts;$('gSc').textContent=TK.score;gFloat('+'+pts);play('ok');setMood(+1)}
  else{TK.combo=0;play('no');setMood(code===2?-2:-1)}
  const tag=code===0?'':code===1?'<span class="tktag w">⚠️ Qrammatik səhv</span>':code===2?'<span class="tktag r">😠 Kobud və ya yersiz cavab</span>':'<span class="tktag t">⏰ Vaxt bitdi</span>';
  setTimeout(()=>{if(!TK||TK.done)return;
    if(code===0){bubble(TK.role,l[1],l[4],'ok');if(GAU[l[1]]&&GAU[l[1]].done||!__A.aiOn())speak([{text:l[1]}]).catch(()=>{})}
    else{if(code===1||code===2){const said=built?'':l[1+code];if(said){const b=bubble(TK.role,said,'','bad');if(b)b.querySelector('.tkbub').insertAdjacentHTML('beforeend',tag)}else A.insertAdjacentHTML('beforeend',`<p class="tkfixt">${tag}</p>`)}
      else A.insertAdjacentHTML('beforeend',`<p class="tkfixt">${tag}</p>`);
      const fx=bubble(TK.role,l[1],l[4],'fix');if(fx)fx.querySelector('small').insertAdjacentHTML('afterbegin','✔ Düzgün: ');
      tkReact(pickL(REACT[code]))}
    setTimeout(()=>{if(!TK||TK.done)return;$('tkA').innerHTML='';TK.i++;step()},code===0?1300:2600)},code===0?250:500)}
function tkReact(t){const c=$('tkC');if(!c)return;const el=document.createElement('div');el.className='tkreact';el.textContent=t;c.appendChild(el);
  requestAnimationFrame(()=>{el.classList.add('in');el.scrollIntoView({behavior:'smooth',block:'end'})})}
const detail=()=>(TK.role===1?'b':'a')+':'+TK.codes.join('');
function finish(quitEarly){if(!TK||TK.done)return;stop();const s=TK.sc,R=s.r,op=1-TK.role,m=TK.mood;
  const bonus=quitEarly?0:m*60;TK.score+=bonus;$('gSc')&&($('gSc').textContent=TK.score);$('gBar')&&($('gBar').style.width='100%');
  const total=s.l.filter(l=>l[0]===TK.role).length,head=m>=4?`😍 ${R[op][0]} çox razı qaldı!`:m===3?`🙂 Uğurlu söhbət!`:m===2?`😐 Pis deyil — amma daha nəzakətli və dəqiq ola bilərdin`:`😠 Söhbət alınmadı…`;
  const sub=m>=3?`🎯 ${s.g} — alındı!`:'Növbəti dəfə qarşı tərəfi razı salmağa çalış 💪';
  const A=$('tkA');if(!A)return;A.innerHTML=`<div class="tkend"><h3>${head}</h3><p>${esc(sub)}</p>${bonus?`<p class="note">Razılıq bonusu: +${bonus}</p>`:''}<div id="tkRes"></div></div>`;
  if(m>=4)tkReact(pickL(['Çox sağ olun, siz əlasınız! 🌟','Belə söhbətə can qurban! 😍','Mükəmməl! Yenə gəlin 🤗']));
  requestAnimationFrame(()=>A.scrollIntoView({behavior:'smooth',block:'start'}));
  const host=$('tkRes');
  if(TK.duel){__games.DLIVE=null;return __games.duelFinish({game:'talk',score:TK.score,correct:TK.correct,total,ms:TK.ms,detail:detail(),role:TK.role===1?'b':'a',duel:TK.duel,host})}
  pgEnd('t',TK.score,TK.correct,total,'düzgün cavab',host)}

/* duel bitəndə: bütün dialoq hər iki oyunçunun cavabları ilə */
function replayHTML(d){try{if(d.seed==null)return '';const P=plan(d.seed,d.lv),s=P.sc,R=s.r,aRole=d.role==='b'?1:0;
  const parse=x=>{const m=/^[ab]:([0-3]*)$/.exec((x&&x.detail)||'');return m?m[1].split('').map(Number):[]};
  const codes=[parse(d.a),parse(d.b)],cnt=[0,0],who=r=>r===aRole?0:1,mk=['✅','⚠️','😠','⏰'];
  const rows=s.l.map(l=>{const w=who(l[0]),c=codes[w][cnt[w]++],p=w===0?d.a:d.b;
    return `<div class="tkrl ${l[0]===aRole?'a':'b'}"><span class="tkav">${R[l[0]][1]}</span><div><small>${esc(p&&p.name||'?')} · ${esc(R[l[0]][0])}</small><p lang="en">${esc(l[1])}</p></div><b>${c!=null?mk[c]:''}</b></div>`}).join('');
  return `<details class="tkrep" open><summary>💬 Bütün söhbət: ${s.e} ${esc(s.t)}</summary>${rows}<p class="note">✅ düzgün · ⚠️ qrammatik səhv · 😠 kobud · ⏰ vaxt bitdi</p></details>`}catch(e){return ''}}
function inviteRole(d){try{if(d.seed==null||!d.role)return '';const s=plan(d.seed,d.lv).sc,R=s.r,a=d.role==='b'?1:0;
  return `<div class="tkinv"><span class="tkse">${s.e}</span><span><b>${esc(s.t)}</b><small>🎭 Sənin rolun: <b>${R[1-a][1]} ${esc(R[1-a][0])}</b> · ${esc(d.a.name)}: ${R[a][1]} ${esc(R[a][0])}</small></span></div>`}catch(e){return ''}}

window.__talk={start,stop,plan,replayHTML,inviteRole,ART,get TK(){return TK}};
})();
