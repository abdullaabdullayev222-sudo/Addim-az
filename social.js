/* Addım — dostlar (sorğu, qəbul, irəliləyişi izləmək, dürtmə, təbrik) və 5 günlük hədiyyə Premium.
   games.js-dən sonra yüklənir: orada elan olunmuş qısayollardan ($, esc, avatar, play, track, isPrem, closeSheet) istifadə edir. */
const FMSG={nudge:['Bu gün dərsini unutma! ⚡','Seriyan təhlükədədir! 🔥 Bir dərs kifayətdir','Gəl, birlikdə öyrənək! 📚','Səni liqada gözləyirəm 😏','Bir dərs — 5 dəqiqə. Bacararsan! 💪'],
  cheer:['Əla gedirsən! 👏','Səninlə fəxr edirəm! 🌟','Davam et, çempion! 🏆','Bu həftə möhtəşəmsən! 🔥','İngilis dilin uçur! 🚀']};
let FR=null;
const fApi=async b=>{const r=await fetch('/api/friends',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({uid:S.uid,...b})});return r.json()};
async function frLoad(){try{const r=await fetch('/api/friends?uid='+encodeURIComponent(S.uid));if(r.ok)FR=await r.json()}catch(e){}return FR}
const frStatus=pid=>!FR?'none':FR.friends.some(f=>f.pid===pid)?'friends':FR.outgoing.some(f=>f.pid===pid)?'sent':FR.incoming.some(f=>f.pid===pid)?'incoming':'none';
const frLink=()=>FR&&FR.pid?location.origin+'/#friend/'+FR.pid:'';
const joinFirst=then=>needName(async()=>{try{await __A.sync()}catch(e){}then()});

/* bir oyunçunun kartı (liqadan və ya dost linkindən) */
/* şikayət və bloklama: t = {pid} və ya {duel} */
const RSN=[['name','Adı təhqiramiz və ya uyğunsuzdur'],['imp','Özünü başqası kimi göstərir'],['spam','Məni narahat edir'],['other','Başqa səbəb']];
function safetySheet(name,t,done){
  sheet(name,`<p class="note" style="margin-top:-4px">Şikayətin səbəbini seç. Admin baxacaq. Şikayət etdiyini bu istifadəçi bilməyəcək.</p><div class="pmsgs">${RSN.map(r=>`<button class="pmsg" data-r="${r[0]}">${r[1]}</button>`).join('')}</div>
    <p class="note">Bloklasan, dostluğunuz silinir, o sənə sorğu və mesaj göndərə bilmir, adını da görmürsən.</p>`,'<button class="btn" id="sfBlk" style="background:#b3261e;box-shadow:none">🚫 Blokla</button><button class="btn ghost" id="shClose">Bağla</button>');
  $('shClose').onclick=closeSheet;
  const go=async(b,msg)=>{const r=await fApi({...b,...t}).catch(()=>null);if(!r||r.error){toast(r&&r.error==='limit'?'Bu gün çox şikayət göndərmisən — sabah davam et.':'Alınmadı — interneti yoxla.');return false}toast(msg);return true};
  document.querySelectorAll('.pmsg[data-r]').forEach(b=>b.onclick=async()=>{b.disabled=true;if(await go({action:'report',reason:b.dataset.r},'Şikayətin göndərildi. Sağ ol!')){b.textContent='✓ '+b.textContent;document.querySelectorAll('.pmsg[data-r]').forEach(x=>x.disabled=true)}else b.disabled=false});
  $('sfBlk').onclick=async()=>{$('sfBlk').disabled=true;if(await go({action:'block'},'İstifadəçi bloklandı.')){closeSheet();await frLoad();renderFriends();try{await __A.sync()}catch(e){}done&&done()}else $('sfBlk').disabled=false}}
