# 🚀 개발 가이드

## 📋 개발 환경 설정

### 필수 도구
- **Node.js**: 18.0+ 
- **npm**: 8.0+ 또는 **yarn**: 1.22+
- **Git**: 2.30+
- **VS Code**: 최신 버전 (권장)

### VS Code 확장 프로그램
```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-eslint",
    "ms-vscode.vscode-json",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-react-typescript"
  ]
}
```

## 🏗️ 아키텍처 설계 원칙

### 1. 컴포넌트 설계 원칙
- **단일 책임 원칙**: 하나의 컴포넌트는 하나의 기능만 담당
- **재사용성**: 공통 기능은 재사용 가능한 컴포넌트로 분리
- **가독성**: 명확한 네이밍과 주석으로 코드 이해도 향상

### 2. 디렉토리 구조 규칙
```
src/
├── components/          # 재사용 가능한 UI 컴포넌트
│   ├── Common/         # 공통 컴포넌트 (Button, Input 등)
│   ├── Layout/         # 레이아웃 컴포넌트
│   └── Feature/        # 기능별 컴포넌트
├── hooks/              # 커스텀 React Hooks
├── pages/              # 페이지 레벨 컴포넌트
├── utils/              # 유틸리티 함수
├── data/               # 정적 데이터 및 상수
└── styles/             # 전역 스타일
```

### 3. 네이밍 컨벤션
```javascript
// 컴포넌트: PascalCase
const UserProfile = () => {};

// 함수/변수: camelCase  
const getUserData = () => {};
const userName = "홍길동";

// 상수: UPPER_SNAKE_CASE
const API_BASE_URL = "https://api.example.com";

// 파일명: camelCase.jsx
userProfile.jsx
apiService.js
```

## 🔧 개발 워크플로우

### 1. 새로운 기능 개발
```bash
# 1. 새 브랜치 생성
git checkout -b feature/새기능명

# 2. 개발 진행
# 코드 작성 및 테스트

# 3. 변경사항 커밋
git add .
git commit -m "feat: 새로운 기능 추가"

# 4. 푸시 및 PR 생성
git push origin feature/새기능명
```

### 2. 커밋 메시지 규칙
```bash
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 수정
style: 코드 스타일 변경 (기능 변경 없음)
refactor: 코드 리팩토링
test: 테스트 추가/수정
chore: 빌드/설정 관련 변경
perf: 성능 개선
```

### 3. 코드 리뷰 가이드라인
- **기능성**: 코드가 요구사항을 올바르게 구현하는가?
- **가독성**: 다른 개발자가 이해하기 쉬운가?
- **성능**: 불필요한 렌더링이나 메모리 누수는 없는가?
- **보안**: 보안 취약점은 없는가?

## 🎨 UI/UX 개발 가이드

### 1. TailwindCSS 사용 규칙
```jsx
// ✅ 좋은 예: 의미 있는 클래스 조합
<button className="
  px-6 py-3 
  bg-blue-600 hover:bg-blue-700 
  text-white font-medium 
  rounded-lg shadow-md 
  transition-colors duration-200
  focus:outline-none focus:ring-2 focus:ring-blue-500
">
  버튼
</button>

// ❌ 나쁜 예: 너무 많은 클래스
<div className="w-full h-full bg-white p-4 m-2 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center">
```

### 2. 반응형 디자인 원칙
```jsx
// 모바일 우선 접근법
<div className="
  w-full                    // 기본 (모바일)
  sm:w-1/2                 // 작은 화면 (640px+)
  md:w-1/3                 // 중간 화면 (768px+)
  lg:w-1/4                 // 큰 화면 (1024px+)
  xl:w-1/5                 // 매우 큰 화면 (1280px+)
">
```

### 3. 접근성 (Accessibility) 고려사항
```jsx
// ARIA 속성 활용
<button 
  aria-label="사용자 메뉴 열기"
  aria-expanded={isOpen}
  aria-haspopup="true"
  className="..."
>
  <span aria-hidden="true">☰</span>
</button>

// 키보드 네비게이션 지원
<div 
  tabIndex={0}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
  role="button"
>
```

## 🔌 API 통합 가이드

### 1. Firebase 연동 패턴
```javascript
// hooks/useFirestore.js
import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

export const useFirestore = (collectionName) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, collectionName),
      (snapshot) => {
        const items = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setData(items);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [collectionName]);

  return { data, loading, error };
};
```

