/* Works offline once opened. Network first, so updates show up straight away. */
const V = 'first-fiddle-2';
const FILES = ['./', 'css/app.css', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', ...['music', 'songs', 'capture', 'art', 'audio', 'add', 'app'].map(f => `js/${f}.js`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('first-fiddle-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font)) return; // tune searches always go to the internet
  const get = () => fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(s => s.put(e.request, c))); } return r; });
  e.respondWith(font ? caches.match(e.request).then(r => r || get()) : get().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
