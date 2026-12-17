/* Addım — emojilər hər cihazda eyni, iti, «yumşaq 3D» görünsün deyə Microsoft Fluent Emoji 3D şəkilləri ilə göstərilir (MIT lisenziyası).
   Mətn olduğu kimi qalır: <img alt="⚡"> — kopyalananda emoji kimi kopyalanır. Dərs cavabları və tərcümə edilən mətnlər toxunulmur. */
(function(){
let Q=new Set(),raf=0;
const K=new Set(["1f195","1f30d", "1f310", "1f31f", "1f331", "1f333", "1f33b", "1f34e", "1f355", "1f366", "1f372", "1f37d", "1f37f", "1f381", "1f382", "1f384", "1f385", "1f386", "1f389", "1f392", "1f393", "1f397", "1f399", "1f39f", "1f3a4", "1f3a7", "1f3a9", "1f3ab", "1f3ac", "1f3ad", "1f3ae", "1f3af", "1f3b5", "1f3b8", "1f3c3", "1f3c6", "1f3cb", "1f3d6", "1f3d9", "1f3da", "1f3db", "1f3e0", "1f3e2", "1f3e5", "1f3e6", "1f3e8", "1f3eb", "1f3f9", "1f431", "1f436", "1f43e", "1f440", "1f442", "1f447", "1f449", "1f44b", "1f44f", "1f451", "1f454", "1f455", "1f45f", "1f465", "1f466", "1f467", "1f468", "1f468-200d-1f33e", "1f468-200d-1f3eb", "1f468-200d-1f4bc", "1f468-200d-2695", "1f469", "1f469-200d-1f373", "1f469-200d-1f3eb", "1f469-200d-1f4bc", "1f469-200d-1f52c", "1f469-200d-2695", "1f470", "1f474", "1f475", "1f477", "1f481", "1f483", "1f487", "1f488", "1f48a", "1f48d", "1f496", "1f49b", "1f4a1", "1f4a3", "1f4aa", "1f4ac", "1f4b0", "1f4bb", "1f4bc", "1f4c5", "1f4c8", "1f4c9", "1f4ca", "1f4cb", "1f4d6", "1f4d8", "1f4da", "1f4dc", "1f4dd", "1f4de", "1f4e2", "1f4e4", "1f4e6", "1f4e8", "1f4ee", "1f4f0", "1f4f1", "1f500", "1f501", "1f504", "1f50a", "1f50d", "1f511", "1f512", "1f514", "1f517", "1f525", "1f527", "1f52d", "1f570", "1f575", "1f5e3", "1f5fa", "1f602", "1f604", "1f605", "1f606", "1f609", "1f60a", "1f60d", "1f60e", "1f60f", "1f610", "1f612", "1f613", "1f614", "1f615", "1f61c", "1f61f", "1f620", "1f622", "1f624", "1f629", "1f62c", "1f62e-200d-1f4a8", "1f633", "1f634", "1f63c", "1f642", "1f643", "1f644", "1f64b", "1f64f", "1f680", "1f686", "1f68c", "1f694", "1f695", "1f697", "1f699", "1f69a", "1f6ce", "1f6cf", "1f6d2", "1f6e0", "1f6f5", "1f90f", "1f912", "1f914", "1f916", "1f917", "1f91d", "1f91e", "1f928", "1f92b", "1f932", "1f942", "1f948", "1f949", "1f950", "1f957", "1f96a", "1f972", "1f977", "1f989", "1f998", "1f9b7", "1f9d0", "1f9d1", "1f9d1-200d-1f373", "1f9d1-200d-1f393", "1f9d1-200d-1f3eb", "1f9d1-200d-1f4bb", "1f9d1-200d-1f4bc", "1f9d1-200d-1f527", "1f9d1-200d-1f52c", "1f9d1-200d-2695", "1f9d1-200d-2696", "1f9d1-200d-2708", "1f9d2", "1f9d4", "1f9e0", "1f9ed", "1f9f3", "1f9f8", "1f9f9", "1f9fe", "1fa7a", "1fa84", "1fae0", "231b", "23f0", "23f3", "2600", "2603", "2615", "267b", "2694", "2696", "26a0", "26a1", "26bd", "2705", "2708", "270d", "2728", "2744", "274c", "2764", "2b50"]);
const RE=/(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D(?:\p{Extended_Pictographic})(?:\uFE0F|\p{Emoji_Modifier})?)*/gu;
const hex=e=>[...e].filter(c=>c!=='\uFE0F').map(c=>c.codePointAt(0).toString(16)).join('-');
const SKIP='script,style,textarea,input,select,option,code,svg,title,[contenteditable],[data-noem],.noem,.opt,.opts,.chip,.gtile,.gtiles,.extab,.wgrid,.whints,.wh,.dsent,.xopts,.xtiles,.xslots,.tkopts,.tkans,#oBank,#oAns';
const ORIG=new WeakMap();
function img(e){const h=hex(e);if(!K.has(h))return null;const i=document.createElement('img');i.className='em';i.alt=e;i.draggable=false;i.decoding='async';i.src='/e/'+h+'.webp';return i}
function doText(n){const s=n.data;if(!s||s.length>2000)return;RE.lastIndex=0;if(!RE.test(s))return;RE.lastIndex=0;
  const p=n.parentElement;if(!p||p.closest(SKIP))return;
  let m,last=0,f=null;
  while((m=RE.exec(s))){const el=img(m[0]);if(!el)continue;f=f||document.createDocumentFragment();if(m.index>last)f.appendChild(document.createTextNode(s.slice(last,m.index)));f.appendChild(el);last=m.index+m[0].length}
  if(!f)return;if(last<s.length)f.appendChild(document.createTextNode(s.slice(last)));
  // orijinal mətn düyünü saxlanır: dil dəyişəndə geri qaytarılır ki, tərcümə bütöv cümləni görsün
  const sp=document.createElement('e-w');sp.appendChild(f);ORIG.set(sp,n);n.replaceWith(sp)}
function unwrap(){document.querySelectorAll('e-w').forEach(sp=>{const n=ORIG.get(sp);if(n)sp.replaceWith(n)})}
function walk(root){if(!root)return;if(root.nodeType===3){doText(root);return}if(root.nodeType!==1||root.closest&&root.closest(SKIP))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:x=>x.nodeType===1?(x.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_SKIP):NodeFilter.FILTER_ACCEPT});
  const L=[];let n;while((n=w.nextNode()))L.push(n);L.forEach(doText)}
// tərcümə (i18n) mikrotapşırıqda işləyir; emojilər ondan sonra, növbəti kadrda dəyişdirilir
const ready=()=>!(window.I18N&&I18N.lang==='en'&&!window.I18N_EN);
function flush(){raf=0;if(!ready()){raf=setTimeout(flush,120);return}const q=[...Q];Q.clear();q.forEach(x=>{if(x.isConnected)walk(x)})}
function start(){Q.add(document.body);flush();new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')Q.add(m.target);else m.addedNodes.forEach(x=>Q.add(x))}if(!raf)raf=requestAnimationFrame(flush)}).observe(document.body,{childList:true,subtree:true,characterData:true})}
addEventListener('langchange',()=>requestAnimationFrame(()=>walk(document.body)));
window.EMOJI={walk,img,unwrap,has:e=>K.has(hex(e))};
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
