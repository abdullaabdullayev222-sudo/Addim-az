/* Addım — «Yolkanı bəzə» (Yeni il oyunu). Hər tapılan söz yolkaya bir bəzək asır, son söz — ulduz.
   games.js və pgames.js-dən sonra yüklənir; onların köməkçilərindən istifadə edir (gamePool, chrSay, pgEnd, speak…). */
(function(){
if(document.getElementById('xtCss'))return;
/* ---------- stil (öz faylında: köhnə keşdə belə düz görünsün) ---------- */
const css=`
.t-tree{background:linear-gradient(160deg,#1f9d6b,#0b5a45);box-shadow:0 6px 0 #063a2c}.t-tree .tart svg{width:110px;height:118px}
.xt{--n:#0f1d4a;display:flex;flex-direction:column;gap:10px}
.xtsc{position:relative;border-radius:24px;overflow:hidden;background:radial-gradient(ellipse at 50% 0,#2c3f8f 0,#132459 55%,#0b1638 100%);height:256px;box-shadow:inset 0 -16px 0 #e9f2ff,0 6px 18px #0b16382e}
.xtsc:before{content:"";position:absolute;inset:0;background:radial-gradient(1.5px 1.5px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 30% 8%,#fff,transparent),radial-gradient(1.5px 1.5px at 78% 14%,#fff,transparent),radial-gradient(1px 1px at 90% 30%,#fff,transparent),radial-gradient(1px 1px at 60% 6%,#fffa,transparent),radial-gradient(1.2px 1.2px at 8% 40%,#fffa,transparent);animation:xtTw 3s ease-in-out infinite alternate}
@keyframes xtTw{to{opacity:.45}}
.xtsc .xtree{position:absolute;left:54%;bottom:4px;transform:translateX(-50%);height:248px;width:auto;overflow:visible}
.xtsc .xtfl{position:absolute;inset:0;pointer-events:none}
.xtsc .xtfl i{position:absolute;top:-8px;width:5px;height:5px;border-radius:50%;background:#fff;opacity:.8;animation:xtFall linear infinite}
@keyframes xtFall{to{transform:translate(18px,320px)}}
.xtree .gh{fill:none;stroke:#ffffff70;stroke-width:1.5;stroke-dasharray:3 3}
.xtree .gh.cur{stroke:#ffd84d;stroke-width:2.2;stroke-dasharray:none;animation:xtPulse 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes xtPulse{50%{transform:scale(1.35);opacity:.6}}
.xtree .orn{transform-box:fill-box;transform-origin:50% 0}
.xtree .orn.hang{animation:xtSwing 1.4s cubic-bezier(.3,1.5,.5,1)}
@keyframes xtSwing{0%{transform:rotate(-28deg) scale(.6)}35%{transform:rotate(18deg) scale(1.1)}60%{transform:rotate(-9deg)}80%{transform:rotate(4deg)}100%{transform:none}}
.xtree .orn.idle{animation:xtIdle 3.6s ease-in-out infinite}
@keyframes xtIdle{50%{transform:rotate(5deg)}}
.xtree .bl{transition:fill .4s}.xtree .bl.on{animation:xtBl 1.6s ease-in-out infinite}
@keyframes xtBl{50%{opacity:.5}}
.xtree .star{transform-box:fill-box;transform-origin:center}
.xtree .star.on{animation:xtStar 1.2s cubic-bezier(.3,1.6,.5,1)}
@keyframes xtStar{0%{transform:scale(0) rotate(-180deg)}100%{transform:none}}
.xtree .rays{opacity:0;transform-box:fill-box;transform-origin:center;transition:opacity .6s}
.xtree.lit .rays{opacity:1;animation:xtRot 8s linear infinite}@keyframes xtRot{to{transform:rotate(360deg)}}
.xtree.lit .glow{opacity:1}.xtree .glow{opacity:0;transition:opacity 1s}
.xtree .gift{transform-box:fill-box;transform-origin:50% 100%}.xtree .gift.on{animation:xtGift .7s cubic-bezier(.3,1.6,.5,1)}
@keyframes xtGift{0%{transform:scale(0)}100%{transform:none}}
.xtree .fall{animation:xtDrop 1s ease-in forwards}@keyframes xtDrop{to{transform:translateY(80px) rotate(60deg);opacity:0}}
.xtcnt{position:absolute;left:12px;top:10px;background:#ffffff1c;color:#fff;border-radius:999px;padding:4px 10px;font-weight:900;font-size:13px;backdrop-filter:blur(4px)}
.xtq{background:#fff;border-radius:22px;padding:14px 14px 16px;box-shadow:0 4px 0 #e6e1fa;text-align:center}
.xtq .xk{font-size:12px;font-weight:900;color:#16956a;letter-spacing:.06em;text-transform:uppercase}
.xtq .xa{font-size:25px;font-weight:900;color:#1e1b3a;margin:2px 0 8px;line-height:1.15}
.xtq .xa small{display:block;font-size:13px;color:#6b6790;font-weight:700;margin-top:2px}
.xslots{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin:0 0 12px;min-height:46px}
.xslots i{width:36px;height:44px;border-radius:12px;border:2px dashed #cfc8ef;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:24px;font-weight:900;color:#1e1b3a;background:#faf8ff;transition:transform .15s}
.xslots i.f{border-style:solid;border-color:#7b56d6;background:#fff;animation:xtPop .25s}
.xslots i.h{border-color:#ffb52e;background:#fff7e3}
.xslots i.bad{border-color:#ef5d5d;background:#ffecec;color:#c62828;animation:xtShake .4s}
.xslots i.ok{border-color:#16956a;background:#e5f8ef;color:#0b6b48}
@keyframes xtPop{0%{transform:scale(.6)}100%{transform:none}}
@keyframes xtShake{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
.xtiles{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.xtiles button{width:46px;height:50px;border-radius:14px;border:0;background:linear-gradient(180deg,#ef5d5d,#c93c3c);color:#fff;font:900 22px/1 inherit;box-shadow:0 4px 0 #8f2323;cursor:pointer;position:relative;transition:transform .1s,opacity .2s}
.xtiles button:nth-child(3n+2){background:linear-gradient(180deg,#22b37a,#128a5b);box-shadow:0 4px 0 #0a5c3b}
.xtiles button:nth-child(3n){background:linear-gradient(180deg,#ffc83d,#f0a500);box-shadow:0 4px 0 #a86f00;color:#5a3a00}
.xtiles button:before{content:"";position:absolute;left:50%;top:-5px;width:12px;height:6px;margin-left:-6px;border-radius:3px 3px 0 0;background:#d4d9e6}
.xtiles button:active{transform:translateY(3px);box-shadow:0 1px 0 #0003}
.xtiles button.used{opacity:.18;pointer-events:none;transform:scale(.85)}
.xtools{display:flex;justify-content:center;gap:8px;margin-top:12px}
.xtools button{border:2px solid #e6e1fa;background:#fff;border-radius:14px;padding:8px 14px;font:800 14px inherit;color:#4b4670;cursor:pointer}
.xtools button:disabled{opacity:.35}
.xopts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.xopts button{display:flex;align-items:center;gap:8px;border:2px solid #e6e1fa;background:#fff;border-radius:18px;padding:10px 10px;font:900 18px inherit;color:#1e1b3a;cursor:pointer;box-shadow:0 3px 0 #e6e1fa;transition:transform .12s;min-height:56px}
.xopts button svg{width:30px;height:34px;flex:0 0 auto;overflow:visible}
.xopts button span{flex:1;text-align:left;word-break:break-word}
.xopts button:active{transform:scale(.97)}
.xopts button.bad{border-color:#ef5d5d;background:#ffecec;animation:xtShake .4s}
.xopts button.bad svg{animation:xtDrop .9s ease-in forwards}
.xopts button.ok{border-color:#16956a;background:#e5f8ef}
.xopts button:disabled{cursor:default}
.xw{display:inline-block;margin:3px;padding:5px 10px;border-radius:999px;font-size:13.5px;font-weight:700}.xw.y{background:#e5f8ef;color:#0b6b48}.xw.n{background:#ffecec;color:#b42323}.xw b{font-weight:900}
.xtfly{position:fixed;z-index:60;width:34px;height:40px;pointer-events:none;overflow:visible;filter:drop-shadow(0 4px 6px #0004)}
.xtend{text-align:right;color:#fff;position:absolute;left:96px;right:12px;top:10px;font-weight:900;font-size:16px;text-shadow:0 2px 8px #000a;opacity:0;transition:opacity .6s}
.xtend.on{opacity:1}
.chr.snowman{width:92px;height:100px}.xtsc .chr.snowman{position:absolute;left:2px;bottom:6px;width:70px;height:76px;z-index:2}
.xtsc .gsay{position:absolute;left:10px;top:42px;max-width:44%;font-size:13px;padding:7px 10px;z-index:3;transform-origin:left top}.snowman .sm-arm{transform-box:fill-box;transform-origin:0 50%}.snowman .sm-arm.r{transform-origin:0 50%}
.snowman.happy .sm-arm.r{animation:smWave .5s ease-in-out 3}@keyframes smWave{50%{transform:rotate(-30deg)}}
.snowman.sad .sm-head{transform:rotate(-8deg);transform-box:fill-box;transform-origin:50% 100%;transition:transform .3s}
.snowman .sm-hat{transform-box:fill-box;transform-origin:50% 100%}.snowman.jump .sm-hat{animation:smHat .55s}@keyframes smHat{40%{transform:translateY(-6px) rotate(-8deg)}}
@media (prefers-reduced-motion:reduce){.xtree .orn.idle,.xtree .bl.on,.xtree.lit .rays,.xtsc .xtfl i{animation:none}}
`;
const st=document.createElement('style');st.id='xtCss';st.textContent=css;document.head.appendChild(st);

/* ---------- qrafika ---------- */
const SNOWMAN=`<svg class="chr snowman" viewBox="0 0 120 130" aria-hidden="true"><defs><radialGradient id="smB" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe0f5"/></radialGradient></defs>
  <path class="sm-arm" d="M30 84L8 70M14 74l-6-1M14 74l-3 6" stroke="#7a4f2c" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path class="sm-arm r" d="M90 84l22-16M106 72l6-2M106 72l2 6" stroke="#7a4f2c" stroke-width="4" stroke-linecap="round" fill="none"/>
  <circle cx="60" cy="98" r="30" fill="url(#smB)"/><circle cx="60" cy="88" r="2.6" fill="#334"/><circle cx="60" cy="100" r="2.6" fill="#334"/><circle cx="60" cy="112" r="2.6" fill="#334"/>
  <g class="sm-head"><circle cx="60" cy="48" r="23" fill="url(#smB)"/><circle cx="52" cy="44" r="3" fill="#223"/><circle cx="68" cy="44" r="3" fill="#223"/>
  <path d="M60 50l15 4-15 3z" fill="#ff8a1c"/><path d="M50 58q10 6 20 0" stroke="#223" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="46" cy="53" r="4" fill="#ff9db0" opacity=".6"/><circle cx="74" cy="53" r="4" fill="#ff9db0" opacity=".6"/>
  <path d="M36 66q24 10 48 0l2 8q-26 10-52 0z" fill="#e23b3b"/><path d="M74 70l6 18-8 2-4-16z" fill="#c92a2a"/>
  <g class="sm-hat"><path d="M38 30q22-8 44 0l-4-22q-18-6-36 0z" fill="#e23b3b"/><path d="M80 10q14 2 14 16" stroke="#e23b3b" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="94" cy="28" r="6" fill="#fff"/><rect x="34" y="26" width="52" height="9" rx="4.5" fill="#fff"/></g></g></svg>`;
/* bəzəklər: hər biri (0,0) mərkəzli, ~12px radius, ipi yuxarıda */
const C=['#e23b3b','#ffc83d','#2f7de1','#9b59d0','#16b37a','#ff7ab6'];
let gid=0;
function orn(type,col){const id='xo'+(++gid),cap=`<rect x="-3.5" y="-15" width="7" height="5" rx="1.5" fill="#d4d9e6" stroke="#9aa3b8" stroke-width=".8"/><path d="M0 -15v-6" stroke="#e8e8e8" stroke-width="1"/>`;
  const grad=`<defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity=".75"/></radialGradient></defs>`;
  switch(type){
  case 'bell':return grad+`<path d="M0 -21v6" stroke="#e8e8e8"/><path d="M-11 6q0-18 11-20 11 2 11 20z" fill="url(#${id})" stroke="#0002"/><rect x="-13" y="5" width="26" height="4" rx="2" fill="${col}"/><circle cy="11" r="3.2" fill="#b8860b"/><path d="M-6 -16q6 -5 12 0" stroke="#e23b3b" stroke-width="3" fill="none"/>`;
  case 'cane':return `<path d="M0 -21v4" stroke="#e8e8e8"/><path d="M4 14V-8a6 6 0 0 0-12 0" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M4 14V-8a6 6 0 0 0-12 0" stroke="#e23b3b" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-dasharray="3.5 3.5"/>`;
  case 'flake':return `<path d="M0 -21v7" stroke="#e8e8e8"/><g stroke="#e8f6ff" stroke-width="2.6" stroke-linecap="round">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -12V12M0 -7l-4 -4M0 -7l4 -4M0 7l-4 4M0 7l4 4"/>`).join('')}</g><circle r="2.5" fill="#9fdcff"/>`;
  case 'bow':return `<path d="M0 -21v9" stroke="#e8e8e8"/><path d="M0 -4q-14 -12 -14 0t14 0q14 12 14 0t-14 0" fill="${col}" stroke="#0003"/><path d="M-2 -2l-7 16M2 -2l7 16" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle cy="-4" r="3.6" fill="#ffd84d"/>`;
  case 'star':return `<path d="M0 -21v7" stroke="#e8e8e8"/><path d="M0 -13l3.8 7.8 8.6 1.2-6.2 6 1.5 8.5L0 6.4-7.7 10.5l1.5-8.5-6.2-6 8.6-1.2z" fill="#ffd84d" stroke="#d99a00" stroke-width="1.2"/>`;
  case 'drop':return grad+cap+`<path d="M0 -10q12 10 0 26q-12-16 0-26z" fill="url(#${id})" stroke="#0002"/><path d="M-3 -2q-2 6 0 10" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`;
  default:return grad+cap+`<circle r="12" fill="url(#${id})" stroke="#0002"/><path d="M-11 -2q11 6 22 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55"/><circle cx="-4" cy="-4" r="2.6" fill="#fff" opacity=".8"/>`}}
const TYPES=['ball','bell','ball','cane','flake','ball','bow','drop','star','ball','drop','bell'];
/* yolka: viewBox 0 0 240 300; 9 bəzək yeri + ulduz + 2 hədiyyə */
const SLOTS=[[120,104],[98,128],[144,124],[84,170],[124,160],[160,174],[70,226],[116,216],[166,230]];
const BULBS=(()=>{const out=[],seg=[[[86,112],[156,96]],[[70,150],[176,138]],[[58,198],[184,186]],[[48,246],[196,236]]];
  seg.forEach(([a,b],k)=>{const n=6+k;for(let i=0;i<n;i++){const t=(i+.5)/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t+Math.sin(t*Math.PI)*10;out.push([x,y])}});return out})();
const BCOL=['#ff5a5a','#ffd84d','#4fc3ff','#7dffb0','#ff8ae0'];
function treeSVG(state,mini){/* state: {o:[{t,c}|null x9], star:bool, gifts:n, lit:0..1, cur:index|-1} */
  const o=state.o||[],nb=Math.round((state.lit||0)*BULBS.length);
  const garl=[[[86,112],[156,96]],[[70,150],[176,138]],[[58,198],[184,186]],[[48,246],[196,236]]].map(([a,b])=>`<path d="M${a[0]} ${a[1]}Q${(a[0]+b[0])/2} ${(a[1]+b[1])/2+20} ${b[0]} ${b[1]}" stroke="#2b3b2f" stroke-width="1.2" fill="none" opacity=".7"/>`).join('');
  return `<svg class="xtree${state.star&&state.lit>=1?' lit':''}" viewBox="0 -14 240 314" aria-hidden="true">
  <defs><linearGradient id="xtG${mini?'m':''}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fbf71"/><stop offset="1" stop-color="#0d6b45"/></linearGradient>
  <radialGradient id="xtGl${mini?'m':''}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff6b0" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="120" cy="292" rx="100" ry="9" fill="#0003"/>
  <rect x="106" y="248" width="28" height="36" rx="4" fill="#7a4f2c"/><rect x="106" y="248" width="9" height="36" fill="#5d3a1d" opacity=".5"/>
  <path d="M120 128L28 252q92 18 184 0z" fill="url(#xtG${mini?'m':''})"/><path d="M120 128L28 252q30 6 60 8z" fill="#0002"/>
  <path d="M120 78L50 194q70 16 140 0z" fill="url(#xtG${mini?'m':''})"/><path d="M120 78L50 194q22 6 44 8z" fill="#0002"/>
  <path d="M120 36L70 134q50 12 100 0z" fill="url(#xtG${mini?'m':''})"/><path d="M120 36L70 134q16 5 32 6z" fill="#0002"/>
  <path d="M40 250q8 4 16 0M68 252q8 4 16 0M184 250q8 4 16 0M60 194q8 4 16 0M166 194q8 4 16 0M80 134q8 4 16 0M146 134q8 4 16 0" stroke="#e9f2ff" stroke-width="5" stroke-linecap="round" opacity=".85" fill="none"/>
  ${garl}${BULBS.map((p,i)=>`<circle class="bl${i<nb?' on':''}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i<nb?4.2:3.4}" fill="${i<nb?BCOL[i%5]:'#3a4a40'}" style="animation-delay:${(i%7)*.23}s"/>`).join('')}
  ${SLOTS.map(([x,y],i)=>o[i]?`<g transform="translate(${x} ${y}) scale(1.35)"><g class="orn idle" data-s="${i}" style="animation-delay:${-i*.4}s">${orn(o[i].t,o[i].c)}</g></g>`:mini?'':`<circle class="gh${state.cur===i?' cur':''}" data-s="${i}" cx="${x}" cy="${y}" r="13"/>`).join('')}
  <g class="gifts">${(state.gifts||0)>0?`<g class="gift" data-g="0"><rect x="52" y="262" width="34" height="26" rx="3" fill="#e23b3b"/><rect x="66" y="262" width="6" height="26" fill="#ffd84d"/><rect x="50" y="256" width="38" height="8" rx="2" fill="#c92a2a"/><path d="M69 256q-10-12-14-2q6 4 14 2q10-12 14-2q-6 4-14 2" fill="#ffd84d"/></g>`:''}
  ${(state.gifts||0)>1?`<g class="gift" data-g="1"><rect x="150" y="266" width="40" height="22" rx="3" fill="#2f7de1"/><rect x="166" y="266" width="7" height="22" fill="#fff"/><rect x="148" y="260" width="44" height="8" rx="2" fill="#1d5bb8"/><path d="M169 260q-10-12-14-2q6 4 14 2q10-12 14-2q-6 4-14 2" fill="#fff"/></g>`:''}</g>
  <g transform="translate(120 30) scale(1.25)"><circle class="glow" r="34" fill="url(#xtGl${mini?'m':''})"/>
  <g class="rays">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 -18L2 -30L-2 -30z" fill="#fff3a0" opacity=".8"/>`).join('')}</g>
  ${state.star?`<path class="star${state.starNew?' on':''}" d="M0 -17l5 10.5 11.5 1.6-8.3 8 2 11.4L0 9 -10.3 14.5l2-11.4-8.3-8 11.5-1.6z" fill="#ffd84d" stroke="#e0a000" stroke-width="1.6" stroke-linejoin="round"/>`
    :mini?'':`<path class="gh${state.cur===9?' cur':''}" data-s="9" d="M0 -17l5 10.5 11.5 1.6-8.3 8 2 11.4L0 9 -10.3 14.5l2-11.4-8.3-8 11.5-1.6z"/>`}</g></svg>`}

/* ---------- oyun ---------- */
const SAY={start:['Yolkamız hələ boşdur! Hər düz sözə bir bəzək 🎄','Hazırsan? Sözləri tap, yolkanı bəzə ✨','Ho-ho-ho! Bu il yolkanı sən bəzəyirsən 🎅'],
  ok:['Bəzək yerinə oturdu! ✨','Necə də parıldayır! 🌟','Əla! Yolka gözəlləşir 🎄','Ho-ho-ho! Düz tapdın 🎅','Bir işıq da yandı 💡'],
  combo:['Kombo! İşıqlar daha parlaq yanır 🔥','Ardıcıl düz! Qartopu rəqs edir ☃️'],
  no:['Hmm, bu yolkaya yaraşmır 🤔','Bir də yoxla — bəzək səni gözləyir ❄️'],
  lost:['Bu bəzək qarın içinə düşdü… növbətini tutaq ☃️','Eybi yox, növbəti bəzək daha gözəl olacaq ❄️'],
  last:['Son söz — ulduzun vaxtıdır! ⭐'],hint:['Bir hərf məndən 🎁']};
let XT=null,XAC=null;
/* zınqırov səsi: bəzək asılanda */
function chime(hi){if(!S||!S.sound)return;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;XAC=XAC||new A();if(XAC.state==='suspended')XAC.resume();const t=XAC.currentTime;
  (hi?[1319,1568,1976,2637]:[1568,2093]).forEach((f,i)=>{const o=XAC.createOscillator(),g=XAC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.08);g.gain.exponentialRampToValueAtTime(.09,t+i*.08+.01);g.gain.exponentialRampToValueAtTime(.0001,t+i*.08+.9);o.connect(g).connect(XAC.destination);o.start(t+i*.08);o.stop(t+i*.08+1)})}catch(e){}}
function xtBuild(lv,rnd){rnd=rnd||Math.random;const P=gamePool(lv),seen=new Set(),out=[];
  const ok=w=>/^[a-z]{3,8}$/.test(w.en)&&w.az&&w.az.length<=28;
  const pool=shuffle(P.words.filter(ok),rnd);for(const w of pool){const k=w.en.toLowerCase();if(seen.has(k)||out.some(x=>x.az===w.az))continue;seen.add(k);out.push({en:k,az:w.az});if(out.length>=10)break}
  if(out.length<10)return null;
  const kinds=['pick','spell','pick','spell','spell','pick','spell','pick','spell','spell'];
  const AB='abcdefghiklmnoprstuwy';
  return out.map((w,i)=>{const k=kinds[i];if(k==='pick'){const d=shuffle(P.words.filter(x=>ok(x)&&x.en.toLowerCase()!==w.en&&x.az!==w.az),rnd).slice(0,3).map(x=>x.en.toLowerCase());
      return {...w,k,opts:shuffle([w.en,...d],rnd)}}
    const extra=w.en.length<=4?2:w.en.length<=6?2:1,ls=w.en.split('');for(let j=0;j<extra;j++)ls.push(AB[Math.floor(rnd()*AB.length)]);
    let t=shuffle(ls,rnd);for(let j=0;j<6&&t.slice(0,w.en.length).join('')===w.en;j++)t=shuffle(ls,rnd);return {...w,k,tiles:t}})}
function start(o){o=o||{};const lv=o.lv||S.lvl||'a1',R=xtBuild(lv,o.seed!=null?mulberry(o.seed>>>0):null);if(!R)return toast('Söz tapılmadı');
  const types=shuffle(TYPES.slice(),Math.random).slice(0,9),cols=shuffle(C.slice(),Math.random);
  XT={R,lv,i:0,score:0,correct:0,combo:0,done:false,o:Array(9).fill(null),plan:types.map((t,k)=>({t,c:cols[k%cols.length]})),star:false,gifts:0,lit:0,t0:0,tries:0,hint:false,timers:[],res:[]};
  if(typeof G!=='undefined')G=null;GACT=true;track('pgame','tree');gPrefetch(R.map(r=>r.en));location.hash='game';
  $('gBox').innerHTML=`<div class="gtop"><button class="xbtn" id="xtQ" aria-label="Oyundan çıx">×</button><div class="prog"><i id="gBar" style="width:0"></i></div><b class="gsc" id="gSc">0</b></div>
    <div class="xt"><div class="xtsc" id="xtSc"><div class="xtfl">${Array.from({length:18},(_,i)=>`<i style="left:${(i*37)%100}%;animation-duration:${5+(i%5)}s;animation-delay:${-(i*.7)}s;width:${3+i%3}px;height:${3+i%3}px"></i>`).join('')}</div>
    <span class="xtcnt" id="xtCnt">🎄 0 / 10</span><div id="xtT"></div><div class="xtend" id="xtEnd"></div>${SNOWMAN}<span class="gsay" id="cSay"></span></div>
    <div id="gQ"></div></div>`;
  $('xtQ').onclick=()=>{stop();location.hash='games'};drawTree();chrSay(pickL(SAY.start),'happy');
  document.addEventListener('keydown',onKey);later(show,700)}
function later(f,ms){const t=setTimeout(f,ms);if(XT)XT.timers.push(t);return t}
function stop(){if(!XT)return;XT.done=true;XT.timers.forEach(clearTimeout);document.removeEventListener('keydown',onKey);document.querySelectorAll('.xtfly').forEach(e=>e.remove())}
function drawTree(extra){if(!$('xtT'))return;const s={o:XT.o,star:XT.star,gifts:XT.gifts,lit:XT.lit,cur:XT.done?-1:XT.i>=9?9:XT.i,...(extra||{})};$('xtT').innerHTML=treeSVG(s);$('xtCnt').textContent=`🎄 ${XT.correct} / 10`}
function setCur(){const T=$('xtT');if(!T)return;T.querySelectorAll('.gh').forEach(g=>g.classList.toggle('cur',+g.dataset.s===(XT.i>=9?9:XT.i)))}
function show(){if(!XT||XT.done)return;if(XT.i>=XT.R.length)return finish();const r=XT.R[XT.i];XT.tries=0;XT.hint=false;XT.lock=false;XT.t0=performance.now();XT.typed=[];
  $('gBar').style.width=(XT.i/XT.R.length*100)+'%';setCur();const boss=XT.i===9;
  const head=`<div class="xk">${boss?'⭐ Son söz — ulduz':'Bəzək '+(XT.i+1)+' / 9'}</div><div class="xa">«${esc(r.az)}»<small>${r.k==='pick'?window.TLI.q+' hansıdır? Bəzəyi seç':window.TLI.q+' yaz — hərfləri yığ'}</small></div>`;
  const pv=XT.plan[Math.min(XT.i,8)],mini=boss?'star':pv.t,mc=pv.c;
  if(r.k==='pick'){$('gQ').innerHTML=`<div class="xtq">${head}<div class="xopts" lang="en">${r.opts.map((w,k)=>`<button data-k="${k}"><svg viewBox="-16 -22 32 40">${orn(boss?'star':k%2?'ball':pv.t,C[(k+XT.i)%C.length])}</svg><span>${esc(w)}</span></button>`).join('')}</div></div>`;
    $('gQ').querySelectorAll('.xopts button').forEach(b=>b.onclick=()=>pick(+b.dataset.k,b))}
  else{$('gQ').innerHTML=`<div class="xtq">${head}<div class="xslots" id="xS" lang="en">${r.en.split('').map(()=>'<i></i>').join('')}</div>
      <div class="xtiles" id="xTi" lang="en">${r.tiles.map((l,k)=>`<button data-k="${k}">${l}</button>`).join('')}</div>
      <div class="xtools"><button id="xBk">⌫ Sil</button><button id="xHi">💡 İpucu</button></div></div>`;
    $('xTi').querySelectorAll('button').forEach(b=>b.onclick=()=>tap(+b.dataset.k));$('xBk').onclick=back;$('xHi').onclick=hint}
  XT.mini={t:mini,c:mc}}
function onKey(e){if(!XT||XT.done||XT.lock||location.hash!=='#game')return;const r=XT.R[XT.i];if(!r)return;
  if(r.k==='pick'){const n=+e.key;if(n>=1&&n<=4){const b=$('gQ').querySelector(`.xopts button[data-k="${n-1}"]`);if(b&&!b.disabled)pick(n-1,b)}return}
  if(e.key==='Backspace'){e.preventDefault();back();return}const L=e.key.toLowerCase();if(!/^[a-z]$/.test(L))return;
  const k=r.tiles.findIndex((x,j)=>x===L&&!XT.typed.includes(j));if(k>=0)tap(k)}
function slotsPaint(){const S2=[...$('xS').children],r=XT.R[XT.i];S2.forEach((s,j)=>{const k=XT.typed[j];s.textContent=k!=null?r.tiles[k]:'';s.className=k!=null?(j<(XT.hintN||0)?'f h':'f'):''});
  [...$('xTi').children].forEach((b,k)=>b.classList.toggle('used',XT.typed.includes(k)))}
function tap(k){if(XT.lock||XT.typed.includes(k))return;const r=XT.R[XT.i];if(XT.typed.length>=r.en.length)return;XT.typed.push(k);slotsPaint();
  if(XT.typed.length===r.en.length){const w=XT.typed.map(j=>r.tiles[j]).join('');if(w===r.en)win($('xS'));else wrongSpell()}}
function back(){if(XT.lock||XT.typed.length<=(XT.hintN||0))return;XT.typed.pop();slotsPaint()}
function hint(){if(XT.lock)return;const r=XT.R[XT.i];/* düz prefiksə qədər sil, sonra növbəti düz hərfi qoy */
  let n=0;while(n<XT.typed.length&&r.tiles[XT.typed[n]]===r.en[n])n++;XT.typed=XT.typed.slice(0,n);if(n>=r.en.length)return;
  const k=r.tiles.findIndex((x,j)=>x===r.en[n]&&!XT.typed.includes(j));if(k<0)return;XT.typed.push(k);XT.hint=true;XT.hintN=XT.typed.length;slotsPaint();chrSay(pickL(SAY.hint),'happy');
  if(XT.typed.length===r.en.length)win($('xS'))}
function wrongSpell(){const r=XT.R[XT.i];XT.tries++;XT.combo=0;play('no');XT.lock=true;const S2=[...$('xS').children];
  let n=0;while(n<XT.typed.length&&r.tiles[XT.typed[n]]===r.en[n])n++;S2.forEach((s,j)=>j>=n&&s.classList.add('bad'));
  if(XT.tries>=3){chrSay(pickL(SAY.lost),'sad');later(()=>{S2.forEach((s,j)=>{s.textContent=r.en[j];s.className='ok'});lose()},700);return}
  chrSay(XT.tries===2?'Az qaldı! İpucu düyməsi də var 💡':pickL(SAY.no),'think');later(()=>{XT.typed=XT.typed.slice(0,n);XT.hintN=Math.min(XT.hintN||0,n);XT.lock=false;slotsPaint()},650)}
function pick(k,b){if(XT.lock)return;const r=XT.R[XT.i],w=r.opts[k];
  if(w===r.en){b.classList.add('ok');$('gQ').querySelectorAll('.xopts button').forEach(x=>x.disabled=true);return win(b.querySelector('svg'))}
  XT.tries++;XT.combo=0;play('no');b.classList.add('bad');b.disabled=true;
  if(XT.tries>=2){XT.lock=true;chrSay(pickL(SAY.lost),'sad');const right=[...$('gQ').querySelectorAll('.xopts button')].find(x=>x.querySelector('span').textContent===r.en);if(right)right.classList.add('ok');$('gQ').querySelectorAll('.xopts button').forEach(x=>x.disabled=true);later(lose,900);return}
  chrSay('Bu bəzək düşdü! Bir şansın da var 🤞','think')}
function pts(){const sec=(performance.now()-XT.t0)/1000,sp=Math.max(0,Math.round(60-Math.max(0,sec-4)*4));let p=100+sp;if(XT.tries)p=Math.round(p*.5);if(XT.hint)p=Math.round(p*.5);if(XT.combo>=3)p=Math.round(p*1.5);if(XT.i===9)p+=50;return p}
function win(fromEl){XT.lock=true;XT.res[XT.i]=1;XT.combo++;XT.correct++;const p=pts();XT.score+=p;$('gSc').textContent=XT.score;gFloat('+'+p);play('ok');
  const r=XT.R[XT.i];if(GAU[r.en]&&GAU[r.en].done||!__A.aiOn())speak([{text:r.en}]);
  chrSay(XT.i===8?pickL(SAY.last):XT.combo>=3&&XT.combo%3===0?pickL(SAY.combo):pickL(SAY.ok),'happy');
  const slot=XT.i>=9?9:XT.i,target=$('xtT').querySelector(`[data-s="${slot}"]`),boss=XT.i===9;
  fly(fromEl,target,boss?orn('star'):orn(XT.plan[slot].t,XT.plan[slot].c),()=>{if(!XT||XT.done)return;chime(boss);
    XT.lit=Math.min(1,XT.correct/10);
    if(boss){XT.star=true;drawTree({starNew:true})}else{XT.o[slot]=XT.plan[slot];drawTree();const g=$('xtT').querySelector(`.orn[data-s="${slot}"]`);if(g){g.classList.remove('idle');g.classList.add('hang');later(()=>{g.classList.remove('hang');g.classList.add('idle')},1500)}}
    if(XT.correct===4||XT.correct===8){XT.gifts++;drawTree();const gg=$('xtT').querySelector(`.gift[data-g="${XT.gifts-1}"]`);if(gg)gg.classList.add('on');gFloat('🎁')}
    later(next,boss?600:900)})}
function lose(){XT.lock=true;XT.combo=0;const slot=XT.i>=9?9:XT.i,gh=$('xtT').querySelector(`[data-s="${slot}"]`);if(gh)gh.classList.add('fall');later(next,1200)}
function next(){if(!XT||XT.done)return;XT.i++;XT.hintN=0;show()}
function fly(fromEl,toEl,inner,done){if(!fromEl||!toEl||matchMedia('(prefers-reduced-motion: reduce)').matches){done();return}
  const a=fromEl.getBoundingClientRect(),b=toEl.getBoundingClientRect(),el=document.createElement('div');
  el.innerHTML=`<svg class="xtfly" viewBox="-16 -22 32 40">${inner}</svg>`;const f=el.firstChild;document.body.appendChild(f);
  const x0=a.left+a.width/2-17,y0=a.top+a.height/2-20,x1=b.left+b.width/2-17,y1=b.top+b.height/2-14,mx=(x0+x1)/2+(x1>x0?-40:40),my=Math.min(y0,y1)-90;
  f.style.left='0';f.style.top='0';
  const an=f.animate([{transform:`translate(${x0}px,${y0}px) scale(1.4) rotate(0)`},{transform:`translate(${mx}px,${my}px) scale(1.6) rotate(200deg)`,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.95) rotate(360deg)`}],{duration:750,easing:'cubic-bezier(.45,.05,.35,1)'});
  an.onfinish=()=>{f.remove();done()};later(()=>{if(f.isConnected){f.remove();done()}},1400)}
