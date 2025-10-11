import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  LabelList
} from 'recharts';

/**
 * 트렌드 분석 차트
 * 시간에 따른 데이터 변화를 명확하게 표시
 */
const TrendAnalysisChart = ({ data, selectedMetric = 'rentals' }) => {
  // 메트릭별 설정
  const metricConfig = {
    rentals: { 
      color: '#3b82f6', 
      name: '대여 건수', 
      format: (value) => `${value}건` 
    },
    revenue: { 
      color: '#10b981', 
      name: '수익', 
      format: (value) => `₩${Math.floor(value / 10000)}만` 
    },
    satisfaction: { 
      color: '#f59e0b', 
      name: '만족도', 
      format: (value) => `${value.toFixed(1)}%` 
    }
  };

  const config = metricConfig[selectedMetric];

  // 데이터 포맷팅
  const chartData = data.map(item => ({
    date: new Date(item.date).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
    value: item[selectedMetric],
    fullDate: item.date
  }));

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-800">{label}</p>
          <p className="text-sm" style={{ color: config.color }}>
            {config.name}: {config.format(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        📈 {config.name} 트렌드 분석
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
              tickFormatter={config.format}
            />
            <Tooltip content={customTooltip} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={config.color}
              strokeWidth={3}
              dot={{ fill: config.color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: config.color, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/**
 * 카테고리별 분석 차트
 * 제품 카테고리별 대여 현황을 파이 차트로 표시
 */
const CategoryChart = ({ categoryData }) => {
  if (!categoryData) return null;

  const chartData = [
    { name: '휠체어', value: parseInt(categoryData.wheelchair.count), color: '#3b82f6' },
    { name: '병원용 침대', value: parseInt(categoryData.bed.count), color: '#10b981' },
    { name: '보행기', value: parseInt(categoryData.walker.count), color: '#f59e0b' },
    { name: '기타', value: parseInt(categoryData.other.count), color: '#ef4444' }
  ];

  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-800">{data.name}</p>
          <p className="text-sm text-gray-600">
            대여 건수: {data.value.toLocaleString()}건
          </p>
          <p className="text-sm text-gray-600">
            비율: {((data.value / chartData.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        📊 카테고리별 대여 현황
      </h3>
      
      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* 파이 차트 */}
        <div className="h-64 w-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={customTooltip} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* 범례 및 상세 정보 */}
        <div className="flex-1 space-y-3">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: item.color }}
                ></div>
                <span className="font-medium text-gray-800">{item.name}</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">{item.value.toLocaleString()}건</p>
                <p className="text-sm text-gray-500">
                  {((item.value / chartData.reduce((sum, i) => sum + i.value, 0)) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 사용자 전환율 퍼널 차트
 * 사용자 여정의 각 단계별 전환율 표시
 */
const ConversionFunnelChart = ({ funnelData }) => {
  if (!funnelData) return null;

  const chartData = funnelData.map((item, index) => ({
    ...item,
    fill: `hsl(${220 + index * 30}, 70%, ${60 - index * 5}%)`
  }));

  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-800">{data.step}</p>
          <p className="text-sm text-gray-600">사용자 수: {data.users.toLocaleString()}명</p>
          <p className="text-sm text-gray-600">전환율: {data.rate}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        🎯 사용자 전환율 분석
      </h3>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <FunnelChart>
            <Tooltip content={customTooltip} />
            <Funnel
              dataKey="users"
              data={chartData}
              isAnimationActive={true}
            >
              <LabelList 
                position="center" 
                fill="#fff" 
                stroke="none" 
                fontSize={12}
                formatter={(value, entry) => `${entry.step}\n${value.toLocaleString()}명`}
              />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>
      
      {/* 퍼널 단계별 상세 정보 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {funnelData.map((step, index) => {
          const dropoffRate = index > 0 ? 
            ((funnelData[index - 1].users - step.users) / funnelData[index - 1].users * 100).toFixed(1) : 0;
          
          return (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-800 mb-2">{step.step}</h4>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600">사용자: {step.users.toLocaleString()}명</p>
                <p className="text-gray-600">전환율: {step.rate}%</p>
                {index > 0 && (
                  <p className="text-red-600">이탈률: {dropoffRate}%</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * 요일별 패턴 분석 차트
 * 요일별 대여 패턴을 막대 차트로 표시
 */
const WeeklyPatternChart = ({ weeklyData }) => {
  if (!weeklyData) return null;

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-800">{label}요일</p>
          <p className="text-sm text-gray-600">
            평균 대여: {payload[0].value}건
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        📅 요일별 대여 패턴
      </h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              tickLine={{ stroke: '#d1d5db' }}
            />
            <Tooltip content={customTooltip} />
            <Bar 
              dataKey="average" 
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export {
  TrendAnalysisChart,
  CategoryChart,
  ConversionFunnelChart,
  WeeklyPatternChart
};