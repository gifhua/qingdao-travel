const CACHE_NAME = 'qingdao-guide-v5';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/hero-qingdao.jpg',
  './images/zhanqiao.jpg',
  './images/badaguan.jpg',
  './images/laoshan.jpg',
  './images/signalhill.jpg',
  './images/jinshatan.jpg',
  './images/beermuseum.jpg',
  './images/haichang-laofan.jpg',
  './images/gala.jpg',
  './images/bayu-shuijiao.jpg',
  './images/qingdao-beer.jpg',
  './images/seafood-bbq.jpg',
  './images/hailiangfen.jpg',
  './images/paigu-mifan.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('.apk')) return;
  if (url.origin !== location.origin) {
    // Network-first for live weather & hotel APIs
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }
  // Network-first for HTML documents so mobile users always get latest updates
  if (event.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => caches.match(event.request))
    );
    return;
  }
  // Cache-first with background refresh for local images and manifest
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
