const CACHE_NAME = 'my-device-finder-ios27-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        APP_SHELL.map(async (asset) => {
          try {
            const url = new URL(asset, self.registration.scope);
            const resp = await fetch(url, { cache: 'reload' });
            if (resp && resp.ok) {
              await cache.put(url, resp);
            }
          } catch (_) {}
        })
      );
    }).then(() => self.skipWaiting())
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
  const url = new URL(event.request.url);

  // Never intercept non-GET, cross-origin (Supabase/Bark), or API/SSE calls
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.includes('/api/')
  ) {
    return;
  }

  const rootUrl = new URL('./', self.registration.scope).href;
  const indexUrl = new URL('./index.html', self.registration.scope).href;
  const isNavigation =
    event.request.mode === 'navigate' ||
    url.href === rootUrl ||
    url.href === indexUrl;

  // Network-First + Cache Fallback for both navigation and static assets
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clone.clone());
            if (isNavigation) {
              cache.put(rootUrl, clone);
            }
          });
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (isNavigation) {
          const rootCached = await caches.match(rootUrl);
          if (rootCached) return rootCached;
          const indexCached = await caches.match(indexUrl);
          if (indexCached) return indexCached;
        }
        return Response.error();
      })
  );
});
