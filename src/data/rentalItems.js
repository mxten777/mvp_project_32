// 복지용품 대여 서비스 - 전체 물품 데이터베이스

export const rentalItems = [
  // 이동보조용품
  {
    id: 1,
    name: '수동 휠체어',
    category: 'mobility',
    categoryName: '이동보조용품',
    description: '수동으로 조작하는 기본형 휠체어로, 실내외 모든 환경에서 사용 가능합니다.',
    detailedDescription: '가벼운 알루미늄 소재로 제작되어 휴대가 간편하며, 접이식 구조로 보관과 운반이 용이합니다. 안전벨트와 발받침대가 포함되어 있어 안전한 이용이 가능합니다.',
    features: [
      '접이식 구조로 보관 편리',
      '경량 알루미늄 소재',
      '안전벨트 및 브레이크 장착',
      '발받침대 높이 조절 가능'
    ],
    specifications: {
      weight: '15kg',
      maxLoad: '100kg',
      seatWidth: '45cm',
      wheelSize: '24인치'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 7
    },
    eligibility: ['거동불편자', '일시적 보행 어려움', '의사 진단서 보유자'],
    precautions: [
      '사용 전 브레이크 작동 확인',
      '경사로에서 주의하여 사용',
      '정기적인 청소 및 점검 필요'
    ],
    available: true,
    popularity: 5,
    image: '/images/wheelchair-manual.jpg',
    category_priority: 1
  },
  {
    id: 2,
    name: '전동 휠체어',
    category: 'mobility',
    categoryName: '이동보조용품',
    description: '전동으로 구동되는 고급형 휠체어로, 장거리 이동에 적합합니다.',
    detailedDescription: '충전식 배터리로 작동하며, 조이스틱으로 간편하게 조작할 수 있습니다. 최대 20km 연속 주행이 가능하며, 다양한 지형에서 안정적인 주행을 제공합니다.',
    features: [
      '조이스틱 간편 조작',
      '최대 20km 연속 주행',
      '충전식 리튬배터리',
      '다중 속도 조절',
      '후진 경고음 내장'
    ],
    specifications: {
      weight: '45kg',
      maxLoad: '120kg',
      batteryLife: '20km',
      chargingTime: '6시간',
      maxSpeed: '6km/h'
    },
    rentalPeriod: {
      min: 3,
      max: 30,
      recommended: 14
    },
    eligibility: ['중증 거동불편자', '장애인 등록증 보유자', '의사 소견서 필수'],
    precautions: [
      '배터리 완전 충전 후 사용',
      '빗길이나 젖은 바닥에서 사용 금지',
      '정기적인 배터리 점검 필요',
      '무게 제한 준수'
    ],
    available: true,
    popularity: 4,
    image: '/images/wheelchair-electric.jpg',
    category_priority: 2
  },
  {
    id: 3,
    name: '4발 보행기',
    category: 'mobility',
    categoryName: '이동보조용품',
    description: '안정적인 4점 지지로 보행을 도와주는 기본형 보행기입니다.',
    detailedDescription: '고령자나 보행이 불안정한 분들을 위한 4점 지지 보행기로, 높이 조절이 가능하여 사용자의 체형에 맞게 설정할 수 있습니다.',
    features: [
      '7단계 높이 조절',
      '논슬립 고무 팁',
      '경량 알루미늄 소재',
      '접이식 구조'
    ],
    specifications: {
      weight: '2.5kg',
      maxLoad: '136kg',
      height: '81-94cm',
      width: '61cm'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 14
    },
    eligibility: ['보행 불안정자', '수술 후 재활자', '고령자'],
    precautions: [
      '사용자 체중 제한 준수',
      '고무 팁 마모 상태 확인',
      '높이 조절 후 고정 확인'
    ],
    available: true,
    popularity: 5,
    image: '/images/walker-4leg.jpg',
    category_priority: 3
  },
  {
    id: 4,
    name: '2발 보행기 (바퀴형)',
    category: 'mobility',
    categoryName: '이동보조용품',
    description: '앞바퀴가 달린 보행기로 부드러운 이동이 가능합니다.',
    detailedDescription: '앞쪽에 바퀴가 달려 있어 밀면서 걸을 수 있으며, 브레이크 기능이 있어 안전합니다. 접이식 구조로 보관이 용이합니다.',
    features: [
      '5인치 앞바퀴',
      '핸드 브레이크',
      '높이 조절 가능',
      '접이식 구조',
      '수납 바구니 포함'
    ],
    specifications: {
      weight: '3.2kg',
      maxLoad: '136kg',
      wheelSize: '5인치',
      height: '79-89cm'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 10
    },
    eligibility: ['보행 보조 필요자', '재활 치료자', '고령자'],
    precautions: [
      '브레이크 작동 상태 확인',
      '바퀴 마모 상태 점검',
      '경사로에서 주의 사용'
    ],
    available: true,
    popularity: 4,
    image: '/images/walker-2wheel.jpg',
    category_priority: 4
  },
  {
    id: 5,
    name: '지팡이 (4점 지지형)',
    category: 'mobility',
    categoryName: '이동보조용품',
    description: '4개의 지지점으로 안정성을 높인 지팡이입니다.',
    detailedDescription: '단일 지팡이보다 안정적이며, 높이 조절이 가능하여 사용자에게 최적화된 사용이 가능합니다.',
    features: [
      '4점 지지로 안정성 향상',
      '10단계 높이 조절',
      '인체공학적 손잡이',
      '논슬립 고무 팁'
    ],
    specifications: {
      weight: '0.8kg',
      maxLoad: '136kg',
      height: '71-94cm',
      baseSize: '23cm x 15cm'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 7
    },
    eligibility: ['경미한 보행 불편자', '균형감각 저하자', '재활 치료자'],
    precautions: [
      '지지점 고무 팁 상태 확인',
      '적정 높이 조절',
      '젖은 바닥에서 주의'
    ],
    available: true,
    popularity: 3,
    image: '/images/cane-quad.jpg',
    category_priority: 5
  },

  // 일상생활용품
  {
    id: 6,
    name: '목욕 의자',
    category: 'daily',
    categoryName: '일상생활용품',
    description: '안전한 목욕을 위한 높이 조절 가능한 목욕 의자입니다.',
    detailedDescription: '미끄럼 방지 기능이 있는 다리와 배수 구멍이 있는 시트로 안전하고 위생적인 목욕이 가능합니다.',
    features: [
      '6단계 높이 조절',
      '미끄럼 방지 다리',
      '배수 구멍이 있는 시트',
      '등받이 지지대',
      '팔걸이 분리 가능'
    ],
    specifications: {
      weight: '3.5kg',
      maxLoad: '136kg',
      seatHeight: '35-53cm',
      seatSize: '46cm x 41cm'
    },
    rentalPeriod: {
      min: 3,
      max: 30,
      recommended: 14
    },
    eligibility: ['목욕 시 지지 필요자', '균형감각 저하자', '수술 후 회복자'],
    precautions: [
      '조립 상태 점검',
      '높이 고정 확인',
      '정기적인 청소 및 소독'
    ],
    available: true,
    popularity: 4,
    image: '/images/bath-chair.jpg',
    category_priority: 1
  },
  {
    id: 7,
    name: '변기 안전 손잡이',
    category: 'daily',
    categoryName: '일상생활용품',
    description: '변기 옆에 설치하는 안전 손잡이로 앉고 일어서기를 도와줍니다.',
    detailedDescription: '변기에 클램프 방식으로 고정되며, 높이와 각도 조절이 가능하여 사용자에게 맞게 설정할 수 있습니다.',
    features: [
      '클램프 방식 고정',
      '높이 및 각도 조절',
      '패딩 처리된 손잡이',
      '내구성 있는 스틸 프레임'
    ],
    specifications: {
      weight: '2.8kg',
      maxLoad: '136kg',
      height: '66-81cm',
      adjustment: '360도 회전'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 14
    },
    eligibility: ['하지 근력 저하자', '관절염 환자', '수술 후 회복자'],
    precautions: [
      '변기 고정 상태 확인',
      '체중 제한 준수',
      '정기적인 나사 조임 점검'
    ],
    available: true,
    popularity: 5,
    image: '/images/toilet-rail.jpg',
    category_priority: 2
  },
  {
    id: 8,
    name: '침대 안전 손잡이',
    category: 'daily',
    categoryName: '일상생활용품',
    description: '침대 옆에 설치하여 침대에서 일어나기를 도와주는 손잡이입니다.',
    detailedDescription: '침대 매트리스 아래로 고정되는 방식으로, 침대에서 안전하게 일어날 수 있도록 지지해줍니다.',
    features: [
      '매트리스 고정 방식',
      '높이 조절 가능',
      '논슬립 베이스',
      'LED 조명 내장'
    ],
    specifications: {
      weight: '4.2kg',
      maxLoad: '136kg',
      height: '46-56cm',
      railLength: '51cm'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 14
    },
    eligibility: ['기상 시 지지 필요자', '낙상 위험자', '고령자'],
    precautions: [
      '매트리스 두께 확인',
      '고정 상태 점검',
      '체중 제한 준수'
    ],
    available: true,
    popularity: 4,
    image: '/images/bed-rail.jpg',
    category_priority: 3
  },

  // 의료보조용품
  {
    id: 9,
    name: '산소포화도 측정기',
    category: 'medical',
    categoryName: '의료보조용품',
    description: '손가락에 끼워 산소포화도와 맥박을 측정하는 기기입니다.',
    detailedDescription: '비침습적 방법으로 혈중 산소포화도와 맥박수를 즉시 측정할 수 있으며, LCD 디스플레이로 결과를 확인할 수 있습니다.',
    features: [
      'LED 디스플레이',
      '자동 전원 차단',
      '다방향 화면 표시',
      '저전력 설계',
      '알람 기능'
    ],
    specifications: {
      weight: '50g',
      accuracy: '±2%',
      batteryLife: '30시간',
      measurement: 'SpO2, 맥박'
    },
    rentalPeriod: {
      min: 1,
      max: 14,
      recommended: 7
    },
    eligibility: ['호흡기 질환자', '심장 질환자', '의료진 처방자'],
    precautions: [
      '손가락 청결 상태 유지',
      '매니큐어 제거 후 사용',
      '배터리 잔량 확인'
    ],
    available: true,
    popularity: 3,
    image: '/images/pulse-oximeter.jpg',
    category_priority: 1
  },
  {
    id: 10,
    name: '혈압 측정기',
    category: 'medical',
    categoryName: '의료보조용품',
    description: '가정에서 쉽게 혈압을 측정할 수 있는 자동 혈압 측정기입니다.',
    detailedDescription: '원터치 버튼으로 간편하게 혈압과 맥박을 측정할 수 있으며, 측정 결과를 메모리에 저장할 수 있습니다.',
    features: [
      '원터치 자동 측정',
      '90회 메모리 저장',
      '불규칙 맥박 감지',
      '큰 글씨 LCD 화면',
      '평균값 계산 기능'
    ],
    specifications: {
      weight: '1.2kg',
      cuffSize: '22-42cm',
      accuracy: '±3mmHg',
      memory: '90회'
    },
    rentalPeriod: {
      min: 3,
      max: 30,
      recommended: 14
    },
    eligibility: ['고혈압 환자', '심장 질환자', '정기 모니터링 필요자'],
    precautions: [
      '올바른 자세로 측정',
      '커프 사이즈 확인',
      '정기적인 교정 필요'
    ],
    available: false,
    popularity: 5,
    image: '/images/blood-pressure.jpg',
    category_priority: 2
  },
  {
    id: 11,
    name: '혈당 측정기',
    category: 'medical',
    categoryName: '의료보조용품',
    description: '당뇨병 환자를 위한 휴대용 혈당 측정기입니다.',
    detailedDescription: '소량의 혈액으로 신속하게 혈당을 측정할 수 있으며, 측정 결과를 저장하여 혈당 관리에 도움을 줍니다.',
    features: [
      '5초 신속 측정',
      '500회 메모리 저장',
      '평균값 계산',
      '알람 설정 가능',
      '컴팩트 사이즈'
    ],
    specifications: {
      weight: '150g',
      measurementTime: '5초',
      sampleSize: '0.6μL',
      memory: '500회'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 30
    },
    eligibility: ['당뇨병 환자', '혈당 관리 필요자', '의료진 처방자'],
    precautions: [
      '채혈침 교체 필수',
      '청결한 환경에서 사용',
      '시험지 보관 주의'
    ],
    available: true,
    popularity: 4,
    image: '/images/glucometer.jpg',
    category_priority: 3
  },

  // 재활치료용품
  {
    id: 12,
    name: '평행봉',
    category: 'rehabilitation',
    categoryName: '재활치료용품',
    description: '보행 재활 훈련을 위한 조립식 평행봉입니다.',
    detailedDescription: '높이와 폭을 조절할 수 있는 평행봉으로, 안전한 보행 재활 훈련을 위해 설계되었습니다.',
    features: [
      '높이 및 폭 조절',
      '미끄럼 방지 베이스',
      '분해 조립 가능',
      '체중 지지 훈련'
    ],
    specifications: {
      length: '3m',
      width: '70-100cm',
      height: '70-95cm',
      maxLoad: '136kg'
    },
    rentalPeriod: {
      min: 7,
      max: 90,
      recommended: 30
    },
    eligibility: ['재활 치료자', '보행 훈련 필요자', '물리치료 처방자'],
    precautions: [
      '평평한 바닥에 설치',
      '조립 상태 점검',
      '전문가 지도 하에 사용'
    ],
    available: true,
    popularity: 2,
    image: '/images/parallel-bars.jpg',
    category_priority: 1
  },
  {
    id: 13,
    name: '매트 훈련용',
    category: 'rehabilitation',
    categoryName: '재활치료용품',
    description: '물리치료 및 재활 운동을 위한 전용 매트입니다.',
    detailedDescription: '충격 흡수 기능이 있는 두꺼운 매트로, 안전한 바닥 운동과 물리치료를 위해 제작되었습니다.',
    features: [
      '5cm 두께 충격 흡수',
      '방수 표면 처리',
      '항균 소재',
      '접이식 구조'
    ],
    specifications: {
      size: '180cm x 120cm',
      thickness: '5cm',
      weight: '8kg',
      material: '고밀도 폼'
    },
    rentalPeriod: {
      min: 3,
      max: 30,
      recommended: 14
    },
    eligibility: ['재활 운동자', '물리치료 환자', '홈 트레이닝 필요자'],
    precautions: [
      '사용 후 청소 필수',
      '날카로운 물건 접촉 금지',
      '직사광선 피해 보관'
    ],
    available: true,
    popularity: 3,
    image: '/images/exercise-mat.jpg',
    category_priority: 2
  },

  // 안전용품
  {
    id: 14,
    name: '미끄럼 방지 매트',
    category: 'safety',
    categoryName: '안전용품',
    description: '욕실이나 주방에서 사용하는 미끄럼 방지 매트입니다.',
    detailedDescription: '바닥에 흡착되는 특수 소재로 제작되어 미끄럼 사고를 예방합니다. 다양한 크기로 제공됩니다.',
    features: [
      '강력한 흡착력',
      '항균 처리',
      '다양한 크기',
      '세탁 가능'
    ],
    specifications: {
      sizes: ['40x60cm', '60x90cm', '80x120cm'],
      material: '실리콘 러버',
      thickness: '3mm'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 14
    },
    eligibility: ['낙상 위험자', '고령자', '젖은 바닥 사용자'],
    precautions: [
      '바닥 청결 상태 확인',
      '정기적인 세탁',
      '마모 상태 점검'
    ],
    available: true,
    popularity: 4,
    image: '/images/anti-slip-mat.jpg',
    category_priority: 1
  },
  {
    id: 15,
    name: '침대 낙상 방지대',
    category: 'safety',
    categoryName: '안전용품',
    description: '침대에서의 낙상을 방지하는 안전 가드입니다.',
    detailedDescription: '침대 옆에 설치하여 수면 중 낙상을 방지하며, 높이 조절이 가능합니다.',
    features: [
      '높이 조절 가능',
      '접이식 구조',
      '매트리스 고정',
      '부드러운 패딩'
    ],
    specifications: {
      length: '150cm',
      height: '35-50cm',
      weight: '3.5kg',
      maxLoad: '50kg'
    },
    rentalPeriod: {
      min: 3,
      max: 30,
      recommended: 14
    },
    eligibility: ['낙상 위험자', '치매 환자', '수면 장애자'],
    precautions: [
      '매트리스 호환성 확인',
      '고정 상태 점검',
      '정기적인 나사 조임'
    ],
    available: true,
    popularity: 3,
    image: '/images/bed-rail-safety.jpg',
    category_priority: 2
  },

  // 보조기구
  {
    id: 16,
    name: '압박 스타킹',
    category: 'support',
    categoryName: '보조기구',
    description: '하지 정맥류 예방 및 부종 완화를 위한 의료용 압박 스타킹입니다.',
    detailedDescription: '의학적으로 설계된 압박 단계로 혈액 순환을 개선하고 부종을 완화합니다.',
    features: [
      '단계별 압박 설계',
      '통기성 소재',
      '다양한 사이즈',
      '항균 처리'
    ],
    specifications: {
      pressure: '15-20mmHg',
      sizes: ['S', 'M', 'L', 'XL'],
      material: '나일론 스판덱스',
      length: '무릎 아래형'
    },
    rentalPeriod: {
      min: 1,
      max: 7,
      recommended: 3
    },
    eligibility: ['하지 부종자', '정맥류 환자', '장시간 서있는 직업'],
    precautions: [
      '올바른 착용법 숙지',
      '피부 상태 확인',
      '개인 위생 철저'
    ],
    available: true,
    popularity: 2,
    image: '/images/compression-socks.jpg',
    category_priority: 1
  },
  {
    id: 17,
    name: '목 보호대',
    category: 'support',
    categoryName: '보조기구',
    description: '목 부상이나 수술 후 목을 보호하는 경추 보호대입니다.',
    detailedDescription: '목의 움직임을 제한하여 안정성을 제공하며, 통기성이 좋은 소재로 제작되었습니다.',
    features: [
      '조절 가능한 높이',
      '통기성 패딩',
      '벨크로 고정',
      '세탁 가능한 커버'
    ],
    specifications: {
      height: '8-12cm',
      circumference: '32-48cm',
      weight: '200g',
      material: '폴리우레탄 폼'
    },
    rentalPeriod: {
      min: 1,
      max: 14,
      recommended: 7
    },
    eligibility: ['목 부상자', '수술 후 회복자', '경추 질환자'],
    precautions: [
      '의사 처방 하에 사용',
      '피부 트러블 확인',
      '적정 압박 유지'
    ],
    available: true,
    popularity: 2,
    image: '/images/neck-brace.jpg',
    category_priority: 2
  },

  // 기타 편의용품
  {
    id: 18,
    name: '리치 그래버 (집게)',
    category: 'convenience',
    categoryName: '편의용품',
    description: '높은 곳이나 바닥의 물건을 집을 수 있는 연장 집게입니다.',
    detailedDescription: '허리를 굽히지 않고도 물건을 집을 수 있어 일상생활의 편의성을 높여줍니다.',
    features: [
      '76cm 긴 손잡이',
      '회전 가능한 집게',
      '자석 팁',
      '인체공학적 손잡이'
    ],
    specifications: {
      length: '76cm',
      gripStrength: '2.3kg',
      weight: '300g',
      material: '알루미늄'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 7
    },
    eligibility: ['허리 질환자', '관절염 환자', '거동 불편자'],
    precautions: [
      '무거운 물건 집기 금지',
      '집게 부분 상태 확인',
      '정기적인 청소'
    ],
    available: true,
    popularity: 4,
    image: '/images/reacher-grabber.jpg',
    category_priority: 1
  },
  {
    id: 19,
    name: '신발 착용 보조기',
    category: 'convenience',
    categoryName: '편의용품',
    description: '허리를 굽히지 않고 신발을 신을 수 있도록 도와주는 보조기구입니다.',
    detailedDescription: '긴 손잡이가 달린 신발 착용 보조기로, 관절염이나 허리 문제가 있는 분들에게 유용합니다.',
    features: [
      '60cm 긴 손잡이',
      '미끄러운 표면',
      '다양한 신발 호환',
      '벽걸이 후크'
    ],
    specifications: {
      length: '60cm',
      width: '15cm',
      weight: '150g',
      material: '플라스틱'
    },
    rentalPeriod: {
      min: 1,
      max: 30,
      recommended: 14
    },
    eligibility: ['관절염 환자', '허리 디스크 환자', '임산부'],
    precautions: [
      '적절한 신발만 사용',
      '표면 손상 확인',
      '청결 상태 유지'
    ],
    available: true,
    popularity: 3,
    image: '/images/shoe-horn.jpg',
    category_priority: 2
  },
  {
    id: 20,
    name: '휴대용 산소통',
    category: 'medical',
    categoryName: '의료보조용품',
    description: '호흡기 질환자를 위한 휴대용 산소 공급 장치입니다.',
    detailedDescription: '경량 알루미늄 소재의 휴대용 산소통으로, 외출 시에도 안정적인 산소 공급이 가능합니다.',
    features: [
      '경량 알루미늄 소재',
      '압력 조절 밸브',
      '휴대용 케이스',
      '잔량 표시계'
    ],
    specifications: {
      capacity: '2L',
      weight: '2.5kg',
      duration: '4-6시간',
      flowRate: '0.5-4L/min'
    },
    rentalPeriod: {
      min: 1,
      max: 7,
      recommended: 3
    },
    eligibility: ['호흡기 질환자', '산소치료 처방자', '의료진 승인자'],
    precautions: [
      '의료진 지도 하에 사용',
      '화기 근처 사용 금지',
      '정기적인 점검 필요'
    ],
    available: false,
    popularity: 2,
    image: '/images/portable-oxygen.jpg',
    category_priority: 4
  }
];

