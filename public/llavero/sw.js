const NAME = 'llavero-1', FILES = ['./', 'phone.js', 'peer.js', 'style.css', 'icon.png', 'text.woff2', 'app.webmanifest']
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('llavero-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())))
// The network first, so that a fix arrives at once; the copy is for when there is no signal.
self.addEventListener('fetch', e => { if (new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); void caches.open(NAME).then(c => c.put(e.request, copy)) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true }))) })
