// Giup app chay khi mat mang. Moi lan sua app thi tang so phien ban.
const CACHE = 'vo-tieng-anh-5';
const FILES = ['./', 'index.html', 'style.css', 'fonts.css', 'PatrickHand.ttf', 'hinh-cute.js', 'hinh.js', 'tranh.js', 'bai-hoc.js', 'bai-doc.js', 'nghe-be.js', 'data.js', 'app.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  ...[0, 1, 2, 3, 4, 5].map(i => `tranh/h${i}.webp`), ...['hello', ...Array.from({ length: 15 }, (_, i) => 'u' + (i + 1))].map(u => `tranh/t-${u}.webp`)];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vo-tieng-anh-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
