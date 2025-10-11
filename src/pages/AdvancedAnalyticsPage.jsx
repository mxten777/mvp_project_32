import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDataAnalytics, useUserBehaviorAnalytics } from '../hooks/useDataAnalytics';
import {
  TrendAnalysisChart,
  CategoryChart,
  ConversionFunnelChart,
  WeeklyPatternChart
} from '../components/Analytics/AnalyticsCharts';
import {
  AnalyticsMetricCard,
  PeriodSelector,
  PredictiveAnalysisCard,
  UserSegmentAnalysis,
  InsightCard,
  AnalyticsLoadingState
} from '../components/Analytics/AnalyticsDashboard';

/**
 * 고급 데이터 분석 페이지
 * 복잡한 분석을 직관적이고 이해하기 쉽게 표현
 */
const AdvancedAnalyticsPage = () => {
  const [selectedChart, setSelectedChart] = useState('rentals');
  
  // 데이터 분석 훅 사용
  const {
    data: rawData,
    isLoading,
    selectedPeriod,
    setSelectedPeriod,
    trendAnalysis,
    predictiveAnalysis,
    categoryAnalysis,
    peakAnalysis,
    formatCurrency
  } = useDataAnalytics();

  // 사용자 행동 분석 훅 사용
  const {
    behaviorData,
    isAnalyzing
  } = useUserBehaviorAnalytics();

  // 차트 메트릭 옵션
  const chartMetrics = [
    { value: 'rentals', label: '대여 건수', icon: '📝' },
    { value: 'revenue', label: '수익', icon: '💰' },
    { value: 'satisfaction', label: '만족도', icon: '⭐' }
  ];

  // 주요 인사이트 생성
  const generateInsights = () => {
    if (!trendAnalysis || !peakAnalysis || !categoryAnalysis) return [];

    const insights = [
      {
        title: `${peakAnalysis.peakDay}요일이 가장 활발합니다`,
        description: `주간 분석 결과 ${peakAnalysis.peakDay}요일에 대여 활동이 가장 많이 발생합니다.`,
        recommendation: `${peakAnalysis.peakDay}요일에 추가 스태프 배치를 고려해보세요.`
      },
      {
        title: '휠체어 카테고리가 가장 인기입니다',
        description: `전체 대여의 ${categoryAnalysis.wheelchair.percentage}%를 차지하며 가장 높은 수요를 보입니다.`,
        recommendation: '휠체어 재고 확보 및 다양한 모델 준비를 권장합니다.'
      },
      {
        title: `대여 건수가 ${Math.abs(trendAnalysis.rentals.change)}% ${trendAnalysis.rentals.trend === 'up' ? '증가' : '감소'}했습니다`,
        description: '최근 기간 대비 대여 트렌드 변화가 관찰됩니다.',
        recommendation: trendAnalysis.rentals.trend === 'up' 
          ? '증가 추세를 유지하기 위한 마케팅 활동을 강화하세요.'
          : '감소 원인을 분석하고 개선 방안을 모색하세요.'
      }
    ];

    return insights;
  };

  // 로딩 상태 처리
  if (isLoading || isAnalyzing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-blue-600 hover:text-blue-700">
                ← 대시보드
              </Link>
              <h1 className="text-3xl font-bold text-gray-800">
                📊 고급 데이터 분석
              </h1>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-8">
          <AnalyticsLoadingState />
        </div>
      </div>
    );
  }

  const insights = generateInsights();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                to="/dashboard" 
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                ← 대시보드
              </Link>
              <h1 className="text-3xl font-bold text-gray-800">
                📊 고급 데이터 분석
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Link
                to="/realtime"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                ⚡ 실시간 모니터링
              </Link>
              <Link
                to="/ai-recommendation"
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                🤖 AI 추천
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 기간 선택기 */}
        <div className="mb-8">
          <PeriodSelector
            selectedPeriod={selectedPeriod}
            onPeriodChange={setSelectedPeriod}
            isLoading={isLoading}
          />
        </div>

        {/* 주요 지표 카드 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            📈 핵심 성과 지표 (KPI)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnalyticsMetricCard
              title="총 대여 건수"
              value={rawData.reduce((sum, day) => sum + day.rentals, 0)}
              unit="건"
              icon="📝"
              color="blue"
              trend={trendAnalysis?.rentals.trend}
              trendValue={trendAnalysis?.rentals.change}
              description={`${selectedPeriod.replace('days', '')}일간 누적`}
            />
            <AnalyticsMetricCard
              title="총 수익"
              value={formatCurrency(rawData.reduce((sum, day) => sum + day.revenue, 0))}
              icon="💰"
              color="green"
              trend={trendAnalysis?.revenue.trend}
              trendValue={trendAnalysis?.revenue.change}
              description="수익 합계"
            />
            <AnalyticsMetricCard
              title="평균 만족도"
              value={(rawData.reduce((sum, day) => sum + day.satisfaction, 0) / rawData.length).toFixed(1)}
              unit="%"
              icon="⭐"
              color="yellow"
              trend={trendAnalysis?.satisfaction.trend}
              trendValue={trendAnalysis?.satisfaction.change}
              description="고객 만족도 평균"
            />
            <AnalyticsMetricCard
              title="피크 요일"
              value={peakAnalysis?.peakDay}
              icon="📅"
              color="purple"
              description="가장 활발한 요일"
            />
          </div>
        </div>

        {/* 예측 분석 */}
        {predictiveAnalysis && (
          <div className="mb-8">
            <PredictiveAnalysisCard predictions={predictiveAnalysis} />
          </div>
        )}

        {/* 차트 메트릭 선택기 */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            📈 트렌드 분석
          </h2>
          <div className="flex gap-3 mb-6">
            {chartMetrics.map((metric) => (
              <button
                key={metric.value}
                onClick={() => setSelectedChart(metric.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  selectedChart === metric.value
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300'
                }`}
              >
                <span>{metric.icon}</span>
                <span className="font-medium">{metric.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 트렌드 차트 */}
        <div className="mb-8">
          <TrendAnalysisChart 
            data={rawData} 
            selectedMetric={selectedChart}
          />
        </div>

        {/* 분석 차트들 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <CategoryChart categoryData={categoryAnalysis} />
          <WeeklyPatternChart weeklyData={peakAnalysis?.weeklyPattern} />
        </div>

        {/* 사용자 행동 분석 */}
        {behaviorData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <ConversionFunnelChart funnelData={behaviorData.conversionFunnel} />
            <UserSegmentAnalysis segments={behaviorData.userSegments} />
          </div>
        )}

        {/* 인사이트 카드 */}
        <div className="mb-8">
          <InsightCard insights={insights} />
        </div>

        {/* 추가 분석 도구 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            🔧 추가 분석 도구
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2">📊 세부 리포트</h4>
              <p className="text-sm text-blue-600 mb-3">
                상세한 분석 리포트를 PDF로 다운로드할 수 있습니다.
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                리포트 생성
              </button>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-bold text-green-800 mb-2">📈 A/B 테스트</h4>
              <p className="text-sm text-green-600 mb-3">
                새로운 기능이나 디자인의 효과를 측정해보세요.
              </p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                테스트 설정
              </button>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2">🎯 목표 설정</h4>
              <p className="text-sm text-purple-600 mb-3">
                비즈니스 목표를 설정하고 진행상황을 추적하세요.
              </p>
              <button className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors">
                목표 관리
              </button>
            </div>
          </div>
        </div>

        {/* 도움말 섹션 */}
        <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h4 className="font-bold text-gray-800 mb-3">💡 분석 해석 가이드</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h5 className="font-medium text-gray-800 mb-2">📈 트렌드 분석</h5>
              <ul className="space-y-1">
                <li>• 상승 추세는 녹색으로 표시됩니다</li>
                <li>• 하락 추세는 빨간색으로 표시됩니다</li>
                <li>• 백분율은 이전 기간 대비 변화율입니다</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium text-gray-800 mb-2">🔮 예측 분석</h5>
              <ul className="space-y-1">
                <li>• AI가 과거 데이터를 기반으로 예측합니다</li>
                <li>• 외부 요인으로 인해 차이가 날 수 있습니다</li>
                <li>• 참고용으로만 활용하시기 바랍니다</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedAnalyticsPage;