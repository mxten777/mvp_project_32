# 🚀 배포 가이드

## 📋 배포 준비 체크리스트

### 🔧 사전 준비사항
- [ ] Firebase 프로젝트 생성 및 설정 완료
- [ ] 환경 변수 파일 (`.env.production`) 준비
- [ ] 도메인 및 SSL 인증서 준비 (선택사항)
- [ ] 빌드 테스트 완료
- [ ] 보안 규칙 검토 완료

### 📁 필수 파일 확인
- [ ] `firebase.json` - Firebase 호스팅 설정
- [ ] `.firebaserc` - Firebase 프로젝트 별칭
- [ ] `firestore.rules` - Firestore 보안 규칙
- [ ] `manifest.json` - PWA 매니페스트
- [ ] `sw.js` - Service Worker

## 🔥 Firebase 배포

### 1. Firebase CLI 설치 및 로그인
```bash
# Firebase CLI 전역 설치
npm install -g firebase-tools

# Firebase 로그인
firebase login

# 현재 로그인 상태 확인
firebase projects:list
```

### 2. Firebase 프로젝트 초기화
```bash
# 프로젝트 루트 디렉토리에서 실행
firebase init

# 선택 항목:
# ✅ Firestore: Configure and deploy Firestore security rules
# ✅ Hosting: Configure and deploy Firebase Hosting
# ✅ Storage: Configure and deploy Firebase Storage security rules
```

### 3. Firebase 설정 파일 구성

#### `firebase.json`
```json
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ],
    "headers": [
      {
        "source": "/service-worker.js",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "no-cache"
          }
        ]
      },
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control", 
            "value": "max-age=31536000"
          }
        ]
      }
    ]
  },
  "storage": {
    "rules": "storage.rules"
  }
}
```

#### `.firebaserc`
```json
{
  "projects": {
    "default": "your-project-id",
    "production": "your-production-project-id",
    "staging": "your-staging-project-id"
  }
}
```

### 4. 환경 변수 설정

#### `.env.production`
```bash
# Firebase 설정
VITE_FIREBASE_API_KEY=your_production_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef

# 앱 설정
VITE_APP_ENV=production
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=https://api.yourapp.com
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_DEBUG=false
```

### 5. 빌드 및 배포 실행

#### 프로덕션 빌드
```bash
# 환경 변수 로드하여 빌드
npm run build

# 빌드 결과 확인
ls -la dist/

# 빌드 크기 분석 (선택사항)
npm run build -- --analyze
```

#### Firebase 배포
```bash
# 전체 배포 (Firestore + Hosting + Storage)
firebase deploy

# 호스팅만 배포
firebase deploy --only hosting

# Firestore 규칙만 배포
firebase deploy --only firestore:rules

# 특정 프로젝트에 배포
firebase deploy --project production
```

### 6. 배포 후 검증

#### 배포 상태 확인
```bash
# 배포된 사이트 URL 확인
firebase hosting:channel:list

# 사이트 상태 확인  
curl -I https://your-project.web.app
```

#### 기능 테스트 체크리스트
- [ ] 홈페이지 로딩 확인
- [ ] 사용자 로그인/회원가입 테스트
- [ ] 대여 신청 프로세스 테스트
- [ ] 관리자 기능 테스트
- [ ] PWA 설치 테스트
- [ ] 모바일 반응형 확인
- [ ] 오프라인 모드 테스트

## 🔧 고급 배포 설정

### 1. 멀티 환경 배포

#### 스테이징 환경 배포
```bash
# 스테이징 프로젝트로 배포
firebase use staging
firebase deploy

# 또는 한 번에
firebase deploy --project staging
```

#### 프로덕션 환경 배포
```bash
# 프로덕션 프로젝트로 배포
firebase use production
firebase deploy --project production
```

### 2. 채널 기반 배포 (Preview)

#### 프리뷰 채널 생성
```bash
# PR용 프리뷰 채널 생성
firebase hosting:channel:deploy preview --expires 7d

# 특정 브랜치용 채널 생성
firebase hosting:channel:deploy feature-branch --expires 3d
```

#### 채널 관리
```bash
# 채널 목록 조회
firebase hosting:channel:list

# 채널 삭제
firebase hosting:channel:delete preview
```

### 3. 자동화 배포 (GitHub Actions)

#### `.github/workflows/deploy.yml`
```yaml
name: Deploy to Firebase

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm test

      - name: Build project
        run: npm run build
        env:
          VITE_FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
          VITE_FIREBASE_AUTH_DOMAIN: ${{ secrets.FIREBASE_AUTH_DOMAIN }}
          VITE_FIREBASE_PROJECT_ID: ${{ secrets.FIREBASE_PROJECT_ID }}

      - name: Deploy to Firebase
        uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: your-project-id
          channelId: live
```

## 📊 성능 최적화

### 1. 빌드 최적화 설정

#### `vite.config.js` 프로덕션 설정
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1년
              }
            }
          }
        ]
      }
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          firebase: ['firebase/app', 'firebase/firestore', 'firebase/auth'],
          charts: ['chart.js', 'react-chartjs-2', 'recharts']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
```

### 2. CDN 및 캐싱 전략

#### Firebase Hosting 헤더 설정
```json
{
  "hosting": {
    "headers": [
      {
        "source": "**/*.@(js|css)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "**/*.@(png|jpg|jpeg|gif|webp|svg)",
        "headers": [
          {
            "key": "Cache-Control", 
            "value": "max-age=86400"
          }
        ]
      },
      {
        "source": "/manifest.json",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "max-age=86400"
          }
        ]
      }
    ]
  }
}
```

## 🔐 보안 설정

### 1. Firestore 보안 규칙 배포

#### `firestore.rules`
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 프로덕션 환경 전용 보안 강화
    match /{document=**} {
      allow read, write: if false; // 기본적으로 모든 접근 차단
    }
    
    // 사용자별 데이터 접근 제어
    match /users/{userId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == userId &&
        request.auth.token.email_verified == true;
    }
    
    // 대여 데이터 접근 제어
    match /rentals/{rentalId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid &&
        validateRentalData();
      allow update: if request.auth != null && isAdmin();
    }
    
    function isAdmin() {
      return request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    function validateRentalData() {
      return request.resource.data.keys().hasAll(['itemId', 'userName', 'userPhone', 'period']);
    }
  }
}
```

### 2. 환경별 보안 설정

#### Firebase Security Rules 테스트
```bash
# 로컬에서 보안 규칙 테스트
firebase emulators:start --only firestore

# 보안 규칙 검증
firebase firestore:rules:test --project your-project-id
```

## 📱 PWA 배포 최적화

### 1. Service Worker 배포 설정

#### 캐시 전략 최적화
```javascript
// sw.js - 프로덕션 버전
const CACHE_NAME = 'welfare-rental-v1.0.0';
const STATIC_CACHE = 'static-v1.0.0';
const DYNAMIC_CACHE = 'dynamic-v1.0.0';

// 프리캐시할 리소스 목록
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/offline.html',
  // 추가 정적 자원들...
];

// 설치 이벤트 - 정적 자원 캐시
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// 네트워크 우선 전략
self.addEventListener('fetch', (event) => {
  if (event.request.url.includes('/api/')) {
    // API 요청: 네트워크 우선, 실패 시 캐시
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const responseClone = response.clone();
          caches.open(DYNAMIC_CACHE)
            .then(cache => cache.put(event.request, responseClone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
  } else {
    // 정적 자원: 캐시 우선, 없으면 네트워크
    event.respondWith(
      caches.match(event.request)
        .then(response => response || fetch(event.request))
    );
  }
});
```

### 2. PWA 매니페스트 최적화

#### `manifest.json` 프로덕션 설정
```json
{
  "name": "복지용품 대여 서비스",
  "short_name": "복지대여",
  "description": "휠체어, 목발 등 복지용품을 간편하게 대여하세요",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "theme_color": "#2563eb",
  "background_color": "#ffffff",
  "categories": ["healthcare", "lifestyle", "utilities"],
  "lang": "ko-KR",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icons/icon-512x512.png", 
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "screenshots": [
    {
      "src": "/screenshots/desktop.png",
      "sizes": "1280x720",
      "type": "image/png",
      "form_factor": "wide"
    },
    {
      "src": "/screenshots/mobile.png",
      "sizes": "750x1334", 
      "type": "image/png",
      "form_factor": "narrow"
    }
  ]
}
```

## 🔍 모니터링 및 로깅

### 1. Firebase Analytics 설정
```bash
# Firebase Analytics 초기화
firebase init analytics
```

### 2. 에러 트래킹 설정
```javascript
// utils/errorTracking.js - 프로덕션 버전
const trackError = (error, additionalInfo = {}) => {
  if (process.env.NODE_ENV === 'production') {
    // Firebase Analytics로 에러 이벤트 전송
    analytics.logEvent('error_occurred', {
      error_message: error.message,
      error_stack: error.stack,
      user_agent: navigator.userAgent,
      url: window.location.href,
      timestamp: Date.now(),
      ...additionalInfo
    });
  } else {
    console.error('Error:', error, additionalInfo);
  }
};
```

## 🚀 배포 후 작업

### 1. 도메인 연결 (선택사항)
```bash
# 커스텀 도메인 추가
firebase hosting:sites:create your-custom-domain

# 도메인 연결 확인
firebase hosting:sites:list
```

### 2. 사이트맵 생성
```xml
<!-- public/sitemap.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-domain.com/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://your-domain.com/about</loc>
    <changefreq>monthly</changefreq>  
    <priority>0.8</priority>
  </url>
  <!-- 추가 페이지들... -->
</urlset>
```

### 3. robots.txt 설정
```txt
# public/robots.txt
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api

Sitemap: https://your-domain.com/sitemap.xml
```

## 📈 성능 모니터링

### 배포 후 성능 확인 체크리스트
- [ ] Lighthouse 점수 확인 (90+ 목표)
- [ ] Core Web Vitals 측정
- [ ] PWA 설치 가능 여부 확인
- [ ] 모바일 성능 테스트
- [ ] 오프라인 모드 동작 확인
- [ ] 실제 사용자 피드백 수집

### 성능 측정 도구
```bash
# Lighthouse CLI로 성능 측정
npx lighthouse https://your-domain.com --output=html --output-path=./lighthouse-report.html

# PWA 점수 확인
npx lighthouse https://your-domain.com --only-categories=pwa
```

---

**🎉 배포 완료!**  
*프로덕션 환경에서의 안정적인 서비스 운영을 위해 정기적인 모니터링과 업데이트를 잊지 마세요.*