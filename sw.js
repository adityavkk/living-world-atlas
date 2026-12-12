// World Voyage Odyssey — Build-Hashed 100%-Offline Service Worker
const CACHE_PREFIX = 'lwa-';
const CACHE_NAME = 'lwa-cache-__BUILD_HASH__';

const PRECACHE_URLS = [
  './',
  './index.html',
  './voyage.html',
  './voyage.bundle.js',
  './atlas.css',
  './voyage.css',
  './living-worlds.css',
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

// Stamped at build time with all bundled voices, Admin-1 borders, hero & wonder photos, music tracks & manifests
const PRECACHE_MEDIA_URLS = __PRECACHE_MEDIA_URLS__;

const MEDIA_PRECACHE_CHUNK_SIZE = 24;

async function precacheUrl(cache, url) {
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (response && response.status === 200) {
      await cache.put(url, response.clone());
    }
  } catch {
    // Never block SW install if a single asset fails on a slow/intermittent link
  }
}

async function precacheInChunks(cache, urls, chunkSize = MEDIA_PRECACHE_CHUNK_SIZE) {
  for (let i = 0; i < urls.length; i += chunkSize) {
    const chunk = urls.slice(i, i + chunkSize);
    await Promise.allSettled(chunk.map((url) => precacheUrl(cache, url)));
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        // 1. Precache core shell, bundles, JSON datasets, and globe textures first
        await Promise.allSettled(PRECACHE_URLS.map((url) => precacheUrl(cache, url)));
        // 2. Precache all bundled planetary media in polite parallel chunks of 24
        if (Array.isArray(PRECACHE_MEDIA_URLS) && PRECACHE_MEDIA_URLS.length > 0) {
          await precacheInChunks(cache, PRECACHE_MEDIA_URLS, MEDIA_PRECACHE_CHUNK_SIZE);
        }
      })
      .then(() => self.skipWaiting())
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

function isNetworkFirstCodeAsset(url) {
  return /\.(?:js|mjs|css)$/i.test(url.pathname);
}

function isStaleWhileRevalidateAsset(url) {
  return /\.json$/i.test(url.pathname);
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
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request, { ignoreSearch: true })
            .then((cached) => {
              if (cached) return cached;
              if (url.pathname.endsWith('voyage.html')) {
                return caches.match('./voyage.html', { ignoreSearch: true })
                  .then((v) => v || caches.match('./index.html', { ignoreSearch: true }));
              }
              return caches.match('./index.html', { ignoreSearch: true });
            })
            .then((fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Offline' }))
        )
    );
    return;
  }

  // 2a. Network-first for JS & CSS bundles so online users NEVER hit CSS/JS version skew across deploys
  if (isNetworkFirstCodeAsset(url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.open(CACHE_NAME)
            .then((cache) => cache.match(request).then((hit) => hit || cache.match(request, { ignoreSearch: true })))
            .then((cached) => cached || caches.match(request, { ignoreSearch: true }))
            .then((fallback) => fallback || new Response('', { status: 503, statusText: 'Offline' }))
        )
    );
    return;
  }

  // 2b. Stale-while-revalidate for JSON datasets (instant load + automatic fresh redeploy)
  if (isStaleWhileRevalidateAsset(url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request, { ignoreSearch: true }).then((cached) => {
          const networkPromise = fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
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
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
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
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkPromise = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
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