window.safetySheet=safetySheet;
async function playerCard(p,full){
  if(p.bot){sheet(p.name,`<div class="pcard">${avatar(p.name,p.color,p.look)}<div class="pcn">${esc(p.name)} <span class="botb">🤖 bot</span></div><p class="note" style="text-align:center">Bu, real istifadəçi deyil. Liqada adam az olanda botları tətbiq özü əlavə edir. Yeni istifadəçilər gəldikcə botlar azalır.</p></div>`,'<button class="btn ghost" id="shClose">Bağla</button>');$('shClose').onclick=closeSheet;return}
  if(!FR)await frLoad();const st=full&&full.status||frStatus(p.pid),c=full&&full.card||p,T=c.tier!=null?c.tier:(__A.BOARD&&__A.BOARD.tier)||0;
  const nm=__A.nameHTML?__A.nameHTML(c.name,c.look,c.prem):esc(c.name);
  const btn=st==='friends'?`<button class="btn" id="pcPoke">👉 Dürt / 👏 Təbrik et</button><button class="btn ghost" id="pcRm">Dostluqdan çıxar</button>`
    :st==='sent'?`<button class="btn ghost" disabled>✓ Sorğu göndərildi</button><button class="w" id="pcRm" style="display:block;margin:8px auto 0">Sorğunu ləğv et</button>`
    :st==='incoming'?`<button class="btn sun" id="pcAcc">🤝 Dostluğu qəbul et</button>`:`<button class="btn sun" id="pcReq">👋 Dostluq göndər</button>`;
  sheet(c.name,`<div class="pcard">${avatar(c.name,c.color,c.look)}<div class="pcn">${nm}</div>
    <div class="pcst"><span>${tierBadge(T,26)} ${TIER_N[T]}</span><span>🔥 ${c.streak||0} gün</span><span>⚡ ${c.xp||0} XP bu həftə</span></div>
    ${p.hidden?'':'<button class="sfl" id="pcSafe">⚑ Şikayət et və ya blokla</button>'}${st==='friends'?'<p class="note" style="text-align:center">Dostsunuz 🤝 — onun irəliləyişini profilində «Dostlar» bölməsində izləyə bilərsən.</p>':''}</div>`,btn+(st==='friends'?'':'<button class="btn ghost" id="shClose">Bağla</button>'));
  const sc=$('shClose');if(sc)sc.onclick=closeSheet;if($('pcSafe'))$('pcSafe').onclick=()=>safetySheet(c.name,{pid:c.pid});
  const act=async(a,ok)=>{const r=await fApi({action:a,pid:c.pid}).catch(()=>null);if(!r||r.error){toast(r&&r.error==='no_profile'?'Əvvəlcə liqaya qoşul.':r&&r.error==='limit'?'Dost sayı limitə çatıb.':'Alınmadı — interneti yoxla.');return false}
    await frLoad();ok&&toast(ok);return true};
  if($('pcReq'))$('pcReq').onclick=()=>{const go=async()=>{if(await act('request',null)){track('friend','request');play('ok');const s=frStatus(c.pid);toast(s==='friends'?'Artıq dostsunuz! 🤝':'Dostluq sorğusu göndərildi 👋');closeSheet();window.renderFriends&&renderFriends()}};S.me?go():joinFirst(go)};
  if($('pcAcc'))$('pcAcc').onclick=async()=>{if(await act('accept','Artıq dostsunuz! 🤝')){play('rank');closeSheet();renderFriends()}};
  if($('pcRm'))$('pcRm').onclick=async()=>{if(await act('remove',null)){closeSheet();renderFriends()}};
  if($('pcPoke'))$('pcPoke').onclick=()=>pokeSheet(FR.friends.find(f=>f.pid===c.pid)||c)}
async function openFriendLink(pid){if(!/^p[a-z0-9]{10}$/.test(pid||''))return toast('Dost linki səhvdir.');
  let r=null;try{r=await (await fetch('/api/friends?uid='+encodeURIComponent(S.uid)+'&pid='+pid)).json()}catch(e){}
  if(!r||r.error)return toast('Bu istifadəçi tapılmadı.');if(r.self)return toast('Bu sənin öz dost linkindir 🙂');track('friend','link');playerCard(r.card,r)}

