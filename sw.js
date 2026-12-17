const CACHE_NAME = 'sityvis-kona-v17';

const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css?v=17',
  './app.js?v=17',
  './levels-data.js?v=17',
  './packs-data.js?v=17',
  './extra-photos-data.js?v=17',
  './sports-data.js?v=17',
  './duel-data.js?v=17',
  './live-duel.js?v=17',
  './progression.js?v=17',
  './bonus-quiz-data.js?v=17',
  './online-leaderboard.js?v=17',
  './auth.js?v=17',
  './i18n.js?v=17',
  './sound.js?v=17',
  './manifest.webmanifest',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never cache live Supabase leaderboard requests
  if (url.hostname.endsWith('.supabase.co')) {
    return;
  }

  // Runtime cache for Wikimedia photographs and Google Fonts
  if (
    url.origin === 'https://upload.wikimedia.org' ||
    url.origin === 'https://thumb.wikimedia.org' ||
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com'
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // Same-origin HTML/JS/CSS: bypass HTTP cache when online so updates apply immediately
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
  }
});
