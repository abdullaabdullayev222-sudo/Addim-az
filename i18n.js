/* Addım — interfeys dili: Azərbaycanca (standart) və ya English.
   İş prinsipi: tətbiqin özü Azərbaycan dilində çəkilir; EN seçiləndə görünən mətn düyünləri lüğətlə (i18n-en.js) ingiliscəyə çevrilir.
   Rəqəmlər avtomatik nəzərə alınır: «Bu gün 2/5 oyun» → açar «Bu gün #/# oyun».
   Dərsin özü (tapşırıqlar, Azərbaycan dilindəki cümlələr) tərcümə olunmur — onlar öyrənmə materialıdır.
   İzahlar (qrammatika, cavab izahı) EN rejimində ingiliscə + «Azərbaycanca» düyməsi ilə göstərilir. */
(function(){
const KEY='addim-lang';
const get=()=>{if(window.TL&&window.TL!=='en')return 'az';try{return localStorage.getItem(KEY)==='en'?'en':'az'}catch(e){return 'az'}};
let LANG=get();
const D=()=>window.I18N_EN||{};
const NUM=/\d+(?:[.,]\d+)?/g;
const SUF=/#-(?:nc[iıuü]|c[iıuü]|[iıuüəa]|d[aə]n?|d[aə]k|[iıuü]n)(?=[\s.,!?)»]|$)/g;
let PC=null;const pats=()=>{if(!PC)PC=(window.I18N_EN_P||[]).map(([r,v,t])=>[new RegExp(r),v,t]);return PC};
const ord=s=>s.replace(/\b(\d+)th\b/g,(m,n)=>{const x=+n%100,y=+n%10;return n+(x>10&&x<14?'th':y===1?'st':y===2?'nd':y===3?'rd':'th')});
function fill(v,nums,ws,dp){let i=0,j=0;return ord(v.replace(/[#*]/g,c=>{if(c==='#')return nums[i++]??'#';const w=ws[j++]??'';return (dp<2&&w&&lookup(w.trim(),dp+1))||w}))}
const done=new Set();          // tərcümə olunmuş mətn düyünləri
const ATTR=['placeholder','title','aria-label'];
const SKIP='script,style,textarea,code,[data-noi18n],[lang="en"]:not(html),.noi18n,.opt,.opts,.chip,.gtile,.gtiles,.extab,.wgrid,.whints,.wh,.dsent,.xopts,.xtiles,.xslots,.tkopts,.tkbub,.tkans,.tkaz,#oBank,#oAns,.grt,.grfb,.grlock .chips';
function lookup(t,dp){dp=dp||0;const d=D();if(d[t]!=null)return d[t];
  const nums=t.match(NUM)||[],k=t.replace(NUM,'#').replace(SUF,'#-');
  if(k!==t&&d[k]!=null)return fill(d[k],nums,[],dp);
  const X=window.I18N_EX;if(X&&X[t]!=null)return X[t];
  for(const [re,v,ty] of pats()){const m=t.match(re);if(!m)continue;const ns=[],ws=[];[...ty].forEach((c,i)=>(c==='n'?ns:ws).push(m[i+1]));return fill(v,ns,ws,dp)}
  /* emoji şəkillə əvəz olunanda mətn hissələrə bölünür: açarları emojisiz də axtar */
  const d2=D2();if(d2[t]!=null)return d2[t];if(k!==t&&d2[k]!=null)return fill(d2[k],nums,[],dp);
  return null}
const EMO=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*\uFE0F?/gu;
let _d2=null,_d2src=null;function D2(){const d=D();if(_d2&&_d2src===d)return _d2;_d2={};_d2src=d;
  for(const k in d){if(!EMO.test(k)){EMO.lastIndex=0;continue}EMO.lastIndex=0;const a=k.replace(EMO,'').trim().replace(/\s+/g,' ');if(a&&_d2[a]==null)_d2[a]=String(d[k]).replace(EMO,'').trim().replace(/\s+/g,' ')}
  return _d2}
function tr(s){const t=s.trim();if(!t||t.length>600)return null;const r=lookup(t);return r==null?null:s.replace(t,r)}
function skip(el){return !el||el.closest&&el.closest(SKIP)}
function doText(n){if(n.__az!=null&&n.data===n.__en)return;const src=n.data;const r=tr(src);if(r==null)return;n.__az=src;n.__en=r;n.data=r;done.add(n)}
function doAttrs(el){for(const a of ATTR){const v=el.getAttribute&&el.getAttribute(a);if(!v)continue;const k='__az_'+a;if(el[k]!=null&&v===el['__en_'+a])continue;const r=tr(v);if(r!=null){el[k]=v;el['__en_'+a]=r;el.setAttribute(a,r);done.add(el)}}}
function walk(root){if(LANG!=='en'||!root)return;
  if(root.nodeType===3){if(!skip(root.parentElement))doText(root);return}
  if(root.nodeType!==1||skip(root))return;doAttrs(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:n=>n.nodeType===1?(n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP):NodeFilter.FILTER_ACCEPT});
  root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(e=>{if(!skip(e))doAttrs(e)});
  let n;while((n=w.nextNode()))doText(n)}
function restore(){done.forEach(n=>{if(n.nodeType===3){if(n.__az!=null&&n.data===n.__en)n.data=n.__az;n.__az=null}else for(const a of ATTR){const k='__az_'+a;if(n[k]!=null){if(n.getAttribute(a)===n['__en_'+a])n.setAttribute(a,n[k]);n[k]=null}}});done.clear()}
let mo=null,queued=new Set(),raf=0;
function flush(){raf=0;const q=[...queued];queued.clear();q.forEach(walk);/* boşalmış düyünləri unut */if(done.size>4000)done.forEach(n=>{if(!n.isConnected)done.delete(n)})}
function observe(){if(mo)return;mo=new MutationObserver(ms=>{if(LANG!=='en')return;for(const m of ms){if(m.type==='characterData')queued.add(m.target);else if(m.type==='attributes')queued.add(m.target);else m.addedNodes.forEach(x=>queued.add(x))}
    if(!raf)raf=requestAnimationFrame(flush);/* sinxron göstərmə üçün mikrotapşırıqda da */Promise.resolve().then(()=>{if(queued.size){cancelAnimationFrame(raf);flush()}})});
  mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR})}
function setLang(l){if(window.EMOJI)EMOJI.unwrap();LANG=l==='en'?'en':'az';try{localStorage.setItem(KEY,LANG)}catch(e){}document.documentElement.setAttribute('data-ui',LANG);document.documentElement.lang=LANG;
  if(LANG==='en'){ensure().then(()=>{if(LANG==='en')walk(document.body);window.dispatchEvent(new CustomEvent('langchange',{detail:LANG}))})}else{restore();window.dispatchEvent(new CustomEvent('langchange',{detail:LANG}))}drawBtn()}
/* ---------- düymə: başlıqda ---------- */
function drawBtn(){let b=document.getElementById('langBtn');const host=document.querySelector('header.top .pills');if(!host)return;
  if(!b){b=document.createElement('button');b.id='langBtn';b.className='pill lang';b.setAttribute('data-noi18n','');host.insertBefore(b,document.getElementById('hdAv'));
    b.onclick=()=>{setLang(LANG==='en'?'az':'en');try{window.__A&&__A.play&&__A.play('tap')}catch(e){}}}
  if(window.TL&&window.TL!=='en'){b.innerHTML=(window.FLAG&&window.FLAG[window.TL]||'')+'<b>'+window.TL.toUpperCase()+'</b>';b.classList.add('tlpill');b.onclick=()=>{try{window.__A&&__A.play&&__A.play('tap')}catch(e){}window.tlSheet&&window.tlSheet()};b.setAttribute('aria-label','Öyrəndiyin dil: '+(window.TLI&&window.TLI.n));return}
  b.innerHTML=`<img class="pi3" src="/e/1f310.webp" alt="" style="width:20px;height:20px"><b>${LANG==='en'?'EN':'AZ'}</b>`;
  b.setAttribute('aria-label',LANG==='en'?'Language: English — switch to Azerbaijani':'Dil: Azərbaycanca — ingiliscəyə keç')}
/* ---------- izahlar üçün: EN mətn + «Azərbaycanca» düyməsi ---------- */
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ex(az){const t=String(az||'').trim();if(LANG!=='en'||!t)return null;const m=window.I18N_EX||{};return m[t]||lookup(t)}
/* lüğət yalnız EN seçiləndə yüklənir (AZ istifadəçiləri üçün əlavə yük yoxdur) */
let loading=null;function ensure(){if(window.I18N_EN)return Promise.resolve();if(loading)return loading;loading=new Promise(res=>{const s=document.createElement('script');s.src='i18n-en.js';s.onload=()=>{PC=null;res()};s.onerror=()=>{loading=null;res()};document.head.appendChild(s)});return loading}
/* html: Azərbaycan mətni (escape olunmuş HTML); qaytarır: EN rejimində ingiliscə + gizli Azərbaycan variantı */
function dualHTML(azHTML,enHTML){if(LANG!=='en'||!enHTML)return azHTML;
  return `<span class="dl" data-noi18n><span class="dlen" lang="en">${enHTML}</span><button type="button" class="dlb" onclick="this.parentNode.classList.toggle('az');event.stopPropagation()"><span class="o">🇦🇿 Azərbaycanca</span><span class="c">🇬🇧 English</span></button><span class="dlaz" lang="az">${azHTML}</span></span>`}
function dual(az){const en=ex(az);return dualHTML(esc(az),en?esc(en):null)}
if(!document.getElementById('i18nCss')){const st=document.createElement('style');st.id='i18nCss';st.textContent=`
.pill.lang{display:inline-flex;align-items:center;gap:3px;padding:0 8px;height:34px;border-radius:999px;border:2px solid #e6e1fa;background:#fff;font:900 12px/1 inherit;cursor:pointer;color:#5a3bb5;flex:0 0 auto}.pill.lang b{font-weight:900}
.dl{display:block}.dl .dlaz{display:none}.dl.az .dlaz{display:block;margin-top:6px;padding-top:6px;border-top:1px dashed #0002}.dl.az .dlen{opacity:.75}
.dlb{display:inline-flex;margin-top:6px;border:0;background:#0000000d;color:inherit;border-radius:999px;padding:4px 10px;font:800 12px inherit;cursor:pointer}
.dlb .c{display:none}.dl.az .dlb .o{display:none}.dl.az .dlb .c{display:inline}
@media (max-width:430px){header.top{padding-left:12px;padding-right:12px;gap:6px}header.top .pills{gap:5px}header.top .pill{padding-left:7px;padding-right:7px}.pill.lang{padding:0 6px}}
@media (max-width:440px){header.top .logo span{display:none}}
@media (max-width:370px){header.top .logo span{display:none}}
`;document.head.appendChild(st)}
window.I18N={ensure,get lang(){return LANG},set:setLang,tr:t=>LANG==='en'?(lookup(String(t).trim())??t):t,ex,dual,dualHTML,walk,refresh:()=>{if(LANG==='en')walk(document.body)}};
function boot(){document.documentElement.setAttribute('data-ui',LANG);document.documentElement.lang=LANG;drawBtn();observe();if(LANG==='en')ensure().then(()=>walk(document.body))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