/* dürtmə və təbrik: hazır mesajlardan seçilir */
function pokeSheet(f){const sent=(FR&&FR.sentToday||[]).filter(x=>x.pid===f.pid).map(x=>x.kind),kind=!f.today&&!sent.includes('nudge')?'nudge':'cheer';
  const tab=k=>`<button class="ptab ${k===kind?'on':''}" data-k="${k}" ${sent.includes(k)?'disabled':''}>${k==='nudge'?'👉 Dürt':'👏 Təbrik'}${sent.includes(k)?' ✓':''}</button>`;
  sheet(f.name,`<p class="note" style="margin-top:-4px">${f.today?`${esc(f.name)} bu gün artıq dərs keçib 🎉`:`${esc(f.name)} bu gün hələ dərs keçməyib${f.streak?` — ${f.streak} günlük seriyası təhlükədədir 🔥`:''}`}</p>
    <div class="ptabs">${tab('nudge')}${tab('cheer')}</div><div class="pmsgs" id="pMsgs"></div>`,'<button class="btn ghost" id="shClose">Bağla</button>');
  $('shClose').onclick=closeSheet;
  const draw=k=>{$('pMsgs').innerHTML=sent.includes(k)?`<p class="note">Bu gün ${k==='nudge'?'dürtmə':'təbrik'} artıq göndərilib — sabah yenə göndərə bilərsən.</p>`:FMSG[k].map((m,i)=>`<button class="pmsg" data-i="${i}">${esc(m)}</button>`).join('');
    document.querySelectorAll('.ptab').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    $('pMsgs').querySelectorAll('.pmsg').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await fApi({action:'poke',pid:f.pid,kind:k,msg:+b.dataset.i}).catch(()=>null);
      if(!r||r.error){toast(r&&r.error==='already'?'Bu gün artıq göndərmisən.':'Göndərilmədi — interneti yoxla.');b.disabled=false;return}
      track('friend',k);play('ok');closeSheet();toast(k==='nudge'?`${f.name} dürtüldü 👉`:`Təbrik göndərildi 👏`);await frLoad();renderFriends()})};
  document.querySelectorAll('.ptab').forEach(b=>b.onclick=()=>draw(b.dataset.k));draw(kind)}

