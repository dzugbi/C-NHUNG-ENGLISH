// Giup app chay khi mat mang. Moi lan sua app thi tang so phien ban.
const CACHE = 'vo-tieng-anh-3';
const FILES = ['./', 'index.html', 'style.css', 'fonts.css', 'PatrickHand.ttf', 'hinh-cute.js', 'hinh.js', 'bai-hoc.js', 'data.js', 'app.js', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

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
