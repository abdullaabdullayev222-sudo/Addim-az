// Addım — İspan dili kursu (Azərbaycan dilindən). Ortaq qurucu it/it-lib.js-dir (əvvəl yüklənir).
// Yığcam format → addIt formatı. Vahid id-ləri: sa1-u1, dərs: sa1-u1-l1.
(function () {
  const soon = (id, t) => [{ id, title: t + ' dərsləri hazırlanır', grammar: 'Tezliklə' }];
  window.COURSE.forEach(l => { l.units = l.id === 'a1' ? [] : soon('s' + l.id + '-soon', l.name); });
  const pairs = s => s.split('|').map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; });
  window.addEs = function (lv, units) {
    const L = window.COURSE.find(l => l.id === lv); L.units = L.units.filter(u => u.lessons);
    const base = L.units.length;
    window.addIt(lv, units.map(([title, gram, lessons], i) => { const uid = 's' + lv + '-u' + (base + i + 1);
      return [uid, [title, gram], lessons.map(([t, rt, rb, w, s, ...qs], j) => [uid + '-l' + (j + 1), t, rt ? [rt, rb] : null, pairs(w), pairs(s), qs.map(q => q.split('|'))])]; }));
  };
})();
