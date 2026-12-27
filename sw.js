/* Kingdom — çevrimdışı önbellek (PWA) */
const CACHE = 'kingdom-v5.0.1';
const FILES = ['./', 'index.html', 'three.min.js', 'assets4.js', 'assets5.js', 'assets6.js', 'assets7.js', 'sounds.js', 'gfx.js', 'kr4.js', 'world4.js', 'game5.js', 'online.js', 'lang-en.js', 'manifest.webmanifest',
  'icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Önce ağ (güncel sürüm), ağ yoksa önbellek
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