### 2. 에러 처리 패턴
```javascript
// utils/errorHandler.js
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (error.code === 'permission-denied') {
    return '권한이 없습니다.';
  } else if (error.code === 'unavailable') {
    return '서비스가 일시적으로 사용할 수 없습니다.';
  } else {
    return '알 수 없는 오류가 발생했습니다.';
  }
};
```

## 🧪 테스트 가이드

### 1. 컴포넌트 테스트
```javascript
// __tests__/Button.test.jsx
import { render, fireEvent, screen } from '@testing-library/react';
import Button from '../components/Button';

describe('Button 컴포넌트', () => {
  test('버튼 클릭 이벤트가 정상 동작한다', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>클릭</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### 2. 커스텀 훅 테스트
```javascript
// __tests__/useLocalStorage.test.js
import { renderHook, act } from '@testing-library/react';
import useLocalStorage from '../hooks/useLocalStorage';

describe('useLocalStorage 훅', () => {
  test('값 저장 및 불러오기가 정상 동작한다', () => {
    const { result } = renderHook(() => 
      useLocalStorage('testKey', 'defaultValue')
    );

    act(() => {
      result.current[1]('newValue');
    });

    expect(result.current[0]).toBe('newValue');
  });
});
```

## 🚀 성능 최적화 가이드

### 1. React 최적화 기법
```javascript
// useMemo로 비용이 큰 계산 최적화
const expensiveValue = useMemo(() => {
  return items.filter(item => item.active).length;
}, [items]);

// useCallback으로 함수 재생성 방지
const handleClick = useCallback((id) => {
  setSelectedId(id);
}, []);

// React.memo로 불필요한 리렌더링 방지
const MemoizedComponent = React.memo(({ data }) => {
  return <div>{data.name}</div>;
});
```

### 2. 이미지 최적화
```jsx
// 지연 로딩 적용
<img 
  src={imageSrc}
  alt="설명"
  loading="lazy"
  className="w-full h-auto"
/>

// 다양한 화면 크기 대응
<picture>
  <source media="(min-width: 768px)" srcSet="large.jpg" />
  <source media="(min-width: 480px)" srcSet="medium.jpg" />
  <img src="small.jpg" alt="반응형 이미지" />
</picture>
```

## 🛡️ 보안 가이드

### 1. 입력값 검증
```javascript
// 사용자 입력 검증
const validateInput = (input) => {
  // XSS 방지
  const sanitized = input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  
  // 길이 제한
  if (sanitized.length > 1000) {
    throw new Error('입력값이 너무 깁니다.');
  }
  
  return sanitized;
};
```

### 2. Firebase 보안 규칙
```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 인증된 사용자만 자신의 데이터 접근 가능
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 공개 데이터는 읽기만 허용
    match /items/{itemId} {
      allow read: if true;
      allow write: if request.auth != null && hasAdminRole();
    }
  }
}
```

## 📱 PWA 개발 가이드

### 1. Service Worker 패턴
```javascript
// sw.js
const CACHE_NAME = 'welfare-rental-v1';
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js',
  '/manifest.json'
];

// 캐시 전략
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // 캐시에 있으면 캐시 반환, 없으면 네트워크 요청
        return response || fetch(event.request);
      })
  );
});
```

### 2. 오프라인 지원
```javascript
// hooks/useOnlineStatus.js
import { useState, useEffect } from 'react';

export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
};
```

## 📊 모니터링 및 디버깅

### 1. 에러 추적
```javascript
// utils/errorReporting.js
export const reportError = (error, errorInfo) => {
  console.error('Error:', error);
  console.error('Error Info:', errorInfo);
  
  // 프로덕션 환경에서는 에러 추적 서비스로 전송
  if (process.env.NODE_ENV === 'production') {
    // Sentry, LogRocket 등의 서비스 활용
  }
};
```

### 2. 성능 모니터링
```javascript
// utils/performance.js
export const measurePerformance = (name, fn) => {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  
  console.log(`${name} took ${end - start} milliseconds`);
  return result;
};
```

## 🔄 배포 가이드

### 1. 빌드 최적화
```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 분석
npm run build -- --analyze

# PWA 빌드 검증
npm run build:pwa
```

### 2. 환경별 설정
```javascript
// .env.production
VITE_API_URL=https://api.production.com
VITE_FIREBASE_PROJECT_ID=production-project
VITE_ENABLE_ANALYTICS=true

// .env.development  
VITE_API_URL=https://api.development.com
VITE_FIREBASE_PROJECT_ID=development-project
VITE_ENABLE_ANALYTICS=false
```

---

**Happy Coding! 🚀**  
*개발 중 궁금한 사항은 팀 채널에서 언제든 문의하세요.*