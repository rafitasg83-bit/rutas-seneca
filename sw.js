const CACHE_NAME = 'seneca-clic-v36';
const ASSETS = [
  './',
  './index.html',
  './privacidad.html',
  './styles.css?v=36',
  './aulya-license.css?v=31',
  './aulya-license-config.js?v=32',
  './aulya-license.js?v=35',
  './routes-data.js?v=26',
  './semantic-search.js?v=16',
  './app.js?v=36',
  './manifest.webmanifest?v=28',
  './icons/aulya-logo.png?v=31',
  './icons/icon-192.png?v=12',
  './icons/icon-512.png?v=12',
  './icons/apple-touch-icon.png?v=12'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        ASSETS.map((url) => fetch(new Request(url, { cache: 'reload' }))
          .then((res) => (res && res.ok ? cache.put(url, res) : null))
          .catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isStaticIcon = /\.(png|jpg|jpeg|webp|svg|ico)$/i.test(reqUrl.pathname);

  if (isStaticIcon) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Network-First for HTML, JS, CSS, JSON and manifest so updates apply immediately
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
