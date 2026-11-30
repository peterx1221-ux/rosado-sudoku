// Guarda la app en el teléfono para que abra al tiro y funcione sin internet.
// Siempre muestra lo guardado y, por detrás, baja la versión nueva si la hay
// (así cuando actualices la página, ella la ve la próxima vez que abra la app).
const CACHE = 'rosado-sudoku';
const FILES = ['./', 'index.html', 'manifest.webmanifest',
  'iconos/icon-192.png', 'iconos/icon-512.png', 'iconos/icon-maskable-512.png', 'iconos/apple-touch-icon.png', 'iconos/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const cached = await c.match(e.request, {ignoreSearch: true});
    const fresh = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => cached);
    return cached || fresh;
  }));
});