/* profil: Dostlar bölməsi */
async function renderFriends(){const box=$('frCard');if(!box)return;
  if(!S.me){box.innerHTML=`<h3>Dostlar 👥</h3><p class="note">Dost əlavə etmək, onların irəliləyişini izləmək və bir-birinizi dürtmək üçün əvvəlcə adını seç.</p><button class="btn" id="frJoin">Adımı seç</button>`;$('frJoin').onclick=()=>joinFirst(()=>renderFriends());return}
  if(!FR)box.innerHTML='<h3>Dostlar 👥</h3><p class="note">Yüklənir…</p>';
  await frLoad();if(!FR){box.innerHTML='<h3>Dostlar 👥</h3><p class="note">Dostları görmək üçün internet lazımdır.</p>';return}
  const sentK=pid=>(FR.sentToday||[]).filter(x=>x.pid===pid).map(x=>x.kind);
  const inc=FR.incoming.map(f=>`<div class="frow inc">${avatar(f.name,f.color,f.look)}<span><b>${esc(f.name)}</b><small>səninlə dost olmaq istəyir</small></span><button class="w fac" data-p="${f.pid}">Qəbul et</button><button class="w fdc" data-p="${f.pid}" aria-label="Rədd et">✕</button></div>`).join('');
  const list=FR.friends.map(f=>{const sk=sentK(f.pid);return `<div class="frow" data-p="${f.pid}" role="button" tabindex="0">${avatar(f.name,f.color,f.look)}<span><b>${esc(f.name)} ${tierBadge(f.tier,18)}</b>
    <small>🔥 ${f.streak} gün · ⚡ ${f.xp} XP · ${f.today?'<i class="ok">bu gün ✓</i>':'<i class="no">bu gün hələ yox</i>'}</small></span>
    <button class="w fpk ${f.today?'':'hot'}" data-p="${f.pid}">${f.today?(sk.includes('cheer')?'👏 ✓':'👏'):(sk.includes('nudge')?'👉 ✓':'👉 Dürt')}</button></div>`}).join('');
  box.innerHTML=`<h3>Dostlar 👥 <span class="note">${FR.friends.length}</span></h3>${inc?`<div class="frinc">${inc}</div>`:''}
    ${list||'<p class="note">Hələ dostun yoxdur. Liqada birinin adına toxun və ya dost linkini göndər — bir-birinizin irəliləyişini izləyin, dürtün və təbrik edin!</p>'}
    <div class="dlink" style="margin-top:12px"><input readonly value="${esc(frLink())}" id="frLnk" aria-label="Dost linkin"><button class="w" id="frCp">Kopyala</button></div>
    <button class="btn" id="frSh">📤 Dostunu dəvət et</button>${FR.outgoing.length?`<p class="note">${FR.outgoing.length} sorğu cavab gözləyir</p>`:''}${(FR.blocked||[]).length?`<details class="note" style="margin-top:10px"><summary style="cursor:pointer;padding:8px 0">Bloklananlar (${FR.blocked.length})</summary>${FR.blocked.map(x=>`<div class="frow"><span><b>${esc(x.name)}</b></span><button class="w fub" data-p="${x.pid}">Blokdan çıxar</button></div>`).join('')}</details>`:''}`;
  box.querySelectorAll('.fub').forEach(b=>b.onclick=async()=>{b.disabled=true;await fApi({action:'unblock',pid:b.dataset.p}).catch(()=>{});toast('Blokdan çıxarıldı.');try{await __A.sync()}catch(e){}renderFriends()});
  box.querySelectorAll('.fac').forEach(b=>b.onclick=async e=>{e.stopPropagation();b.disabled=true;await fApi({action:'accept',pid:b.dataset.p}).catch(()=>{});play('rank');toast('Artıq dostsunuz! 🤝');track('friend','accept');renderFriends()});
  box.querySelectorAll('.fdc').forEach(b=>b.onclick=async e=>{e.stopPropagation();await fApi({action:'decline',pid:b.dataset.p}).catch(()=>{});renderFriends()});
  box.querySelectorAll('.fpk').forEach(b=>b.onclick=e=>{e.stopPropagation();pokeSheet(FR.friends.find(f=>f.pid===b.dataset.p))});
  box.querySelectorAll('.frow[data-p]').forEach(r=>r.onclick=()=>{const f=FR.friends.find(x=>x.pid===r.dataset.p);f&&playerCard(f,{card:f,status:'friends'})});
  $('frCp').onclick=()=>{const i=$('frLnk');i.select();navigator.clipboard&&navigator.clipboard.writeText(i.value).then(()=>toast('Link kopyalandı')).catch(()=>{})};
  $('frSh').onclick=()=>{const u=frLink(),T=`${S.me.name} səni Addım-da dost olmağa dəvət edir 👋 Birlikdə ingilis dili öyrənək, bir-birimizi dürtək!`;track('friend','share');
    if(navigator.share)navigator.share({title:'Addım',text:T,url:u}).catch(()=>{});else navigator.clipboard&&navigator.clipboard.writeText(T+' '+u).then(()=>toast('Link kopyalandı')).catch(()=>{})}}

/* gələn dürtmələr, təbriklər və sorğular — tətbiq açılanda göstərilir */
async function frInbox(){if(!S.me)return;await frLoad();if(!FR)return;
  const busy=__A.LS||/^#(lesson|quiz|game|welcome)/.test(location.hash)||$('sheet').classList.contains('on');
  const seen=S.frSeen||(S.frSeen={}),newInc=FR.incoming.filter(f=>!seen[f.pid]);
  if(FR.inbox.length&&!busy){const n=Math.max(...FR.inbox.map(i=>i.n)),nud=FR.inbox.some(i=>i.kind==='nudge');
    sheet(nud?'Səni dürtdülər! 👉':'Sənə təbrik var! 👏',`<div class="ibx">${FR.inbox.slice(0,5).map(i=>`<div class="ib ${i.kind}"><b>${esc(i.name)}</b><span>${i.kind==='nudge'?'👉':'👏'} ${esc((FMSG[i.kind]||[])[i.msg]||'')}</span></div>`).join('')}</div>`,
      nud?'<a class="btn sun" href="#course" id="ibGo">⚡ Dərsə başla</a><button class="btn ghost" id="shClose">Sonra</button>':'<button class="btn" id="shClose">Sağ olun! 😊</button>');
    const sc=$('shClose');if(sc)sc.onclick=closeSheet;if($('ibGo'))$('ibGo').onclick=closeSheet;play('ok');fApi({action:'seen',n}).catch(()=>{});FR.inbox=[]}
  else if(newInc.length&&!busy){newInc.forEach(f=>seen[f.pid]=1);save();toast(`👋 ${newInc[0].name}${newInc.length>1?` və daha ${newInc.length-1} nəfər`:''} səninlə dost olmaq istəyir — Profil → Dostlar`)}}

