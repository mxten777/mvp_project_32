# 📋 API 문서

## 🔥 Firebase API 연동

### Firebase 설정
```javascript
// firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
```

## 🗄️ 데이터베이스 스키마

### Firestore Collections

#### 1. `rentals` - 대여 정보
```typescript
interface Rental {
  id: string;                    // 자동 생성 ID
  userId: string;               // 사용자 ID
  itemId: string;               // 물품 ID
  userName: string;             // 사용자 이름
  userPhone: string;            // 연락처
  itemName: string;             // 물품명
  period: string;               // 대여 기간
  status: 'pending' | 'approved' | 'rejected' | 'returned'; // 상태
  createdAt: Timestamp;         // 신청일
  updatedAt: Timestamp;         // 수정일
  approvedAt?: Timestamp;       // 승인일
  returnedAt?: Timestamp;       // 반납일
  adminNote?: string;           // 관리자 메모
}
```

#### 2. `items` - 물품 정보
```typescript
interface Item {
  id: string;                   // 물품 ID
  name: string;                 // 물품명
  category: 'wheelchair' | 'crutch' | 'walker' | 'other'; // 카테고리
  description: string;          // 설명
  imageUrl: string;             // 이미지 URL
  available: boolean;           // 대여 가능 여부
  totalCount: number;           // 총 수량
  rentedCount: number;          // 대여 중인 수량
  price: number;                // 대여료 (원/일)
  specifications: {             // 사양
    weight?: string;
    maxWeight?: string;
    size?: string;
    material?: string;
  };
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

#### 3. `users` - 사용자 정보
```typescript
interface User {
  id: string;                   // 사용자 ID (Firebase Auth UID)
  email: string;                // 이메일
  name: string;                 // 이름
  phone?: string;               // 연락처
  address?: {                   // 주소
    street: string;
    city: string;
    zipCode: string;
  };
  role: 'user' | 'admin';       // 권한
  profile: {                    // 프로필
    age?: number;
    disability?: string;
    preferredItems?: string[];
  };
  createdAt: Timestamp;
  lastLoginAt: Timestamp;
}
```

#### 4. `logs` - 시스템 로그
```typescript
interface SystemLog {
  id: string;                   // 로그 ID
  type: 'rental' | 'system' | 'user' | 'error'; // 로그 타입
  action: string;               // 수행된 작업
  userId?: string;              // 관련 사용자 ID
  targetId?: string;            // 대상 ID (rental, item 등)
  details: Record<string, any>; // 상세 정보
  ipAddress?: string;           // IP 주소
  userAgent?: string;           // 브라우저 정보
  timestamp: Timestamp;         // 발생 시간
}
```

## 🔌 API 함수들

### 1. 대여 관리 API

#### 대여 신청
```javascript
// services/rentalService.js
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

export const createRental = async (rentalData) => {
  try {
    const docRef = await addDoc(collection(db, 'rentals'), {
      ...rentalData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('대여 신청 실패:', error);
    return { success: false, error: error.message };
  }
};
```

#### 대여 목록 조회
```javascript
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export const getRentals = (callback) => {
  const q = query(
    collection(db, 'rentals'), 
    orderBy('createdAt', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const rentals = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(rentals);
  });
};
```

#### 대여 상태 업데이트
```javascript
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';

export const updateRentalStatus = async (rentalId, status, adminNote = '') => {
  try {
    const rentalRef = doc(db, 'rentals', rentalId);
    const updateData = {
      status,
      updatedAt: serverTimestamp(),
      adminNote
    };
    
    if (status === 'approved') {
      updateData.approvedAt = serverTimestamp();
    } else if (status === 'returned') {
      updateData.returnedAt = serverTimestamp();
    }
    
    await updateDoc(rentalRef, updateData);
    return { success: true };
  } catch (error) {
    console.error('상태 업데이트 실패:', error);
    return { success: false, error: error.message };
  }
};
```

### 2. 물품 관리 API

#### 물품 목록 조회
```javascript
export const getItems = (callback) => {
  const q = query(
    collection(db, 'items'),
    orderBy('name')
  );
  
  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(items);
  });
};
```

#### 물품 정보 업데이트
```javascript
export const updateItem = async (itemId, updateData) => {
  try {
    const itemRef = doc(db, 'items', itemId);
    await updateDoc(itemRef, {
      ...updateData,
      updatedAt: serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    console.error('물품 업데이트 실패:', error);
    return { success: false, error: error.message };
  }
};
```

### 3. 사용자 관리 API

#### 사용자 프로필 생성/업데이트
```javascript
import { doc, setDoc, getDoc } from 'firebase/firestore';

export const createOrUpdateUserProfile = async (userId, userData) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    const profileData = {
      ...userData,
      updatedAt: serverTimestamp()
    };
    
    if (!userDoc.exists()) {
      profileData.createdAt = serverTimestamp();
      profileData.role = 'user'; // 기본 권한
    }
    
    await setDoc(userRef, profileData, { merge: true });
    return { success: true };
  } catch (error) {
    console.error('프로필 업데이트 실패:', error);
    return { success: false, error: error.message };
  }
};
```

### 4. 시스템 로그 API

#### 로그 생성
```javascript
export const createLog = async (logData) => {
  try {
    await addDoc(collection(db, 'logs'), {
      ...logData,
      timestamp: serverTimestamp()
    });
    
    return { success: true };
  } catch (error) {
    console.error('로그 생성 실패:', error);
    return { success: false, error: error.message };
  }
};
```

## 📊 통계 및 분석 API

### 대시보드 통계 데이터
```javascript
// services/analyticsService.js
import { collection, query, where, getDocs } from 'firebase/firestore';