function finish(){if(!XT||XT.done)return;XT.done=true;document.removeEventListener('keydown',onKey);$('gBar').style.width='100%';
  const all=XT.correct===10,good=XT.correct>=8;if(all){XT.score+=200;$('gSc').textContent=XT.score}
  if(XT.star){XT.lit=1;drawTree()}else drawTree();
  const g=GM();if(XT.correct>=(g.xtree&&g.xtree.n||0))g.xtree={o:XT.o,star:XT.star,gifts:XT.gifts,n:XT.correct};g.trees=(g.trees||0)+1;save();
  $('xtEnd').innerHTML=all?'🎆 Yolkan tam bəzəndi! +200':good?'✨ Yolka bəzəndi!':'🎄 Yolka hazırdır';$('xtEnd').classList.add('on');
  chrSay(all?'Möhtəşəm! Yeni ilin mübarək! 🎆':good?'Gözəl yolka! Yeni ildə də öyrənməyə davam ✨':'Hər bəzək bir sözdür. Yenə oynayaq? ☃️',good?'happy':'sad');
  if(all&&window.fireworks)fireworks(3000);
  const R=XT.R,host=document.createElement('div');host.id='xtRes';
  later2(()=>{if(location.hash!=='#game'||!$('gQ'))return;$('gQ').innerHTML='';$('gQ').appendChild(host);
    pgEnd('x',XT.score,XT.correct,10,'söz tapıldı',host);
    host.insertAdjacentHTML('afterbegin',`<div class="xtq" style="text-align:left;margin-bottom:10px"><div class="xk" style="text-align:center">Bu oyunun sözləri</div><p style="margin:6px 0 0;line-height:1.9" lang="en">${R.map((r,i)=>`<span class="xw ${XT.res[i]?'y':'n'}">${XT.res[i]?'✓':'✗'} <b>${r.en}</b> · ${esc(r.az)}</span>`).join(' ')}</p></div>`);
    const d=$('pgDuel');if(d)d.remove()},1600)}
function later2(f,ms){setTimeout(f,ms)}
function tileArt(){const g=typeof GM==='function'?GM():{},t=g.xtree||{o:[{t:'ball',c:'#e23b3b'},null,{t:'bell',c:'#ffc83d'},null,{t:'ball',c:'#2f7de1'},null,{t:'cane'},null,{t:'ball',c:'#9b59d0'}],star:true,gifts:1};
  return treeSVG({o:t.o,star:t.star,gifts:t.gifts,lit:t.star?1:.5},true)}
window.__tree={start,stop,xtBuild,treeSVG,tileArt,get XT(){return XT}};
})();