/* tarix: «7 dekabr 2026» (brauzerin dil dəstəyindən asılı olmasın) */
function azDate(ms){const D=new Date(ms);return D.getDate()+' '+['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'][D.getMonth()]+' '+D.getFullYear()}
window.azDate=azDate;
/* ---------- 5 günlük hədiyyə Premium (hər istifadəçiyə bir dəfə, kodsuz) ---------- */
let GIFT_BUSY=false;
async function giftCheck(){if(!S.uid||GIFT_BUSY)return;
  if(!S.trial){GIFT_BUSY=true;try{const r=await fetch('/api/premium',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:S.uid,action:'trial'})});const d=await r.json();
      if(d.ok){S.trial={until:d.trialUntil,shown:0,was:d.wasPremium?1:0};S.prem={until:d.until};save();drawHeader();try{renderNext()}catch(e){}track('premium','gift')}
      else if(d.already){S.trial={until:d.trialUntil||0,shown:1,old:1};if(d.until)S.prem={until:d.until};save()}}catch(e){}GIFT_BUSY=false}
  giftShow()}
function giftShow(){const t=S.trial;if(!t)return;const h=location.hash.slice(1),busy=__A.LS||!S.onboarded||['welcome','lesson','quiz','game'].includes(h)||h.startsWith('duel/')||$('sheet').classList.contains('on')||$('cel').classList.contains('on');
  if(busy)return;
  if(!t.shown){t.shown=1;save();const d=azDate(t.until);
    sheet('Sənə hədiyyə! 🎁',`<div class="gift"><div class="gbox"><div class="glid"></div><div class="gbody"></div><div class="gstar">👑</div></div>
      <h2>${t.was?'+5 gün Premium — hədiyyə!':'5 gün Premium — pulsuz!'}</h2><p>${t.was?`Sənin Premium-un artıq aktiv idi — hədiyyə olaraq onun <b>üstünə 5 gün</b> əlavə etdik. İndi Premium <b>${d}</b> tarixinədək aktivdir.`:`Kod lazım deyil — artıq aktivdir (<b>${d}</b> tarixinədək).`}</p>
      <ul class="gperks"><li>⚡ Limitsiz şimşəkcik — istədiyin qədər dərs</li><li>🚀 Gündə ilk 4 dərsə +50% XP</li><li>⚔️ Limitsiz duellər — istənilən oyunda</li><li>💬 Premium oyun: «Söhbət Ustası» — rol dialoqları</li><li>👑 Tac, eynək və xüsusi profil bəzəkləri</li></ul></div>`,'<button class="btn sun" id="gfOk">Yaşasın! 🎉</button>');
    $('gfOk').onclick=closeSheet;play('rank');confettiOnly();return}
  if(t.until&&!t.old&&!t.was&&Date.now()>t.until&&!t.endShown&&!isPrem()){t.endShown=1;save();const PC=window.ADDIM_CONFIG||{};
    sheet('Premium-u saxlamaq istəyirsən? 👑',`<p>5 günlük hədiyyə Premium-un bitdi. Bu günlərdə limitsiz dərs, duellər və Premium oyunlardan istifadə etdin.</p><p><b>${esc(PC.price||'5,9 AZN')}/${esc(PC.period||'ay')}</b> və ya <b>${esc(PC.priceYear||'49,9 AZN')}/il</b> ilə hamısını saxlaya bilərsən.</p>`,
      '<a class="btn sun" href="#premium" id="gfKeep">👑 Bəli, saxlamaq istəyirəm</a><button class="btn ghost" id="shClose">İndilik yox</button>');
    $('gfKeep').onclick=()=>{track('premium','keep');closeSheet()};$('shClose').onclick=closeSheet}}
window.__social={frLoad,playerCard,renderFriends,giftCheck,giftShow,frInbox,get FR(){return FR}};
