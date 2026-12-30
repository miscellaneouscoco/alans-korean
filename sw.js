// Offline cache. The page and lesson files: network first, cache fallback, so updates show up right away.
// Voice recordings are cached by the page itself (cache "voices-v1"), so they are left alone here.
const CACHE = 'alans-korean-v1', VOICES = 'voices-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './vocab.json', './listening.json', './prog.json', './voices/index.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== VOICES).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('.bin')) return;
  const key = url.origin + url.pathname;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(key, c)); }
    return r;
  }).catch(() => caches.match(key).then(hit => hit || caches.match('./index.html'))));
});
