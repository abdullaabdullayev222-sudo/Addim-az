// Addım — İtalyan dili kursu (Azərbaycan dilindən). Ortaq qurucu.
// Tətbiq «en» sahəsini öyrənilən dilin mətni kimi işlədir — burada orada italyanca mətn durur.
// Dərs formatı: [id, başlıq, [qayda başlığı, izah] | null, sözlər [[it, az]...], cümlələr [[it, az]...], əlavə suallar [[sual, DÜZGÜN, səhv, səhv, səhv?, izah]...]]
// Cümlələrin ilk 4-ü dərsin əsas tapşırıqlarına, qalanları dairənin əlavə nümunələrinə (EX_MORE) gedir.
window.COURSE = [
  { id:'a1', name:'A1', title:'Başlanğıc', color:'#16956a', units:[] },
  { id:'a2', name:'A2', title:'Elementar', color:'#2f7de1', units:[] },
  { id:'b1', name:'B1', title:'Orta', color:'#7b56d6', units:[] },
  { id:'b2', name:'B2', title:'Orta-yuxarı', color:'#d6567b', units:[] },
  { id:'c1', name:'C1', title:'İrəli', color:'#b8791a', units:[{ id:'ic1-soon', title:'C1 dərsləri hazırlanır', grammar:'Tezliklə' }] }
];
window.PLACEMENT = [];
window.VIDEOS = {};
window.EX_MORE = {};
window.MORE_SENT = {};
window.addIt = function (levelId, UNITS) {
  const pick = (arr, n, not) => arr.filter(x => !not.includes(x)).slice(0, n);
  const lower = s => s.toLowerCase();
  function build([id, title, note, words, sents, qs]) {
    const items = [];
    items.push({ t: 'learn', title: note ? 'Yeni sözlər və ifadələr' : title, body: 'Hər birinə toxun, dinlə və ucadan təkrar et. Sonra onları cümlələrdə görəcəksən.', ex: words });
    if (note) items.push({ t: 'learn', title: note[0], body: note[1], ex: sents.slice(0, 3) });
    const W = words.map(w => w[0]), A = words.map(w => w[1]);
    [0, 2].forEach(i => { if (words[i]) items.push({ t: 'mc', q: '«' + A[i] + '» ' + window.TLI.q + ' necədir?', o: [W[i]].concat(pick(W, 3, [W[i]])), e: W[i] + ' — ' + A[i] + '.' }); });
    if (words[4]) items.push({ t: 'mc', q: '«' + W[4] + '» nə deməkdir?', o: [A[4]].concat(pick(A, 3, [A[4]])), e: W[4] + ' — ' + A[4] + '.' });
    (qs || []).forEach(q => items.push({ t: 'mc', q: q[0], o: q.slice(1, -1), e: q[q.length - 1] }));
    const S = sents.map(s => s[0]);
    const extras = s => { const t = new Set(s.toLowerCase().replace(/[.,!?¿¡]/g, '').split(/\s+/)); return W.map(lower).filter(w => !w.includes(' ') && !w.includes("'") && !t.has(w)).slice(0, 2); };
    items.push({ t: 'listen', en: S[0], az: sents[0][1], o: [S[0]].concat(pick(S.slice(0, 4), 2, [S[0]])) });
    items.push({ t: 'order', az: sents[1][1], en: S[1], extra: extras(S[1]) });
    items.push({ t: 'listen', en: S[2], az: sents[2][1], o: [S[2]].concat(pick(S.slice(0, 4), 2, [S[2]])) });
    items.push({ t: 'dict', en: S[3], az: sents[3][1], extra: extras(S[3]) });
    items.push({ t: 'speak', en: S[2], az: sents[2][1] });
    if (sents.length > 4) window.EX_MORE[id] = sents.slice(4);
    return { id, title, items };
  }
  const L = (window.COURSE || []).find(l => l.id === levelId); if (!L) return;
  for (const [uid, meta, lessons] of UNITS) {
    let u = L.units.find(x => x.id === uid);
    if (!u) { u = { id: uid, title: meta[0], grammar: meta[1], lessons: [] }; L.units.push(u); }
    const built = lessons.map(build);
    const at = u.lessons.findIndex(l => l.review);
    u.lessons.splice(at < 0 ? u.lessons.length : at, 0, ...built.filter(b => !u.lessons.some(l => l.id === b.id)));
    if (!u.lessons.some(l => l.review)) u.lessons.push({ id: uid + '-rev', title: 'Bölmə təkrarı', review: 1, items: [] });
  }
};
