# OG 이미지 생성 가이드

## 복지용품 대여 서비스 Open Graph 이미지

### 이미지 스펙
- **크기**: 1200 x 630 픽셀 (Facebook/Twitter 권장)
- **형식**: JPG 또는 PNG
- **파일명**: og-image.jpg
- **위치**: /public/og-image.jpg

### 디자인 요구사항

#### 배경
- 프리미엄 그라데이션: primary-50 (#eff6ff) → secondary-50 (#f0fdf4)
- 또는 깔끔한 흰색 배경

#### 텍스트 구성
1. **메인 타이틀**: "복지용품 대여 서비스"
   - 폰트: 굵은 산세리프 (예: Inter, Noto Sans KR)
   - 색상: primary-700 (#1d4ed8)
   - 크기: 48px

2. **서브 타이틀**: "시군구 주민을 위한 공공 서비스"
   - 폰트: 일반 산세리프
   - 색상: neutral-600 (#525252)
   - 크기: 32px

3. **키워드**: "휠체어 • 보행보조기 • 온라인 신청"
   - 색상: secondary-600 (#16a34a)
   - 크기: 24px

#### 아이콘/그래픽
- 휠체어 아이콘 또는 복지 관련 심볼
- 정부/공공기관 느낌의 깔끔한 디자인
- 신뢰감을 주는 색상 조합

#### 브랜딩
- 하단 우측: 시군구청 로고 (있다면)
- 좌측 하단: gov.kr 도메인 표시

### 생성 도구 추천
1. **Canva**: 무료 템플릿 활용
2. **Figma**: 정밀한 디자인
3. **Adobe Photoshop**: 전문적인 편집
4. **온라인 OG 이미지 생성기**: 
   - https://www.canva.com/create/open-graph-images/
   - https://www.bannerbear.com/tools/social-media-preview-generator/

### 현재 상태
❌ og-image.jpg 파일이 아직 생성되지 않음
✅ HTML meta 태그에서 이미지 경로 설정 완료

### 다음 단계
1. 위 가이드를 따라 이미지 생성
2. /public/og-image.jpg 위치에 저장
3. 브라우저에서 미리보기 테스트
4. Facebook Open Graph Debugger로 검증
   - https://developers.facebook.com/tools/debug/

### 대체 텍스트
이미지를 생성할 수 없는 경우, 기본 파비콘이나 단색 배경의 텍스트 이미지로 대체 가능