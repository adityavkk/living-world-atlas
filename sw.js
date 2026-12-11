// Living World Atlas — Build-Hashed Offline-Ready Service Worker
const CACHE_PREFIX = 'lwa-';
const CACHE_NAME = 'lwa-cache-__BUILD_HASH__';

const PRECACHE_URLS = [
  './',
  './index.html',
  './atlas.bundle.js',
  './atlas.css',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './icon-192.svg',
  './icon-512.svg',
  './data/countries.json',
  './data/world-geo.json',
  './data/flags.json',
  './data/admin1-index.json',
  './assets/textures/earth_day.jpg',
  './assets/textures/earth_day_8k.jpg',
  './assets/textures/earth_night.jpg',
  './assets/textures/earth_normal.jpg',
  './assets/textures/earth_specular.jpg',
  './assets/textures/earth_clouds.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((response) => {
              if (response && response.ok) {
                return cache.put(url, response.clone());
              }
              return undefined;
            })
            .catch(() => undefined)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isNavigationOrHtml(request, url) {
  if (request.mode === 'navigate') return true;
  if (url.pathname.endsWith('/') || url.pathname.endsWith('.html')) return true;
  const accept = request.headers.get('accept') || '';
  return accept.includes('text/html');
}

function isStaleWhileRevalidateAsset(url) {
  return /\.(?:js|mjs|css|json)$/i.test(url.pathname);
}

function isImmutableMedia(url) {
  return /\.(?:jpe?g|png|webp|svg|m4a|mp3|ogg|opus|wav)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;

  // 1. Network-first for HTML / document navigations (always fresh shell online)
  if (isNavigationOrHtml(request, url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request)
            .then((cached) => cached || caches.match('./index.html'))
            .then((fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Offline' }))
        )
    );
    return;
  }

  // 2. Stale-while-revalidate for JS, CSS, and JSON datasets (instant load + automatic fresh redeploy)
  if (isStaleWhileRevalidateAsset(url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request).then((cached) => {
          const networkPromise = fetch(request)
            .then((response) => {
              if (response && response.ok) {
                cache.put(request, response.clone()).catch(() => {});
              }
              return response;
            })
            .catch(() => null);

          if (cached) {
            event.waitUntil(networkPromise);
            return cached;
          }
          return networkPromise.then(
            (res) => res || new Response('', { status: 503, statusText: 'Offline' })
          );
        })
      )
    );
    return;
  }

  // 3. Cache-first for immutable media (textures, photos, audio recordings, icons)
  if (isImmutableMedia(url)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Fallback: stale-while-revalidate for any other same-origin GET asset
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkPromise = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      return networkPromise.then(
        (res) => res || new Response('', { status: 503, statusText: 'Offline' })
      );
    })
  );
});
