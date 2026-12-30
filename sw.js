// Animal race : garde le jeu disponible sans connexion.
// En ligne, la dernière version est toujours chargée ; hors ligne, la copie enregistrée prend le relais.
const CACHE = 'animal-race-30';
const FICHIERS = ['./', 'index.html', 'manifest.json', 'baloo2.woff2', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

const MUSIQUES = ['noel', 'halloween', 'ski', 'espace', 'nuit', 'accueil', 'savane', 'ferme', 'jungle', 'ocean', 'ciel', 'contes', 'dinos', 'insectes', 'tranquille', 'podium', 'heros', 'route', 'volants', 'bateaux'].map(n => 'musique-' + n + '.mp3').concat('cris.mp3', 'voix.mp3');

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(cles => Promise.all(cles.filter(c => c.startsWith('animal-race-') && c !== CACHE).map(c => caches.delete(c))))
    .then(() => self.clients.claim()));
  // les musiques arrivent ensuite, sans bloquer l'installation du jeu
  caches.open(CACHE).then(c => MUSIQUES.reduce((p, m) => p.then(() => c.add(m)).catch(() => {}), Promise.resolve()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const rep = await fetch(e.request.url, { cache: 'no-cache' }); // toujours vérifier s'il y a une version plus récente
      if (rep.ok) cache.put(e.request, rep.clone());
      return rep;
    } catch (err) {
      return (await cache.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await cache.match('index.html')) || Response.error();
    }
  })());
});
