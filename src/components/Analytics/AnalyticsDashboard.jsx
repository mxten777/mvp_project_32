import React from 'react';

/**
 * 분석 지표 카드
 * 주요 지표를 명확하게 표시
 */
const AnalyticsMetricCard = ({ 
  title, 
  value, 
  unit, 
  icon, 
  trend, 
  trendValue, 
  color = 'blue',
  description 
}) => {
  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
      red: 'bg-red-50 text-red-600 border-red-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200'
    };
    return colors[color] || colors.blue;
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  return (
    <div className={`p-6 rounded-xl border-2 transition-all hover:shadow-md ${getColorClasses(color)}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        {trend && (
          <div className={`text-sm font-medium ${getTrendColor(trend)}`}>
            {getTrendIcon(trend)} {trendValue}%
          </div>
        )}
      </div>
      
      <div className="mb-2">
        <h3 className="text-2xl font-bold">
          {typeof value === 'number' ? value.toLocaleString() : value}
          {unit && <span className="text-lg font-normal ml-1">{unit}</span>}
        </h3>
      </div>
      
      <p className="text-sm font-medium opacity-80">{title}</p>
      {description && (
        <p className="text-xs opacity-60 mt-1">{description}</p>
      )}
    </div>
  );
};

/**
 * 기간 선택기
 * 분석 기간을 쉽게 선택할 수 있는 컴포넌트
 */
const PeriodSelector = ({ selectedPeriod, onPeriodChange, isLoading }) => {
  const periods = [
    { value: '7days', label: '최근 7일', icon: '📅' },
    { value: '30days', label: '최근 30일', icon: '📆' },
    { value: '90days', label: '최근 3개월', icon: '🗓️' },
    { value: '365days', label: '최근 1년', icon: '📋' }
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border">
      <h3 className="text-lg font-bold text-gray-800 mb-3">
        📊 분석 기간 선택
      </h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {periods.map((period) => (
          <button
            key={period.value}
            onClick={() => onPeriodChange(period.value)}
            disabled={isLoading}
            className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
              selectedPeriod === period.value
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 text-gray-700'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-sm'}`}
          >
            <div className="text-lg mb-1">{period.icon}</div>
            <div>{period.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * 예측 분석 카드
 * 미래 예측 데이터를 표시
 */
const PredictiveAnalysisCard = ({ predictions }) => {
  if (!predictions) return null;

  const predictionItems = [
    { 
      period: '내일', 
      value: predictions.tomorrow, 
      icon: '🌅',
      description: '예상 대여 건수'
    },
    { 
      period: '다음 주', 
      value: predictions.nextWeek, 
      icon: '📅',
      description: '주간 평균 예상'
    },
    { 
      period: '다음 달', 
      value: predictions.nextMonth, 
      icon: '🗓️',
      description: '월간 평균 예상'
    }
  ];

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 rounded-xl text-white">
      <h3 className="text-xl font-bold mb-4">
        🔮 AI 예측 분석
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {predictionItems.map((item, index) => (
          <div 
            key={index}
            className="bg-white bg-opacity-20 p-4 rounded-lg backdrop-blur-sm"
          >
            <div className="text-2xl mb-2">{item.icon}</div>
            <div className="text-2xl font-bold mb-1">
              {item.value.toLocaleString()}건
            </div>
            <div className="text-sm opacity-90">{item.period}</div>
            <div className="text-xs opacity-75 mt-1">{item.description}</div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-white bg-opacity-10 rounded-lg">
        <p className="text-sm opacity-90">
          💡 AI 예측은 최근 7일간의 데이터를 기반으로 합니다.
          실제 결과는 다양한 요인에 따라 달라질 수 있습니다.
        </p>
      </div>
    </div>
  );
};

/**
 * 사용자 세그먼트 분석
 * 사용자 그룹별 분석 결과 표시
 */
const UserSegmentAnalysis = ({ segments }) => {
  if (!segments) return null;

  const getSegmentColor = (index) => {
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500'];
    return colors[index % colors.length];
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        👥 사용자 세그먼트 분석
      </h3>
      
      <div className="space-y-4">
        {segments.map((segment, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div 
                  className={`w-4 h-4 rounded-full ${getSegmentColor(index)}`}
                ></div>
                <h4 className="font-bold text-gray-800">{segment.segment}</h4>
              </div>
              <div className="text-right">
                <span className="text-lg font-bold text-gray-800">
                  {segment.count.toLocaleString()}명
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  ({segment.percentage}%)
                </span>
              </div>
            </div>
            
            {/* 진행률 바 */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div
                className={`h-2 rounded-full ${getSegmentColor(index)}`}
                style={{ width: `${segment.percentage}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-sm text-gray-600">
              <span>평균 세션 시간: {segment.avgSessionTime}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 인사이트 카드
 * 분석에서 도출된 주요 인사이트 표시
 */
const InsightCard = ({ insights }) => {
  const insightIcons = ['💡', '📊', '🎯', '⚡', '🔍'];
  
  return (
    <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl">
      <h3 className="text-xl font-bold text-yellow-800 mb-4">
        🧠 주요 인사이트
      </h3>
      
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <span className="text-xl">{insightIcons[index % insightIcons.length]}</span>
            <div>
              <h4 className="font-medium text-gray-800 mb-1">{insight.title}</h4>
              <p className="text-sm text-gray-600">{insight.description}</p>
              {insight.recommendation && (
                <p className="text-sm text-blue-600 mt-1 font-medium">
                  💡 추천: {insight.recommendation}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 로딩 상태 표시
 * 데이터 로딩 중 표시할 컴포넌트
 */
const AnalyticsLoadingState = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-gray-100 rounded-xl h-32 animate-pulse"></div>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-100 rounded-xl h-80 animate-pulse"></div>
        ))}
      </div>
      
      <div className="text-center py-8">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-gray-500 font-medium">데이터를 분석하고 있습니다...</p>
        <p className="text-sm text-gray-400 mt-1">잠시만 기다려주세요</p>
      </div>
    </div>
  );
};

export {
  AnalyticsMetricCard,
  PeriodSelector,
  PredictiveAnalysisCard,
  UserSegmentAnalysis,
  InsightCard,
  AnalyticsLoadingState
};