export const getDashboardStats = async () => {
  try {
    // 전체 대여 수
    const rentalsSnapshot = await getDocs(collection(db, 'rentals'));
    const totalRentals = rentalsSnapshot.size;
    
    // 승인된 대여 수
    const approvedQuery = query(
      collection(db, 'rentals'),
      where('status', '==', 'approved')
    );
    const approvedSnapshot = await getDocs(approvedQuery);
    const approvedRentals = approvedSnapshot.size;
    
    // 대기 중인 대여 수
    const pendingQuery = query(
      collection(db, 'rentals'),
      where('status', '==', 'pending')
    );
    const pendingSnapshot = await getDocs(pendingQuery);
    const pendingRentals = pendingSnapshot.size;
    
    // 물품 수
    const itemsSnapshot = await getDocs(collection(db, 'items'));
    const totalItems = itemsSnapshot.size;
    
    return {
      success: true,
      data: {
        totalRentals,
        approvedRentals,
        pendingRentals,
        totalItems,
        approvalRate: totalRentals > 0 ? (approvedRentals / totalRentals) * 100 : 0
      }
    };
  } catch (error) {
    console.error('통계 데이터 조회 실패:', error);
    return { success: false, error: error.message };
  }
};
```

### 월별 대여 현황
```javascript
export const getMonthlyRentals = async (year = new Date().getFullYear()) => {
  try {
    const rentalsSnapshot = await getDocs(collection(db, 'rentals'));
    const monthlyData = new Array(12).fill(0);
    
    rentalsSnapshot.docs.forEach(doc => {
      const data = doc.data();
      if (data.createdAt && data.createdAt.toDate) {
        const date = data.createdAt.toDate();
        if (date.getFullYear() === year) {
          monthlyData[date.getMonth()]++;
        }
      }
    });
    
    return {
      success: true,
      data: monthlyData.map((count, index) => ({
        month: index + 1,
        count,
        monthName: new Date(year, index).toLocaleDateString('ko-KR', { month: 'long' })
      }))
    };
  } catch (error) {
    console.error('월별 데이터 조회 실패:', error);
    return { success: false, error: error.message };
  }
};
```

## 🔒 보안 규칙

### Firestore Security Rules
```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 사용자는 자신의 데이터만 접근 가능
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // 대여 정보: 사용자는 자신의 대여 정보만, 관리자는 모든 데이터 접근
    match /rentals/{rentalId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || isAdmin());
      allow create: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null && isAdmin();
    }
    
    // 물품 정보: 모든 사용자 읽기 가능, 관리자만 쓰기 가능
    match /items/{itemId} {
      allow read: if true;
      allow write: if request.auth != null && isAdmin();
    }
    
    // 로그: 관리자만 접근 가능
    match /logs/{logId} {
      allow read, write: if request.auth != null && isAdmin();
    }
    
    // 관리자 권한 확인 함수
    function isAdmin() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

## 🚀 실시간 데이터 연동

### WebSocket 스타일 실시간 리스너
```javascript
// hooks/useRealTimeData.js
import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export const useRealTimeRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const q = query(
      collection(db, 'rentals'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q, 
      (snapshot) => {
        try {
          const rentalData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate(),
            updatedAt: doc.data().updatedAt?.toDate()
          }));
          
          setRentals(rentalData);
          setLoading(false);
        } catch (err) {
          setError(err);
          setLoading(false);
        }
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { rentals, loading, error };
};
```

## 📱 PWA API 연동

### 오프라인 데이터 캐싱
```javascript
// utils/offlineStorage.js
const CACHE_KEY = 'rental_offline_data';

export const cacheData = (key, data) => {
  try {
    const cacheData = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    cacheData[key] = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.error('캐시 저장 실패:', error);
  }
};

export const getCachedData = (key, maxAge = 5 * 60 * 1000) => { // 5분
  try {
    const cacheData = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    const cached = cacheData[key];
    
    if (cached && (Date.now() - cached.timestamp) < maxAge) {
      return cached.data;
    }
    
    return null;
  } catch (error) {
    console.error('캐시 조회 실패:', error);
    return null;
  }
};
```

## 🔍 에러 핸들링

### 통합 에러 처리
```javascript
// utils/apiErrorHandler.js
export const handleFirebaseError = (error) => {
  const errorMessages = {
    'permission-denied': '권한이 없습니다.',
    'not-found': '요청한 데이터를 찾을 수 없습니다.',
    'already-exists': '이미 존재하는 데이터입니다.',
    'unavailable': '서비스가 일시적으로 사용할 수 없습니다.',
    'unauthenticated': '로그인이 필요합니다.',
    'deadline-exceeded': '요청 시간이 초과되었습니다.',
    'resource-exhausted': '할당량을 초과했습니다.'
  };

  return {
    code: error.code,
    message: errorMessages[error.code] || '알 수 없는 오류가 발생했습니다.',
    originalError: error
  };
};
```

---

**📚 API 문서 버전: v1.0**  
*마지막 업데이트: 2025.10.11*