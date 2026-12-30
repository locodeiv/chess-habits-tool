/* Prima la rete, cosi' gli aggiornamenti arrivano subito. La copia salvata serve solo senza connessione. */
const COPIA = 'chess-habits-2';
const BASE = ['./', 'manifest.webmanifest', 'icon.png?v=2', 'icon-192.png?v=2', 'icon-512.png?v=2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(COPIA).then(c => c.addAll(BASE)));
});
self.addEventListener('activate', e => {
  /* cancella solo le vecchie copie di questa app: altri siti sullo stesso dominio hanno le loro */
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('chess-habits-') && n !== COPIA).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const pagina = e.request.mode === 'navigate';
  e.respondWith(fetch(u.href, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(COPIA).then(c => c.put(pagina ? './' : e.request, copia))); }
    return r;
  }).catch(() => caches.match(pagina ? './' : e.request).then(r => r || Response.error())));
});