// 카테고리별 분류
export const categories = {
  mobility: {
    name: '이동보조용품',
    description: '휠체어, 보행기, 지팡이 등 이동을 도와주는 용품',
    icon: '🦽',
    color: 'primary'
  },
  daily: {
    name: '일상생활용품',
    description: '목욕, 화장실 등 일상생활을 편리하게 해주는 용품',
    icon: '🛁',
    color: 'secondary'
  },
  medical: {
    name: '의료보조용품',
    description: '혈압, 혈당, 산소포화도 측정 등 건강관리 용품',
    icon: '🩺',
    color: 'red'
  },
  rehabilitation: {
    name: '재활치료용품',
    description: '물리치료와 재활 운동을 위한 전문 용품',
    icon: '🏃‍♂️',
    color: 'green'
  },
  safety: {
    name: '안전용품',
    description: '낙상 방지, 미끄럼 방지 등 안전을 위한 용품',
    icon: '🛡️',
    color: 'amber'
  },
  support: {
    name: '보조기구',
    description: '신체 부위별 지지 및 보호를 위한 보조기구',
    icon: '🦵',
    color: 'purple'
  },
  convenience: {
    name: '편의용품',
    description: '일상생활의 편의성을 높여주는 보조 도구',
    icon: '🔧',
    color: 'blue'
  }
};

// 인기 순으로 정렬된 아이템
export const getPopularItems = (limit = 5) => {
  return rentalItems
    .filter(item => item.available)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
};

// 카테고리별 아이템 조회
export const getItemsByCategory = (category) => {
  return rentalItems.filter(item => item.category === category);
};

// 검색 기능
export const searchItems = (query) => {
  const lowerQuery = query.toLowerCase();
  return rentalItems.filter(item => 
    item.name.toLowerCase().includes(lowerQuery) ||
    item.description.toLowerCase().includes(lowerQuery) ||
    item.categoryName.toLowerCase().includes(lowerQuery)
  );
};

export default rentalItems;