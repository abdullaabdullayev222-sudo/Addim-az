/* Addım — Yeni il mövsümü (1 dekabr – 15 yanvar): yağan qar və şimşəyin Şaxta baba papağı.
   Bayram sözləri index.html-də (BOLT_TALK / WALK_TALK) əlavə olunur. Qar profildə söndürülə bilər (S.snow===false). */
(function () {
  if (!window.isXmas || !window.isXmas()) return;
  document.documentElement.classList.add('xmas');

  /* ---------- şimşəyin papağı ---------- */
  const HAT = `<g class="xhat"><g transform="rotate(16 74 4)">
    <path d="M52 8Q56-24 84-22q17 2 22 17l-9 3q-3-9-11-10q6 8 9 20z" fill="#e0262f" stroke="#9f1239" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M60 2Q64-14 80-16" stroke="#ff7a85" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle class="xpom" cx="104" cy="0" r="7" fill="#fff" stroke="#dfe5ee" stroke-width="2"/>
    <rect x="47" y="3" width="50" height="11" rx="5.5" fill="#fff" stroke="#dfe5ee" stroke-width="2"/></g></g>`;
  const VB = '-10 -30 148 158';
  function hat(svg) {
    if (!svg || svg.querySelector('.xhat')) return;
    const body = svg.querySelector('path[d^="M76 6L26 72"]'); if (!body) return;
    // papaq şimşəyin üstündə; Premium tacı mövsümdə papağa yer verir
    const cr = svg.querySelector('.acc > g[transform^="rotate(14"]'); if (cr) cr.style.display = 'none';
    (svg.querySelector('.wb') || svg).insertAdjacentHTML('beforeend', HAT);
    svg.setAttribute('viewBox', VB);
  }
  function hats() { ['bigBolt'].forEach(id => hat(document.getElementById(id))); const w = document.querySelector('#walker svg.bolt'); hat(w); }
  window.xmasHat = hat; window.xmasVB = VB;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hats); else hats();

  /* ---------- yağan qar ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'); cv.id = 'snow'; cv.setAttribute('aria-hidden', 'true');
  let ctx, W = 0, H = 0, F = [], raf = 0, last = 0;
  const on = () => { try { return !(typeof S !== 'undefined' && S && S.snow === false); } catch (e) { return true; } };
  const quiet = () => /^#(lesson|quiz|game)/.test(location.hash);   // dərs və oyun zamanı qar dayanır — diqqət yayınmasın
  function size() { const d = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  function mk(top) { const r = 1.2 + Math.random() * 2.8; return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r, v: .35 + r * .22, w: Math.random() * 6.28, s: .4 + Math.random() * .9, o: .45 + Math.random() * .5 }; }
  function frame(t) {
    raf = requestAnimationFrame(frame); const dt = Math.min(50, t - (last || t)); last = t;
    ctx.clearRect(0, 0, W, H); if (quiet()) return;
    for (const f of F) {
      f.y += f.v * dt / 16; f.w += .012 * dt / 16 * f.s; f.x += Math.sin(f.w) * .35;
      if (f.y > H + 8) { Object.assign(f, mk(true)); }
      ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
  }
  function start() {
    if (raf || reduce || !on()) return;
    if (!cv.isConnected) document.body.appendChild(cv);
    ctx = ctx || cv.getContext('2d'); size(); ctx.fillStyle = '#c9ddff'; ctx.shadowColor = 'rgba(70,100,170,.45)'; ctx.shadowBlur = 2;
    const n = Math.round(Math.min(70, Math.max(28, W * H / 16000))); F = Array.from({ length: n }, () => mk(false)); last = 0; raf = requestAnimationFrame(frame);
    cv.style.display = '';
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; if (ctx) ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; }
  window.xmasSnow = v => { if (v === false) stop(); else start(); };
  addEventListener('resize', () => { if (raf) size(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (on()) start(); });
  const go = () => setTimeout(start, 600);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
