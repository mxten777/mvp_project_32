# 🏥 복지용품 대여 서비스 플랫폼

> **Enterprise-Grade 복지용품 대여 관리 시스템**  
> React 19 + Firebase + AI 기반의 현대적인 웹 애플리케이션

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.4-646CFF.svg)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.2.1-orange.svg)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.0-38B2AC.svg)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Ready-green.svg)](https://web.dev/progressive-web-apps/)

## 🌟 프로젝트 개요

**복지용품 대여 서비스**는 휠체어, 목발, 실버카 등 복지용품의 효율적인 대여 관리를 위한 **종합 플랫폼**입니다. 사용자 친화적인 인터페이스와 AI 기반 스마트 기능을 통해 **차세대 복지 서비스**를 제공합니다.

### 🎯 핵심 가치
- **🌐 접근성**: 누구나 쉽게 사용할 수 있는 직관적인 UI/UX
- **🚀 효율성**: AI 추천과 실시간 모니터링으로 최적화된 대여 프로세스
- **🔒 신뢰성**: Enterprise급 보안과 안정적인 데이터 관리
- **📱 편의성**: PWA 기반 모바일 최적화 및 오프라인 지원

## 🚀 주요 기능

### 1. 🏆 Premium Dashboard
- **실시간 통계**: 대여 현황, 사용률, 매출 분석
- **시각화**: Chart.js + Recharts 기반 인터랙티브 차트
- **프로필 관리**: 사용자별 맞춤형 대시보드

### 2. 🤖 AI 통합 시스템
- **AI 챗봇**: 24/7 고객 지원 및 문의 응답
- **스마트 추천**: 사용자 패턴 기반 물품 추천
- **예측 분석**: 수요 예측 및 재고 최적화

### 3. 📊 실시간 모니터링
- **WebSocket 연결**: 실시간 데이터 동기화
- **Live Dashboard**: 실시간 대여 현황 모니터링
- **알림 시스템**: 중요 이벤트 즉시 알림

### 4. 📈 고급 데이터 분석
- **예측 모델링**: 미래 수요 예측
- **트렌드 분석**: 사용 패턴 및 계절성 분석
- **보고서 생성**: PDF/Excel 자동 보고서 생성

### 5. 📱 PWA & 모바일 최적화
- **Progressive Web App**: 네이티브 앱 수준의 사용자 경험
- **오프라인 지원**: Service Worker 기반 캐싱
- **앱 설치**: 홈 화면 설치 가능

### 6. 🔗 외부 시스템 연동
- **SMS 알림**: 대여/반납 알림 자동 발송
- **이메일 자동화**: HTML 템플릿 기반 이메일 시스템
- **QR코드 관리**: 물품 추적 및 인증 시스템

## 🛠️ 기술 스택

### Frontend
```json
{
  "framework": "React 19.1.1",
  "bundler": "Vite 7.1.4",
  "styling": "TailwindCSS 3.4.0",
  "animations": "Framer Motion",
  "charts": "Chart.js + React-ChartJS-2 + Recharts",
  "routing": "React Router DOM",
  "state": "React Hooks + Context API"
}
```

### Backend & Services
```json
{
  "database": "Firebase Firestore",
  "authentication": "Firebase Auth",
  "hosting": "Firebase Hosting",
  "functions": "Firebase Cloud Functions",
  "storage": "Firebase Storage"
}
```

## 📁 프로젝트 구조

```
mvp_project_32/
├── 📁 public/
│   ├── 📁 icons/          # PWA 아이콘들
│   ├── manifest.json      # PWA 매니페스트
│   └── offline.html       # 오프라인 페이지
├── 📁 src/
│   ├── 📁 components/     # 재사용 가능한 컴포넌트
│   │   ├── 📁 AI/         # AI 관련 컴포넌트
│   │   ├── 📁 Dashboard/  # 대시보드 컴포넌트  
│   │   ├── 📁 ExternalSystems/ # 외부연동 컴포넌트
│   │   └── 📁 PWA/        # PWA 관련 컴포넌트
│   ├── 📁 hooks/          # 커스텀 React Hooks
│   ├── 📁 pages/          # 페이지 컴포넌트
│   ├── 📁 data/           # 정적 데이터
│   ├── firebase.js        # Firebase 설정
│   └── App.jsx           # 메인 앱 컴포넌트
├── sw.js                 # Service Worker
└── package.json          # 프로젝트 dependencies
```

## 🔧 설치 및 실행

### 필수 요구사항
- Node.js 18+ 
- npm 또는 yarn
- Firebase 프로젝트 설정

### 1. 프로젝트 클론
```bash
git clone https://github.com/mxten777/mvp_project_32.git
cd mvp_project_32
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

🌐 **개발 서버**: http://localhost:5173

## 📈 개발 진행 상황

### ✅ 완료된 기능 (8/12)
1. ✅ Premium Dashboard 구현
2. ✅ Visual UI 개선 
3. ✅ ESLint 오류 해결
4. ✅ AI 챗봇/추천 시스템
5. ✅ 실시간 모니터링
6. ✅ 고급 데이터 분석
7. ✅ PWA/모바일 최적화
8. ✅ 외부 시스템 연동

### 🔄 진행 중 (1/12)
9. 🔄 프로젝트 문서화

### 📋 계획된 기능 (3/12)
10. 📋 보안 강화
11. 📋 성능 최적화 
12. 📋 API 통합 테스트

**진행률: 66.7% (8/12 완료)**

## 🌟 특별 감사

이 프로젝트는 **복지용품 접근성 향상**이라는 사회적 가치를 실현하기 위해 개발되었습니다. 
모든 사용자가 **편리하고 안전하게** 복지용품을 이용할 수 있도록 지속적으로 개선해 나가겠습니다.

**함께 만들어가는 더 나은 복지 서비스** 🙏

---

**Made with ❤️ by MVP Development Team**  
*Last Updated: 2025.10.11*
