// Animal race : garde le jeu disponible sans connexion.
// En ligne, la dernière version est toujours chargée ; hors ligne, la copie enregistrée prend le relais.
const CACHE = 'animal-race-1';
const FICHIERS = ['./', 'index.html', 'manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(c => c.startsWith('animal-race-') && c !== CACHE).map(c => caches.delete(c))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const police = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !police) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (police) { const deja = await cache.match(e.request); if (deja) return deja; }
    try {
      const rep = await fetch(e.request);
      if (rep.ok || rep.type === 'opaque') cache.put(e.request, rep.clone());
      return rep;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await cache.match('index.html')) || Response.error();
    }
  })());
});
