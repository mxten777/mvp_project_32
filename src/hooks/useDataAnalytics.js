import { useState, useEffect, useMemo } from 'react';

/**
 * 고급 데이터 분석 훅
 * 복잡한 분석을 간단하고 읽기 쉽게 구현
 */
export const useDataAnalytics = () => {
  const [rawData, setRawData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('30days');

  // 시뮬레이션 데이터 생성 (실제 환경에서는 API 호출)
  const generateAnalyticsData = () => {
    const periods = {
      '7days': 7,
      '30days': 30,
      '90days': 90,
      '365days': 365
    };

    const days = periods[selectedPeriod] || 30;
    const data = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      // 요일별 패턴 (월-금이 더 활발)
      const dayOfWeek = date.getDay();
      const weekdayMultiplier = (dayOfWeek >= 1 && dayOfWeek <= 5) ? 1.3 : 0.8;
      
      // 계절성 패턴
      const month = date.getMonth();
      const seasonalMultiplier = month >= 3 && month <= 8 ? 1.2 : 0.9;
      
      const baseRentals = Math.floor(Math.random() * 20 + 30) * weekdayMultiplier * seasonalMultiplier;
      const baseRevenue = baseRentals * (Math.random() * 50000 + 30000);
      
      data.push({
        date: date.toISOString().split('T')[0],
        rentals: Math.floor(baseRentals),
        revenue: Math.floor(baseRevenue),
        returns: Math.floor(baseRentals * 0.8 + Math.random() * 5),
        satisfaction: Math.min(100, Math.max(80, 94 + (Math.random() - 0.5) * 10)),
        activeUsers: Math.floor(Math.random() * 200 + 500),
        newUsers: Math.floor(Math.random() * 20 + 10),
        categories: {
          wheelchair: Math.floor(baseRentals * 0.4),
          bed: Math.floor(baseRentals * 0.3),
          walker: Math.floor(baseRentals * 0.2),
          other: Math.floor(baseRentals * 0.1)
        }
      });
    }

    return data;
  };

  // 데이터 로드
  useEffect(() => {
    setIsLoading(true);
    // 실제 API 호출 시뮬레이션
    setTimeout(() => {
      const data = generateAnalyticsData();
      setRawData(data);
      setIsLoading(false);
    }, 800);
  }, [selectedPeriod]);

  // 트렌드 분석 (지난 기간 대비 증감률)
  const trendAnalysis = useMemo(() => {
    if (rawData.length < 14) return null;

    const halfPoint = Math.floor(rawData.length / 2);
    const firstHalf = rawData.slice(0, halfPoint);
    const secondHalf = rawData.slice(halfPoint);

    const calculateAverage = (data, field) => {
      const sum = data.reduce((acc, item) => acc + item[field], 0);
      return sum / data.length;
    };

    const firstHalfAvg = {
      rentals: calculateAverage(firstHalf, 'rentals'),
      revenue: calculateAverage(firstHalf, 'revenue'),
      satisfaction: calculateAverage(firstHalf, 'satisfaction')
    };

    const secondHalfAvg = {
      rentals: calculateAverage(secondHalf, 'rentals'),
      revenue: calculateAverage(secondHalf, 'revenue'),
      satisfaction: calculateAverage(secondHalf, 'satisfaction')
    };

    return {
      rentals: {
        change: ((secondHalfAvg.rentals - firstHalfAvg.rentals) / firstHalfAvg.rentals * 100).toFixed(1),
        trend: secondHalfAvg.rentals > firstHalfAvg.rentals ? 'up' : 'down'
      },
      revenue: {
        change: ((secondHalfAvg.revenue - firstHalfAvg.revenue) / firstHalfAvg.revenue * 100).toFixed(1),
        trend: secondHalfAvg.revenue > firstHalfAvg.revenue ? 'up' : 'down'
      },
      satisfaction: {
        change: ((secondHalfAvg.satisfaction - firstHalfAvg.satisfaction) / firstHalfAvg.satisfaction * 100).toFixed(1),
        trend: secondHalfAvg.satisfaction > firstHalfAvg.satisfaction ? 'up' : 'down'
      }
    };
  }, [rawData]);

  // 예측 분석 (간단한 선형 회귀)
  const predictiveAnalysis = useMemo(() => {
    if (rawData.length < 7) return null;

    const last7Days = rawData.slice(-7);
    const avgGrowth = last7Days.reduce((acc, curr, index) => {
      if (index === 0) return acc;
      const prevDay = last7Days[index - 1];
      return acc + ((curr.rentals - prevDay.rentals) / prevDay.rentals);
    }, 0) / 6;

    const lastValue = rawData[rawData.length - 1]?.rentals || 0;
    const predicted = {
      tomorrow: Math.max(0, Math.floor(lastValue * (1 + avgGrowth))),
      nextWeek: Math.max(0, Math.floor(lastValue * Math.pow(1 + avgGrowth, 7))),
      nextMonth: Math.max(0, Math.floor(lastValue * Math.pow(1 + avgGrowth, 30)))
    };

    return predicted;
  }, [rawData]);

  // 카테고리별 분석
  const categoryAnalysis = useMemo(() => {
    if (rawData.length === 0) return null;

    const totals = rawData.reduce((acc, day) => {
      acc.wheelchair += day.categories.wheelchair;
      acc.bed += day.categories.bed;
      acc.walker += day.categories.walker;
      acc.other += day.categories.other;
      return acc;
    }, { wheelchair: 0, bed: 0, walker: 0, other: 0 });

    const total = Object.values(totals).reduce((sum, val) => sum + val, 0);

    return {
      wheelchair: { count: totals.wheelchair, percentage: (totals.wheelchair / total * 100).toFixed(1) },
      bed: { count: totals.bed, percentage: (totals.bed / total * 100).toFixed(1) },
      walker: { count: totals.walker, percentage: (totals.walker / total * 100).toFixed(1) },
      other: { count: totals.other, percentage: (totals.other / total * 100).toFixed(1) }
    };
  }, [rawData]);

  // 피크 시간 분석
  const peakAnalysis = useMemo(() => {
    if (rawData.length === 0) return null;

    // 요일별 평균
    const dayOfWeekData = Array(7).fill(0).map(() => ({ total: 0, count: 0 }));
    
    rawData.forEach(day => {
      const dayOfWeek = new Date(day.date).getDay();
      dayOfWeekData[dayOfWeek].total += day.rentals;
      dayOfWeekData[dayOfWeek].count += 1;
    });

    const weeklyAverages = dayOfWeekData.map(day => 
      day.count > 0 ? day.total / day.count : 0
    );

    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];
    const peakDay = weeklyAverages.indexOf(Math.max(...weeklyAverages));

    return {
      peakDay: dayNames[peakDay],
      weeklyPattern: weeklyAverages.map((avg, index) => ({
        day: dayNames[index],
        average: Math.floor(avg)
      }))
    };
  }, [rawData]);

  return {
    // 기본 데이터
    rawData,
    isLoading,
    selectedPeriod,
    setSelectedPeriod,
    
    // 분석 결과
    trendAnalysis,
    predictiveAnalysis,
    categoryAnalysis,
    peakAnalysis,
    
    // 유틸리티 함수
    formatNumber: (num) => num?.toLocaleString() || '0',
    formatCurrency: (num) => `₩${Math.floor(num / 10000).toLocaleString()}만`,
    formatPercent: (num) => `${num}%`
  };
};

