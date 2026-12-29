/* Grilla de turnos · service worker v5 */
const CACHE = 'grilla-turnos-v5';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return resp;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('./', { ignoreSearch: true })))
    );
  }
});
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'cache-url' && data.url) {
    caches.open(CACHE).then((c) => c.add(data.url)).catch(() => {});
  }
});
