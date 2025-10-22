// public/sw.js

const CACHE_NAME = 'localwhisper-v1';
const TILE_CACHE_NAME = 'localwhisper-tiles-v1';
const MAX_TILE_CACHE_SIZE = 500; // 최대 500개 타일 캐싱

const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.svg',
  '/icon-512.svg'
];

// 설치 이벤트 - 정적 자산 캐싱
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Fetch 이벤트 - 스마트 캐싱 전략
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // OpenStreetMap 타일 - 캐시 우선 + 백그라운드 업데이트
  if (url.hostname === 'tile.openstreetmap.org') {
    event.respondWith(
      caches.open(TILE_CACHE_NAME).then(cache => {
        return cache.match(event.request).then(cachedResponse => {
          const fetchPromise = fetch(event.request).then(networkResponse => {
            // 성공적으로 가져온 타일만 캐시
            if (networkResponse && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());

              // 캐시 크기 제한
              limitCacheSize(TILE_CACHE_NAME, MAX_TILE_CACHE_SIZE);
            }
            return networkResponse;
          }).catch(() => {
            // 네트워크 실패 시 캐시된 응답 반환
            return cachedResponse;
          });

          // 캐시가 있으면 즉시 반환, 백그라운드에서 업데이트
          return cachedResponse || fetchPromise;
        });
      })
    );
    return;
  }

  // 정적 자산 - 캐시 우선
  if (event.request.destination === 'image' ||
      event.request.destination === 'style' ||
      event.request.destination === 'script') {
    event.respondWith(
      caches.match(event.request).then(response => {
        return response || fetch(event.request).then(fetchResponse => {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, fetchResponse.clone());
            return fetchResponse;
          });
        });
      })
    );
    return;
  }

  // 기타 요청 - 네트워크 우선, 실패 시 캐시
  event.respondWith(
    fetch(event.request)
      .then(response => {
        // 성공한 응답만 캐시
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // 네트워크 실패 시 캐시된 응답 반환
        return caches.match(event.request);
      })
  );
});

// Activate 이벤트 - 오래된 캐시 정리
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME && cacheName !== TILE_CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 캐시 크기 제한 함수
async function limitCacheSize(cacheName, maxItems) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();

  if (keys.length > maxItems) {
    // 오래된 항목부터 삭제 (FIFO)
    const keysToDelete = keys.slice(0, keys.length - maxItems);
    await Promise.all(keysToDelete.map(key => cache.delete(key)));
  }
}