// Addım service worker: tətbiqi oflayn işlədir
const CACHE = 'addim-v97';
const AUDIO = 'addim-audio-v2';
const EMO = 'addim-emoji-v1';
const INFLIGHT = new Map();
const FILES = ['./', './index.html', './course.js', './course-extra.js', './a1-more.js', './a1-examples.js', './examples-more.js', './sent-a1.js', './sent-a2.js', './sent-b1.js', './sent-b2.js', './sent-c1.js', './more-lib.js', './more-a2.js', './more-a2b.js', './more-b1.js', './more-b1b.js', './more-b2.js', './more-b2b.js', './more-c1a.js', './more-c1b.js', './more-c1c.js', './practice.js', './practice-more.js', './practice-c1.js', './gram-lib.js', './gloss-en.js', './gloss-it.js', './gloss-es.js', './es/es-lib.js', './es/es-gram.js', './es/a1.js', './es/a1b.js', './es/a2.js', './es/a2b.js', './es/b1.js', './es/b1b.js', './es/practice.js', './it/it-lib.js', './it/it-gram.js', './it/a1.js', './it/a1b.js', './it/a2.js', './it/a2b.js', './it/b1.js', './it/b1b.js', './it/b2.js', './it/b2b.js', './it/practice.js', './avatars.js', './config.js', './games.js', './social.js', './pgames.js', './talk.js', './talkgame.js', './tree.js', './grammar.js', './gramui.js', './i18n.js', './emoji.js', './e/26a1.webp', './e/2b50.webp', './e/1f310.webp', './e/1f3e0.webp', './e/1f4da.webp', './e/1f3ae.webp', './e/1f3c6.webp', './e/1f3af.webp', './i18n-en.js', './xmas.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== AUDIO && k !== EMO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Əvvəl şəbəkə (yeni versiya üçün), alınmasa yaddaşdakı nüsxə. Liqa API-si heç vaxt keşlənmir.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Təbii səs faylları: əvvəl yaddaş (dəyişmir), yoxdursa şəbəkə — internetsiz də işləsin
  if (url.pathname === '/api/tts') {
    // Eyni səs faylı üçün eyni anda iki sorğu getməsin (önyükləmə + düymə)
    e.respondWith(caches.open(AUDIO).then(c => c.match(e.request.url).then(m => {
      if (m) return m;
      let p = INFLIGHT.get(e.request.url);
      if (!p) { p = fetch(e.request.url).then(r => { if (r.ok) return c.put(e.request.url, r.clone()).then(() => r); return r; }).finally(() => INFLIGHT.delete(e.request.url)); INFLIGHT.set(e.request.url, p); }
      return p.then(r => r.clone());
    })));
    return;
  }
  if (url.pathname.startsWith('/api/')) return;
  // 3D emoji şəkilləri dəyişmir: əvvəl yaddaş
  if (url.pathname.startsWith('/e/')) {
    e.respondWith(caches.open(EMO).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && url.origin === location.origin) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request).then(m => m || caches.match('./index.html')))
  );
});

// Bildirişlər: gündəlik xatırlatma
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || '⚡ Addım', {
    body: d.body || 'Bu gün bir dərs keç — şimşəyin sönməsin.',
    icon: './icon-192.png', badge: './icon-192.png', tag: d.tag || 'daily', renotify: true,
    data: { url: d.url || './#home' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#home', self.location.href).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.startsWith(self.location.origin)) { c.navigate ? c.navigate(url) : 0; return c.focus(); }
    return clients.openWindow(url);
  }));
});
