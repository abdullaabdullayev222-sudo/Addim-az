/* Addım — qrammatika izahları.
   1) Dərsdən əvvəl: bölmənin qrammatika bələdçisi (Premium — ətraflı, pulsuz — qısa).
   2) Hər cavabdan sonra: cümlədəki qrammatik quruluşların izahı (Premium — düz də, səhv də; pulsuz — yalnız səhvdə, qısa).
   3) Dərs zamanı 📘 düyməsi ilə bələdçini istənilən an açmaq.
   Məzmun: grammar.js (tools/build-gram.py). */
(function(){
const A=()=>window.__A,P=()=>!!(A()&&A().isPrem()),E=s=>A().esc(String(s==null?'':s)),$=id=>document.getElementById(id);
const fmt=s=>E(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
/* ---------- stil ---------- */
if(!$('grCss')){const st=document.createElement('style');st.id='grCss';st.textContent=`
.gri{animation:grIn .35s ease-out}@keyframes grIn{from{opacity:0;transform:translateY(10px)}}
.grhd{display:flex;align-items:center;gap:12px;margin:4px 0 14px}.grhd .gico{width:52px;height:52px;border-radius:16px;background:linear-gradient(150deg,#7b56d6,#5a3bb5);display:flex;align-items:center;justify-content:center;font-size:28px;box-shadow:0 4px 0 #3f2690;flex:0 0 auto}
.grhd small{display:block;color:var(--mut,#6b6790);font-weight:800;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em}.grhd b{display:block;font-size:20px;line-height:1.2}
.grt{background:#fff;border-radius:20px;padding:14px 16px;margin:0 0 12px;box-shadow:0 3px 0 #ebe6fb;border:2px solid #f0ecfd}
.grt h3{margin:0 0 8px;font-size:17px;color:#3f2690;display:flex;gap:8px;align-items:center}
.grt h4{margin:14px 0 6px;font-size:14.5px;color:#1e1b3a;display:flex;align-items:center;gap:6px}.grt h4:before{content:"";width:6px;height:16px;border-radius:3px;background:#7b56d6}
.grt p{margin:6px 0;line-height:1.55;font-size:15px}
.grk{margin:0;padding:0;list-style:none}.grk li{position:relative;padding:6px 0 6px 28px;line-height:1.5;font-size:15px}.grk li:before{content:"✓";position:absolute;left:4px;top:6px;width:18px;height:18px;border-radius:50%;background:#e5f8ef;color:#0b6b48;font-weight:900;font-size:12px;display:flex;align-items:center;justify-content:center}
.grtb{width:100%;border-collapse:separate;border-spacing:0;font-size:13.5px;margin:6px 0;border-radius:12px;overflow:hidden;border:1.5px solid #e6e1fa}
.grtb th{background:#f3effe;color:#3f2690;text-align:left;padding:7px 8px;font-weight:900}.grtb td{padding:7px 8px;border-top:1px solid #f0ecfd;vertical-align:top}.grtb tr:nth-child(even) td{background:#fbfaff}
.grtw{overflow-x:auto;margin:0 -4px;padding:0 4px}
.grex{margin:6px 0;display:flex;flex-direction:column;gap:6px}.grex div{display:flex;gap:8px;align-items:flex-start;background:#f6fbff;border-radius:12px;padding:8px 10px;border:1.5px solid #dcecff}
.grex button{flex:0 0 auto;border:0;background:#2f7de1;color:#fff;width:28px;height:28px;border-radius:50%;font-size:13px;cursor:pointer}
.grex span b{display:block;font-size:15px}.grex span small{color:#556;font-size:13.5px;font-weight:600}
.grbad{margin:6px 0;display:flex;flex-direction:column;gap:6px}.grbad div{border-radius:12px;padding:8px 10px;background:#fff8f8;border:1.5px solid #ffd9d9;font-size:14px;line-height:1.45}
.grbad s{color:#c62828;text-decoration-thickness:2px}.grbad b{color:#0b6b48}.grbad small{display:block;color:#666;font-weight:600}
.grlock{border-radius:18px;padding:14px;background:linear-gradient(135deg,#fff7d6,#ffe9b0);border:2px solid #ffd84d;margin:0 0 12px}
.grlock b{display:block;color:#7a4b00;font-size:15.5px}.grlock p{margin:6px 0 10px;color:#7a5a12;font-size:14px;line-height:1.45}.grlock .chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.grlock .chips span{background:#fff;border-radius:999px;padding:3px 10px;font-size:12.5px;font-weight:800;color:#8a6a1e}
.grgo{position:sticky;bottom:92px;margin-top:6px;z-index:2}
.grfb{margin:10px 0 2px;padding:10px 12px;border-radius:14px;background:#ffffffd9;border:1.5px solid #e6e1fa;text-align:left;color:#1e1b3a;font-weight:600}
.grfb>small{display:flex;align-items:center;gap:6px;font-weight:900;color:#5a3bb5;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
.grfb p{margin:5px 0;font-size:14.5px;line-height:1.5}.grfb p b{color:#3f2690}.grfb .gm{color:#7b56d6;font-weight:900}
.fb .grfb p b,.fb .grfb p span{display:inline;font-size:inherit;margin:0}.fb .grfb .grlang span{font-size:inherit}.fb .grfb p{display:block}.fb .grfb>small{font-size:12.5px}
.grfb button{margin-top:6px;border:0;background:#f3effe;color:#5a3bb5;border-radius:10px;padding:6px 10px;font:800 13px inherit;cursor:pointer}
.grbi .gvaz{display:none}.grbi.az .gvaz{display:block}.grbi.az .gven{display:none}
.grbi h3 .gven,.grbi small .gven{display:inline}.grbi.az h3 .gvaz,.grbi.az small .gvaz{display:inline}.grbi.az h3 .gven,.grbi.az small .gven{display:none}
.grt.grbi h3{flex-wrap:wrap}.grlang{margin-left:auto;border:0;background:#f3effe;color:#5a3bb5;border-radius:999px;padding:4px 10px;font:800 12px inherit;cursor:pointer;flex:0 0 auto;text-transform:none;letter-spacing:0}
.lbar .gbk{flex:0 0 auto;border:0;background:#f3effe;border-radius:12px;height:36px;padding:0 10px;font-size:18px;cursor:pointer;margin-left:8px}
`;document.head.appendChild(st)}

/* ---------- məzmun ---------- */
const unitOf=id=>{const m=String(id||'').match(/^([a-c][12]-u\d+)/);return m?m[1]:null};
function topicsFor(id){const G=window.GRAM;if(!G)return [];const u=unitOf(id);return (G.U[u]||[]).map(k=>({k,...G.T[k]})).filter(t=>t.t)}
function block(b){if(b[0]==='p')return `<p>${fmt(b[1])}</p>`;
  if(b[0]==='tb'){const [h,...r]=b[1];return `<div class="grtw"><table class="grtb"><tr>${h.map(c=>`<th>${fmt(c)}</th>`).join('')}</tr>${r.map(x=>`<tr>${x.map(c=>`<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</table></div>`}
  if(b[0]==='ex')return `<div class="grex">${b[1].map(([en,az])=>`<div><button data-say="${E(en)}" aria-label="Dinlə">🔊</button><span lang="en"><b>${fmt(en)}</b><small lang="az">${fmt(az)}</small></span></div>`).join('')}</div>`;
  if(b[0]==='bad')return `<div class="grbad">${b[1].map(([x,y,why])=>`<div>❌ <s lang="en">${fmt(x)}</s><br>✅ <b lang="en">${fmt(y)}</b><small>${fmt(why)}</small></div>`).join('')}</div>`;return ''}
function firstEx(t,n){const out=[];for(const s of t.f)for(const b of s.b)if(b[0]==='ex')for(const e of b[1]){if(out.length<n)out.push(e)}return out}
const EN=()=>!!(window.I18N&&I18N.lang==='en');
function topicBody(t,full){
  if(full)return `<ul class="grk">${t.s.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>${t.f.map(s=>`<h4>${E(s.h)}</h4>${s.b.map(block).join('')}`).join('')}`;
  return `<ul class="grk">${t.s.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>${block(['ex',firstEx(t,2)])}`}
function topicHTML(t,full){
  if(EN()&&t.en)return `<div class="grt grbi"><h3>📘 <span class="gven">${E(t.en.t)}</span><span class="gvaz">${E(t.t)}</span><button type="button" class="grlang" onclick="this.closest('.grbi').classList.toggle('az')"><span class="gven">🇦🇿 Azərbaycanca</span><span class="gvaz">🇬🇧 English</span></button></h3><div class="gven" lang="en">${topicBody(t.en,full)}</div><div class="gvaz" lang="az">${topicBody(t,full)}</div></div>`;
  return `<div class="grt"><h3>📘 ${E(t.t)}</h3>${topicBody(t,full)}</div>`}
function lockHTML(ts){const en=EN(),secs=[...new Set(ts.flatMap(t=>((en&&t.en?t.en:t).f).map(s=>s.h)))].slice(0,6);
  return `<div class="grlock"><b>👑 Premium-da ətraflı dərs</b><p>Forma cədvəlləri, daha çox nümunə, Azərbaycan dilindən fərqlər, tipik səhvlər — və hər cavabdan sonra qrammatik izah.</p><div class="chips">${secs.map(s=>`<span>🔒 ${E(s)}</span>`).join('')}</div><a class="btn sun sm" href="#premium" id="grPrem">Premium-a bax</a></div>`}
function wire(root){root.querySelectorAll('[data-say]').forEach(b=>b.onclick=e=>{e.stopPropagation();try{A().speak([{text:b.dataset.say}])}catch(x){}});const p=root.querySelector('#grPrem');if(p)p.onclick=()=>{try{A().closeSheet()}catch(e){}}}

/* ---------- 1. dərsdən əvvəl ---------- */
function gramIntro(LS,go){const box=$('lBox'),ts=topicsFor(LS.a.x.id);if(!box||!ts.length){LS.intro=false;return go()}
  const full=P();try{A().track('gram_intro',full?'full':'short')}catch(e){}
  box.innerHTML=`<div class="gri"><div class="grhd"><span class="gico">📘</span><span><small>Dərsdən əvvəl · qrammatika</small><b>${E(LS.a.x.title)}</b></span></div>
    ${ts.map(t=>topicHTML(t,full)).join('')}${full?'':lockHTML(ts)}
    <div class="grgo"><button class="btn" id="grStart">Anladım, dərsə başla →</button></div></div>`;
  wire(box);window.scrollTo(0,0);$('grStart').onclick=()=>{LS.intro=false;go()}}
/* ---------- 3. istənilən an: 📘 ---------- */
function gramSheet(id){const ts=topicsFor(id);if(!ts.length)return;const full=P();
  sheet('📘 Qrammatika',`<div class="gri">${ts.map(t=>topicHTML(t,full)).join('')}${full?'':lockHTML(ts)}</div>`,'<button class="btn" id="shClose">Bağla</button>');
  $('shClose').onclick=()=>A().closeSheet();const b=document.querySelector('#sheet .gri');if(b)wire(b)}
function lessonBtn(){if(window.TL&&window.TL!=='en')return;const bar=document.querySelector('#v-lesson .lbar')||($('lQuit')&&$('lQuit').parentNode);if(!bar||$('lGram'))return;
  const b=document.createElement('button');b.id='lGram';b.className='gbk';b.setAttribute('aria-label','Qrammatika');b.textContent='📘';bar.appendChild(b);
  b.onclick=()=>{const L=A().LS;if(L&&L.a)gramSheet(L.a.x.id)}}

/* ---------- 2. cavabdan sonra: cümlədəki quruluşları tanı ---------- */
const IRR='been|done|gone|seen|eaten|drunk|taken|given|written|spoken|broken|chosen|forgotten|known|shown|grown|thrown|flown|driven|ridden|stolen|worn|torn|born|made|bought|brought|thought|taught|caught|sold|told|found|built|sent|spent|lost|left|kept|slept|met|read|said|paid|put|cut|hit|let|set|shut|heard|held|felt|won|begun|run|come|become|sung|swum|drawn|fallen|hidden|beaten|forgiven|understood|stood|sat|led|fed|got|gotten|had|hurt|cost|meant|dealt|lent|bent|shot|struck|woken|frozen|risen';
const PASTIRR='went|saw|ate|drank|took|gave|wrote|spoke|broke|chose|forgot|knew|showed|grew|threw|flew|drove|rode|stole|wore|made|bought|brought|thought|taught|caught|sold|told|found|built|sent|spent|lost|left|kept|slept|met|said|paid|heard|held|felt|won|began|ran|came|became|sang|swam|drew|fell|hid|understood|stood|sat|led|got|had|did|was|were|woke|rose|fought|ate';
const ADJ='tired|interested|bored|excited|worried|married|surprised|pleased|scared|confused|disappointed|satisfied|prepared|located|used|supposed|amazed|embarrassed|annoyed|relaxed|stressed|qualified|experienced|organised|organized|closed|crowded|delighted|involved|based|called|named';
const V3=`(?:${IRR}|\\w+ed)`;
const R=(s,f='i')=>new RegExp(s,f);
/* [regex, mövzu açarı, izah funksiyası(m)] — ardıcıllıq: daha xüsusi olan əvvəl */
const RULES=[
 [R(`\\bwould(?:n't| not)? have ${V3}\\b`),'cond3',m=>`«${m}» — would have + V3: keçmişdə baş verməmiş xəyali nəticə (Third Conditional). «…ardı / …ərdi» mənası.`],
 [R(`\\bif\\b[^.?!]*\\bhad(?:n't)? ${V3}\\b`),'cond3',m=>`«if … had + V3» — keçmişlə bağlı xəyali şərt: «…saydı / …səydi».`],
 [R(`\\b(?:must|might|may|could|can't|couldn't|should|shouldn't)(?: not)? have ${V3}\\b`),'deduction',m=>`«${m}» — modal + have + V3: keçmiş haqqında ehtimal və ya peşmançılıq (must have — yəqin ki …ıb; should have — …malı idi).`],
 [R(`\\bwill have ${V3}\\b`),'futureadv',m=>`«${m}» — Future Perfect: gələcəkdə müəyyən vaxta qədər bitmiş olacaq iş.`],
 [R(`\\bwill be \\w+ing\\b`),'futureadv',m=>`«${m}» — Future Continuous: gələcəkdə müəyyən anda davam edəcək iş.`],
 [R(`\\bhad been \\w+ing\\b`),'pastperf',m=>`«${m}» — Past Perfect Continuous: keçmişdəki bir anadək davam etmiş iş.`],
 [R(`\\b(?:have|has|'ve)(?: not|n't)? been \\w+ing\\b`),'forsince',m=>`«${m}» — Present Perfect Continuous: have / has + been + -ing — keçmişdə başlayıb indiyə qədər davam edən fəaliyyət.`],
 [R(`\\b(?:have|has|had|get|got|getting)(?: (?:the|my|your|his|her|our|their|a|an|this|these))? (?!(?:never|already|just|ever|not|been|always|recently|finally|also|n't)\\b)\\w+ (?:${IRR}|\\w+ed)\\b(?!\\s+(?:to|by)\\b)`),'passiveadv',m=>/\b(?:have|has|had)\s+(?:been|done|had|got|made)\b/i.test(m)?null:`«${m}» — causative: have / get + obyekt + V3 — işi başqasına gördürmək («…dırdım, …dırdıq»).`],
 [R(`\\bto have (?:${IRR}|\\w+ed)\\b`),'passiveadv',m=>`«${m}» — perfect infinitive: to have + V3 — əsas feldən ƏVVƏL baş vermiş iş (məs: is said to have left — getdiyi deyilir).`],
 [R(`\\b(?:have|has)\\s+(?:you|we|they|he|she|it|I)\\s+(?:ever\\s+|never\\s+|already\\s+|just\\s+)?(?:${IRR}|\\w+ed)\\b`),'pp',m=>`«${m}» — Present Perfect sualı: Have / Has + kim + V3? Vaxt deyilmir — həyat təcrübəsi soruşulur («heç … -mısan?»).`],
 [R(`\\bhad(?:n't| not)? (?:already |just |never )?(?:${IRR}|\\w+ed)\\b`),'pastperf',m=>`«${m}» — Past Perfect: had + V3 — keçmişdəki başqa hadisədən DAHA ƏVVƏL baş verən iş.`],
 [R(`\\b(?:is|are|am|was|were|be|been|being)(?: not|n't)? (?:${IRR}|(?!(?:${ADJ})\\b)\\w+ed)\\b(?! (?:of|about|with)\\b)`),'passive',m=>`«${m}» — Passiv: be + V3. İşi kimin gördüyü yox, işin özü vacibdir («…ılır / …ıldı»).`],
 [R(`\\b(?:have|has|'ve)(?: not|n't)?(?: (?:already|just|never|ever|recently|finally))? (?:${IRR}|\\w+ed)\\b`),'pp',m=>`«${m}» — Present Perfect: have / has + V3 — vaxtı dəqiq deyilməyən təcrübə və ya nəticəsi indi vacib olan iş.`],
 [R(`\\b(?:am|is|are|'m|'re)(?: not|n't)? going to \\w+`),'want',m=>`«${m}» — be going to + fel: əvvəlcədən qərar verilmiş plan və ya görünən əlamətə əsaslanan proqnoz.`],
 [R(`\\bused to \\w+`),'usedto',m=>/\b(?:am|is|are|was|were|be|get|got|getting)(?: not)? used to\b/i.test(m.input||'')?`«${m}» — be / get used to + -ing: bir şeyə öyrəşmək.`:`«${m}» — used to + fel: keçmişdə olan, indi olmayan vərdiş və ya vəziyyət («əvvəllər …ardı»).`],
 [R(`\\b(?:am|is|are|'m|'re)(?: not|n't)? \\w+ing\\b`),'pc',m=>`«${m}» — Present Continuous: am / is / are + -ing — indi və ya bu günlərdə davam edən iş (bəzən razılaşdırılmış plan).`],
 [R(`\\b(?:was|were)(?: not|n't)? \\w+ing\\b`),'pastcont',m=>`«${m}» — Past Continuous: was / were + -ing — keçmişdə müəyyən anda davam edən iş (fon).`],
 [R(`\\bif\\b[^.?!,]*,? [^.?!]*\\bwould\\b`),'cond12',m=>`«if … would» — Second Conditional: if + Past Simple, would + fel — indiki / gələcəkdə xəyali vəziyyət.`],
 [R(`\\bif\\b[^.?!,]*,? [^.?!]*\\b(?:will|'ll|won't)\\b`),'cond12',m=>`«if … will» — First Conditional: if + Present Simple, will + fel — real ehtimal. If hissəsində will işlənmir!`],
 [R(`\\bwish(?:es)? (?:I|you|he|she|we|they|it)\\b`),'cond3',m=>`«${m}…» — wish + bir addım keçmiş zaman: indiki vəziyyətə narazılıq və ya keçmişə peşmançılıq («kaş…»).`],
 [R(`\\b(?:will|won't|'ll)\\b(?: not)? \\w+`),'will',m=>`«${m}» — will + fel: proqnoz, ani qərar və ya söz verən gələcək.`],
 [R(`\\b(?:would|'d) like(?: to \\w+)?`),'want',m=>`«${m}» — would like (to): «istərdim» — want-dan daha nəzakətli. Fellə: would like to + fel; isimlə: I'd like a coffee.`],
 [R(`\\bwould (?:you|it|I|we)\\b`),'could',m=>`«${m}…» — would ilə sual: nəzakətli xahiş və ya təklif (Would you…? Would it be possible…?).`],
 [R(`\\blet's \\w+`),'imp',m=>`«${m}» — Let's + sadə fel: birgə təklif («…aq / …ək»).`],
 [R(`\\bit(?:'s| is| was|'s not| isn't) (?:\\w+ )?\\w+ to \\w+`),'gerinf',m=>`«${m}» — It is + sifət + to + fel: «… etmək … dir» (It's important to learn — öyrənmək vacibdir).`],
 [R(`^(?:\\w+ing)\\b(?: \\w+)* (?:is|was|can|helps|makes)\\b`),'gerinf',m=>`«${m.split(' ')[0]}» — -ing forması cümlənin mübtədası kimi (isim rolunda): «…mək».`],
 [R(`\\b(?:must|mustn't)\\b \\w+`),'must',m=>`«${m}» — must: məcburiyyət və ya qayda (mustn't — QADAĞA).`],
 [R(`\\b(?:have|has|had) to \\w+|\\b(?:don't|doesn't|didn't) have to \\w+`),'must',m=>`«${m}» — have to: xarici məcburiyyət («…malıyam»). don't have to — LAZIM DEYİL.`],
 [R(`\\b(?:should|shouldn't|ought to)\\b \\w+`),'should',m=>`«${m}» — should / ought to + fel: məsləhət («…malısan, yaxşı olar»).`],
 [R(`\\b(?:can|can't|cannot)\\b \\w+`),'can',m=>`«${m}» — can + sadə fel: bacarıq, imkan, icazə və ya xahiş. can-dan sonra «to» və «-s» olmur.`],
 [R(`\\b(?:could|couldn't)\\b \\w+`),'could',m=>`«${m}» — could: keçmişdə bacarıq, nəzakətli xahiş və ya ehtimal.`],
 [R(`\\b(?:might|may)\\b \\w+`),'deduction',m=>`«${m}» — might / may: ehtimal, «ola bilər ki…».`],
 [R(`\\b(?:did|didn't|did not)\\b \\w+`),'pastreg',m=>`«${m}» — Past Simple sual / inkarı: did / didn't + felin SADƏ forması.`],
 [R(`\\b(?:does|doesn't|do|don't)\\b (?:(?:I|you|he|she|it|we|they|your|my|his|her)\\b )?\\w+`),'ps',m=>`«${m}» — Present Simple sual / inkarı: do / does + felin sadə forması (he / she / it → does).`],
 [R(`\\bthere(?: is| are| was| were| isn't| aren't| wasn't| weren't|'s)(?=\\W|$)`),'there',m=>`«${m}» — mövcudluq: «var / yoxdur». Tək — is / was, cəm — are / were.`],
 [R(`\\b(?:\\w+er|more \\w+|less \\w+|better|worse) than\\b`),'comp',m=>`«${m}» — müqayisə: qısa sifət + -er, uzun sifət — more … + than («…-dan daha»).`],
 [R(`\\bthe (?:most \\w+|\\w+est|best|worst)\\b`),'comp',m=>`«${m}» — üstünlük dərəcəsi: «ən …». the + -est / the most.`],
 [R(`\\b(?:who|which|whose|where|that)\\b (?=\\w)`),'relative',m=>null],
 [R(`\\b(?:although|though|despite|in spite of|however|whereas)\\b`),'linkers',m=>`«${m}» — ziddiyyət bağlayıcısı: although + cümlə, despite + isim / -ing, however — yeni cümlənin əvvəlində.`],
 [R(`\\b(?:enjoy|finish|avoid|mind|suggest|consider|keep|practise|practice|stop)(?:s|ed|ing)? \\w+ing\\b`),'gerinf',m=>`«${m}» — bu feldən sonra -ing forması gəlir (enjoy, finish, avoid, suggest…).`],
 [R(`\\b(?:want|need|decide|hope|plan|agree|promise|refuse|manage|try)(?:s|ed)? to \\w+`),'gerinf',m=>`«${m}» — bu feldən sonra to + fel gəlir (want, decide, hope, plan…).`],
 [R(`\\b(?:said|told \\w+|asked(?: \\w+)?) (?:that|if|whether|where|what|why|when|how)\\b`),'reported',m=>`«${m}…» — dolayı nitq: zaman bir addım keçmişə gedir; dolayı sualda söz sırası adi cümlə kimidir.`],
 [R(`\\b(?:was|were|wasn't|weren't)\\b`),'was',m=>`«${m}» — be felinin keçmişi: I / he / she / it → was, you / we / they → were («idi»).`],
 [R(`\\b(?:${PASTIRR})\\b`),'pastirr',m=>`«${m}» — qaydasız felin keçmiş forması (Past Simple). Əzbər bilinməlidir.`],
 [R(`\\b(?:am|is|are|'m|'re|isn't|aren't)\\b`),'be',m=>`«${m}» — to be (am / is / are): «-am, -dır» şəkilçisinin işini görür. I am, he / she / it is, you / we / they are.`],
];
const VB='found|said|says|think|thinks|thought|know|knows|knew|believe|believes|believed|show|shows|showed|suggest|suggests|suggested|claim|claims|claimed|mean|means|meant|hope|feel|felt|ensure|realise|realised|realize|realized|agree|agreed|argue|argues|argued|note|notes|noted|report|reports|reported|explain|explained|said|told|so|such|now';
RULES.push(
 [R(`\\b(?:he|she|it|(?:my|your|his|her|our|their|the|this) \\w+) (?!(?:is|was|has|does|this|his|its|always|sometimes|perhaps|as|us|yes|less|unless|across|plus)\\b)(\\w{2,}(?:[^s]s|ies|es))\\b`),'ps',m=>`«${m}» — Present Simple: he / she / it (və tək isim) ilə felə -s / -es əlavə olunur.`,1],
 [R(`\\b(?:I|you|we|they) (?:always |usually |often |sometimes |never |really )?(?!(?:am|are|was|were|will|can|could|would|should|must|have|had|did|do|don't|'m|'re|'ve|'ll|'d|need|to|the|a|an|and|or|not|also|just|ever|still|only|even|already|all|both|too|so|here|there|now|then|again|in|on|at|for|with|from|about)\\b)([a-z]{3,})\\b`),'ps',m=>/(?:ed|ing)$/.test(m.split(' ').pop())?null:`«${m}» — Present Simple: vərdiş, ümumi fakt, sevgi və zövq. I / you / we / they ilə fel sadə formada qalır.`,1],
 [R(`\\b(?:I|you|he|she|it|we|they) (?:\\w+ )?(?!(?:${ADJ})\\b)(\\w{3,}ed)\\b`),'pastreg',m=>`«${m}» — Past Simple (qaydalı fel): fel + -ed — keçmişdə bitmiş iş.`,1]);
const relNote=(m,s)=>{const w=m.trim().toLowerCase();
  if(w==='that'){const pre=(s.split(/\bthat\b/i)[0]||'').trim().split(/\s+/),last=(pre[pre.length-1]||'').toLowerCase();if(!pre.length||new RegExp('^(?:'+VB+')$').test(last)||/ed$/.test(last)||!/\b(?:the|a|an|this|someone|something|anything|everything|all|one|people|person|thing|place)\b/i.test(pre.join(' ')))return null}
  if(/^(who|which|whose|where)$/.test(w)&&new RegExp('^\\s*'+w+'\\b','i').test(s))return null;
  return `«${w}» — relative clause: ismi təsvir edən budaq cümlə (who — insan, which — əşya, where — yer, whose — kimin). Azərbaycan dilindəki «-an, -dığı» quruluşuna uyğundur.`};

/* ingiliscə izahlar — RULES ilə eyni sırada */
const RULES_EN=[
 m=>`«${m}» — would have + V3: an imaginary result in the past that didn't happen (Third Conditional).`,
 m=>`«if … had + V3» — an imaginary condition about the past: it didn't happen.`,
 m=>`«${m}» — modal + have + V3: a guess or a regret about the past (must have — almost certainly did; should have — it was the right thing, but it didn't happen).`,
 m=>`«${m}» — Future Perfect: an action that will be finished before a certain time in the future.`,
 m=>`«${m}» — Future Continuous: an action that will be in progress at a certain moment in the future.`,
 m=>`«${m}» — Past Perfect Continuous: an action that had been going on up to a moment in the past.`,
 m=>`«${m}» — Present Perfect Continuous: have / has + been + -ing — an activity that started in the past and is still going on.`,
 m=>`«${m}» — causative: have / get + object + V3 — someone else does the job for you.`,
 m=>`«${m}» — perfect infinitive: to have + V3 — something that happened BEFORE the main verb (e.g. is said to have left).`,
 m=>`«${m}» — Present Perfect question: Have / Has + subject + V3? No time is given — it asks about life experience.`,
 m=>`«${m}» — Past Perfect: had + V3 — an action that happened BEFORE another past event.`,
 m=>`«${m}» — Passive: be + V3. What matters is the action, not who did it.`,
 m=>`«${m}» — Present Perfect: have / has + V3 — experience without an exact time, or a past action whose result matters now.`,
 m=>`«${m}» — be going to + verb: a plan decided in advance, or a prediction based on visible evidence.`,
 m=>/\b(?:am|is|are|was|were|be|get|got|getting)(?: not)? used to\b/i.test(m.input||'')?`«${m}» — be / get used to + -ing: to be (or become) accustomed to something.`:`«${m}» — used to + verb: a past habit or state that is no longer true.`,
 m=>`«${m}» — Present Continuous: am / is / are + -ing — happening now or around now (sometimes a fixed plan).`,
 m=>`«${m}» — Past Continuous: was / were + -ing — an action in progress at a moment in the past (background).`,
 m=>`«if … would» — Second Conditional: if + Past Simple, would + verb — an imaginary present / future situation.`,
 m=>`«if … will» — First Conditional: if + Present Simple, will + verb — a real possibility. No will in the if-clause!`,
 m=>`«${m}…» — wish + one step back in time: unhappiness with the present or regret about the past.`,
 m=>`«${m}» — will + verb: a prediction, an instant decision or a promise about the future.`,
 m=>`«${m}» — would like (to): a polite way to say want. With a verb: would like to + verb; with a noun: I'd like a coffee.`,
 m=>`«${m}…» — a question with would: a polite request or offer (Would you…? Would it be possible…?).`,
 m=>`«${m}» — Let's + base verb: a suggestion for us both.`,
 m=>`«${m}» — It is + adjective + to + verb: «doing something is …» (It's important to learn).`,
 m=>`«${m.split(' ')[0]}» — an -ing form used as the subject of the sentence (like a noun).`,
 m=>`«${m}» — must: obligation or a rule (mustn't — FORBIDDEN).`,
 m=>`«${m}» — have to: obligation from outside. don't have to — NOT NECESSARY.`,
 m=>`«${m}» — should / ought to + verb: advice («it's a good idea to…»).`,
 m=>`«${m}» — can + base verb: ability, possibility, permission or a request. No «to» and no «-s» after can.`,
 m=>`«${m}» — could: past ability, a polite request or a possibility.`,
 m=>`«${m}» — might / may: possibility, «perhaps…».`,
 m=>`«${m}» — Past Simple question / negative: did / didn't + the BASE form of the verb.`,
 m=>`«${m}» — Present Simple question / negative: do / does + base verb (he / she / it → does).`,
 m=>`«${m}» — existence: «there is / there are». Singular — is / was, plural — are / were.`,
 m=>`«${m}» — comparison: short adjective + -er, long adjective — more … + than.`,
 m=>`«${m}» — superlative: «the most …». the + -est / the most.`,
 m=>null,
 m=>`«${m}» — contrast linker: although + clause, despite + noun / -ing, however — at the start of a new sentence.`,
 m=>`«${m}» — this verb is followed by the -ing form (enjoy, finish, avoid, suggest…).`,
 m=>`«${m}» — this verb is followed by to + verb (want, decide, hope, plan…).`,
 m=>`«${m}…» — reported speech: the tense moves one step back; reported questions use statement word order.`,
 m=>`«${m}» — the past of be: I / he / she / it → was, you / we / they → were.`,
 m=>`«${m}» — the past form of an irregular verb (Past Simple). Learn it by heart.`,
 m=>`«${m}» — to be (am / is / are): links the subject to a description. I am, he / she / it is, you / we / they are.`,
 m=>`«${m}» — Present Simple: with he / she / it (and singular nouns) the verb takes -s / -es.`,
 m=>/(?:ed|ing)$/.test(m.split(' ').pop())?null:`«${m}» — Present Simple: habits, general facts, likes. With I / you / we / they the verb stays in the base form.`,
 m=>`«${m}» — Past Simple (regular verb): verb + -ed — a finished action in the past.`];
const REL_EN=w=>`«${w}» — relative clause: a clause that describes a noun (who — people, which — things, where — places, whose — possession).`;
const TENSE=new Set(['be','there','cond3','deduction','futureadv','pastperf','forsince','pp','passive','passiveadv','want','usedto','pc','pastcont','cond12','will','must','should','can','could','pastreg','ps','was','pastirr','imp','gerinf']);
function notes(sent,max){const s=String(sent||'').replace(/[’]/g,"'");if(!/[a-z]/i.test(s)||/[əğışçöü]/i.test(s))return [];const out=[],seen=new Set(),spans=[];let tense=false;
  for(const [re,k,f,fb] of RULES){if(out.length>=max)break;if(seen.has(k))continue;if(fb&&tense)continue;if((k==='pastperf'||k==='cond12'||k==='pastirr')&&seen.has('cond3'))continue;const m=s.match(re);if(!m)continue;
    const a=m.index,b=a+m[0].length;if(spans.some(([x,y])=>a>=x&&b<=y))continue;
    const mm=Object.assign(String(m[0]).trim(),{input:s}),ri=RULES.findIndex(r=>r[0]===re);
    let t=k==='relative'?relNote(m[0],s):f(mm);if(!t)continue;
    if(k==='be'&&out.length)continue;
    const en=k==='relative'?REL_EN(m[0].trim().toLowerCase()):(RULES_EN[ri]?RULES_EN[ri](mm):null);
    seen.add(k);spans.push([a,b]);if(TENSE.has(k))tense=true;out.push({k,t,en:en||t})}
  return out}
function sentOf(it,right){if(!it)return '';if(it.t==='mc'){const r=String(right||'');return /[əğışçöü]/i.test(r)?'':r}
  return [].concat(it.en||right||'')[0]}
/* fbBox-a qrammatika əlavə et */
function gramFb(it,ok,right,fb){if(window.TL&&window.TL!=='en'){if(window.ITGRAM)ITGRAM.fb(it,ok,right,fb);return}if(!fb||!it||it.t==='learn')return;const full=P();if(!full&&ok)return;
  const en=EN(),s=sentOf(it,right),ns=notes(s,full?3:1),L=A().LS,ts=L&&L.a?topicsFor(L.a.x.id):[];
  const line=t=>`<p><span class="gm">•</span> ${fmt(t).replace(/«(.+?)»/,'<b lang="en">«$1»</b>')}</p>`;
  let az='',eng='';
  if(full&&ok&&it.e){az+=`<p>${fmt(it.e)}</p>`;const x=window.I18N&&I18N.ex(it.e);eng+=`<p>${fmt(x||it.e)}</p>`}
  az+=ns.map(n=>line(n.t)).join('');eng+=ns.map(n=>line(n.en)).join('');
  if(!ns.length&&full&&ts.length){az+=`<p><span class="gm">•</span> Bu bölmənin mövzusu: <b>${E(ts[0].t)}</b>. ${fmt(ts[0].s[0])}</p>`;const te=ts[0].en||ts[0];eng+=`<p><span class="gm">•</span> This unit's topic: <b>${E(te.t)}</b>. ${fmt(te.s[0])}</p>`}
  if(!az)return;
  const el=document.createElement('div');el.className='grfb'+(en?' grbi':'');
  const head=en?`<small>📘 Grammar${full?'':' · short'}<button type="button" class="grlang" onclick="this.closest('.grbi').classList.toggle('az')"><span class="gven">🇦🇿 Azərbaycanca</span><span class="gvaz">🇬🇧 English</span></button></small>`:`<small>📘 Qrammatika${full?'':' · qısa'}</small>`;
  el.innerHTML=head+(en?`<div class="gven" lang="en">${eng}</div><div class="gvaz" lang="az">${az}</div>`:az)+(full&&ts.length?`<button type="button" class="grOpen">${en?'Open the full topic':'Mövzunu ətraflı aç'}</button>`:'');
  const btn=fb.querySelector('#lNext');fb.insertBefore(el,btn||null);const o=el.querySelector('.grOpen');if(o)o.onclick=()=>gramSheet(L.a.x.id)}
window.GRAMUI={topicsFor,notes,gramIntro,gramSheet,gramFb,lessonBtn,topicHTML};
window.gramIntro=gramIntro;window.gramFb=gramFb;window.gramSheet=gramSheet;
if(document.readyState!=='loading')lessonBtn();else document.addEventListener('DOMContentLoaded',lessonBtn);
})();
