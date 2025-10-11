// Service Worker for MVP Platform PWA
// 버전 및 캐시 설정
const CACHE_NAME = 'mvp-platform-v1.0.0';
const STATIC_CACHE_NAME = 'mvp-static-v1.0.0';
const DYNAMIC_CACHE_NAME = 'mvp-dynamic-v1.0.0';

// 캐시할 정적 자원들 (가독성을 위한 구조화)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  
  // 주요 페이지들
  '/dashboard',
  '/ai-recommendation', 
  '/realtime',
  '/analytics',
  
  // 정적 자원들
  '/vite.svg',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png',
  
  // 오프라인 페이지
  '/offline.html'
];

// API 엔드포인트들 (동적 캐시용)
const API_ENDPOINTS = [
  '/api/dashboard',
  '/api/analytics',
  '/api/realtime',
  '/api/recommendations'
];

/**
 * Service Worker 설치 이벤트
 * 정적 자원들을 미리 캐시합니다
 */
self.addEventListener('install', (event) => {
  console.log('[SW] 설치 중...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('[SW] 정적 자원 캐시 중...');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('[SW] 설치 완료');
        return self.skipWaiting(); // 즉시 활성화
      })
      .catch((error) => {
        console.error('[SW] 설치 실패:', error);
      })
  );
});

/**
 * Service Worker 활성화 이벤트  
 * 이전 캐시를 정리합니다
 */
self.addEventListener('activate', (event) => {
  console.log('[SW] 활성화 중...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // 현재 버전이 아닌 캐시들 삭제
            if (cacheName !== STATIC_CACHE_NAME && 
                cacheName !== DYNAMIC_CACHE_NAME) {
              console.log('[SW] 이전 캐시 삭제:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('[SW] 활성화 완료');
        return self.clients.claim(); // 모든 클라이언트 제어
      })
  );
});

/**
 * 네트워크 요청 인터셉트
 * 캐시 우선 전략 사용
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // 같은 origin의 요청만 처리
  if (url.origin !== location.origin) {
    return;
  }
  
  // GET 요청만 캐시 처리
  if (request.method !== 'GET') {
    return;
  }
  
  event.respondWith(
    handleFetchRequest(request)
  );
});

/**
 * 요청 처리 함수 (가독성을 위한 분리)
 */
async function handleFetchRequest(request) {
  const url = new URL(request.url);
  
  try {
    // 1. 정적 자원들 - 캐시 우선
    if (isStaticAsset(url.pathname)) {
      return await handleStaticAsset(request);
    }
    
    // 2. API 요청들 - 네트워크 우선
    if (isApiRequest(url.pathname)) {
      return await handleApiRequest(request);
    }
    
    // 3. 페이지 요청들 - 네트워크 우선, 캐시 폴백
    return await handlePageRequest(request);
    
  } catch (error) {
    console.error('[SW] 요청 처리 실패:', error);
    return await getOfflinePage();
  }
}

/**
 * 정적 자원 처리 (캐시 우선)
 */
async function handleStaticAsset(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  // 캐시에 없으면 네트워크에서 가져와서 캐시
  const networkResponse = await fetch(request);
  
  if (networkResponse.ok) {
    const cache = await caches.open(STATIC_CACHE_NAME);
    cache.put(request, networkResponse.clone());
  }
  
  return networkResponse;
}

/**
 * API 요청 처리 (네트워크 우선, 제한된 캐시)
 */
async function handleApiRequest(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // 성공한 API 응답을 동적 캐시에 저장 (5분 TTL)
      const cache = await caches.open(DYNAMIC_CACHE_NAME);
      const responseToCache = networkResponse.clone();
      
      // 응답에 타임스탬프 추가
      const headers = new Headers(responseToCache.headers);
      headers.set('sw-cached-at', Date.now().toString());
      
      const cachedResponse = new Response(responseToCache.body, {
        status: responseToCache.status,
        statusText: responseToCache.statusText,
        headers: headers
      });
      
      cache.put(request, cachedResponse);
    }
    
    return networkResponse;
    
  } catch (error) {
    // 네트워크 실패 시 캐시된 응답 확인
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      const cachedAt = cachedResponse.headers.get('sw-cached-at');
      const now = Date.now();
      const fiveMinutes = 5 * 60 * 1000;
      
      // 5분 이내 캐시면 사용
      if (cachedAt && (now - parseInt(cachedAt)) < fiveMinutes) {
        return cachedResponse;
      }
    }
    
    throw error;
  }
}

/**
 * 페이지 요청 처리 (네트워크 우선)
 */
async function handlePageRequest(request) {
  try {
    const networkResponse = await fetch(request);
    return networkResponse;
    
  } catch (error) {
    // 네트워크 실패 시 캐시된 페이지 반환
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // SPA 라우팅을 위해 index.html 반환
    const indexResponse = await caches.match('/index.html');
    if (indexResponse) {
      return indexResponse;
    }
    
    throw error;
  }
}

/**
 * 오프라인 페이지 반환
 */
async function getOfflinePage() {
  const offlineResponse = await caches.match('/offline.html');
  
  if (offlineResponse) {
    return offlineResponse;
  }
  
  // 기본 오프라인 응답
  return new Response(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>오프라인</title>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          text-align: center; 
          padding: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          min-height: 100vh;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }
        h1 { font-size: 2rem; margin-bottom: 1rem; }
        p { font-size: 1.1rem; opacity: 0.9; }
        .icon { font-size: 4rem; margin-bottom: 2rem; }
      </style>
    </head>
    <body>
      <div class="icon">📱</div>
      <h1>오프라인 상태</h1>
      <p>인터넷 연결을 확인하고 다시 시도해주세요.</p>
      <p>일부 기능은 오프라인에서도 사용 가능합니다.</p>
    </body>
    </html>
  `, {
    headers: { 'Content-Type': 'text/html' }
  });
}

/**
 * 유틸리티 함수들
 */
function isStaticAsset(pathname) {
  return pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|woff2?|ttf|eot)$/);
}

function isApiRequest(pathname) {
  return pathname.startsWith('/api/');
}

/**
 * 푸시 알림 처리
 */
self.addEventListener('push', (event) => {
  console.log('[SW] 푸시 메시지 수신:', event);
  
  const options = {
    body: event.data ? event.data.text() : '새로운 알림이 있습니다.',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: '확인하기',
        icon: '/icons/checkmark.png'
      },
      {
        action: 'close', 
        title: '닫기',
        icon: '/icons/close.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('MVP Platform', options)
  );
});

/**
 * 알림 클릭 처리
 */
self.addEventListener('notificationclick', (event) => {
  console.log('[SW] 알림 클릭:', event);
  
  event.notification.close();
  
  if (event.action === 'close') {
    return;
  }
  
  // 앱을 열거나 포커스
  event.waitUntil(
    self.clients.matchAll().then((clientList) => {
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      
      if (self.clients.openWindow) {
        return self.clients.openWindow('/');
      }
    })
  );
});

/**
 * 백그라운드 동기화 (향후 확장용)
 */
self.addEventListener('sync', (event) => {
  console.log('[SW] 백그라운드 동기화:', event.tag);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  // 오프라인 중 누적된 데이터 동기화 로직
  console.log('[SW] 백그라운드 동기화 실행');
}