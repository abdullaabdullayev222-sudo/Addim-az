/* Addım — cavabdan sonrakı qrammatika izahının ortaq hissəsi (italyan, ispan). R: [[açar, test(s), qısa, geniş]…]
   Mətn testdən əvvəl normallaşır: á → a_, é → e_, ñ → n_ … */
window.makeGram = function (R) {
  const A = () => window.__A, P = () => !!(A() && A().isPrem()), E = s => A().esc(String(s == null ? '' : s));
  const fmt = s => E(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/«(.+?)»/g, '<b lang="${window.TL}">«$1»</b>');
  function notes(sent, n, full) {
    const s = ' ' + String(sent || '').toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?¿¡;:«»"()]/g, ' ').replace(/\s+/g, ' ').replace(/[àáèéìíòóùúñü]/g, c => ({ 'à': 'a_', 'á': 'a_', 'è': 'e_', 'é': 'e_', 'ì': 'i_', 'í': 'i_', 'ú': 'u_', 'ñ': 'n_', 'ü': 'u', 'ò': 'o_', 'ó': 'o_', 'ù': 'u_' })[c]) + ' ';
    const out = [];
    for (const r of R) { if (out.length >= n) break; let hit = false; try { hit = r[1](s) } catch (e) {} if (hit) out.push({ k: r[0], t: full ? r[3] : r[2] }); }
    return out;
  }
  function ruleOf(x) { if (!x || !x.items) return null; const l = x.items.find((it, i) => i > 0 && it.t === 'learn' && it.body && it.title && !/^Yeni sözlər/.test(it.title)); return l ? { t: l.title, b: l.body } : null; }
  function sentOf(it, right) { if (!it) return ''; if (it.t === 'mc') { const r = String(right || ''); return /[əğışçöü]/i.test(r) ? '' : r; } return it.en || String(right || ''); }
  function fb(it, ok, right, box) {
    if (!box || !it || it.t === 'learn') return;
    const full = P(); if (!full && ok) return;
    const L = A().LS, x = L && L.a && L.a.x, rule = ruleOf(x);
    const ns = notes(sentOf(it, right), full ? 3 : 1, full);
    let h = '';
    if (full && ok && it.e) h += `<p>${fmt(it.e)}</p>`;
    h += ns.map(n => `<p><span class="gm">•</span> ${fmt(n.t)}</p>`).join('');
    if (full && rule && (!ns.length || !ok)) h += `<p><span class="gm">•</span> Bu dərsin qaydası — <b>${E(rule.t)}</b>: ${fmt(rule.b)}</p>`;
    else if (!full && rule && !ns.length) h += `<p><span class="gm">•</span> <b>${E(rule.t)}</b>: ${fmt(String(rule.b).split(/(?<=[.!?])\s/)[0])}</p>`;
    if (!h) return;
    if (!full) h += `<p style="margin-top:6px;font-size:13px;color:#7a5a12">👑 Premium-da hər cavabdan sonra geniş izah, nümunələr və dərsin qaydası görünür.</p>`;
    const el = document.createElement('div'); el.className = 'grfb';
    el.innerHTML = `<small>📘 Qrammatika${full ? '' : ' · qısa'}</small>` + h;
    const btn = box.querySelector('#lNext'); box.insertBefore(el, btn || null);
  }
  return { notes, fb, ruleOf };
};