/**
 * 사용자 행동 분석 훅
 * 사용자의 행동 패턴을 분석
 */
export const useUserBehaviorAnalytics = () => {
  const [behaviorData, setBehaviorData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    // 사용자 행동 데이터 시뮬레이션
    setTimeout(() => {
      const data = {
        userSegments: [
          { segment: '신규 사용자', count: 245, percentage: 35, avgSessionTime: '8분 32초' },
          { segment: '활성 사용자', count: 312, percentage: 45, avgSessionTime: '15분 18초' },
          { segment: '충성 고객', count: 98, percentage: 14, avgSessionTime: '22분 45초' },
          { segment: '휴면 사용자', count: 41, percentage: 6, avgSessionTime: '3분 12초' }
        ],
        conversionFunnel: [
          { step: '방문', users: 1000, rate: 100 },
          { step: '제품 조회', users: 750, rate: 75 },
          { step: '신청서 작성', users: 450, rate: 45 },
          { step: '신청 완료', users: 280, rate: 28 },
          { step: '대여 완료', users: 245, rate: 24.5 }
        ],
        popularPages: [
          { page: '메인 페이지', views: 5420, bounceRate: 25 },
          { page: '제품 목록', views: 3890, bounceRate: 35 },
          { page: 'AI 추천', views: 2340, bounceRate: 15 },
          { page: '대여 신청', views: 1870, bounceRate: 8 },
          { page: '고객센터', views: 890, bounceRate: 45 }
        ],
        deviceTypes: [
          { type: '모바일', users: 58, sessions: 1240 },
          { type: '데스크톱', users: 35, sessions: 890 },
          { type: '태블릿', users: 7, sessions: 180 }
        ]
      };
      
      setBehaviorData(data);
      setIsAnalyzing(false);
    }, 1000);
  }, []);

  return {
    behaviorData,
    isAnalyzing
  };
};