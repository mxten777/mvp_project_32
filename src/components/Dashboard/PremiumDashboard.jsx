import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  StatCard, 
  ProgressBar, 
  ActivityFeed, 
  StatusIndicator,
  QuickActionButton 
} from './DashboardComponents';
import {
  RentalTrendChart,
  CategoryBarChart,
  EquipmentStatusChart,
  SatisfactionChart,
  RealTimeChart
} from './ChartComponents';

/**
 * 프리미엄 대시보드 메인 컴포넌트
 */
const PremiumDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalRentals: 1247,
      activeRentals: 189,
      totalRevenue: 12540000,
      userSatisfaction: 94.5,
      equipmentUtilization: 87.3,
      avgRentalDuration: 5.2
    },
    trends: {
      labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월'],
      newRentals: [65, 78, 90, 125, 142, 168, 189],
      returns: [60, 72, 85, 118, 135, 159, 175]
    },
    categories: {
      categories: ['이동보조', '일상생활', '의료기기', '재활치료', '안전용품', '편의용품', '기타'],
      values: [45, 38, 32, 28, 25, 22, 15]
    },
    equipmentStatus: {
      labels: ['대여중', '사용가능', '점검중', '수리중'],
      values: [189, 256, 18, 12]
    },
    satisfaction: {
      labels: ['매우 만족', '만족', '보통', '불만족', '매우 불만족'],
      values: [42, 35, 18, 4, 1]
    },
    activities: [
      {
        id: 1,
        type: 'rental',
        title: '휠체어 대여 신청',
        description: '김영희님이 수동휠체어 대여를 신청했습니다',
        timestamp: new Date(Date.now() - 5 * 60000),
        user: '김영희'
      },
      {
        id: 2,
        type: 'return',
        title: '워커 반납 완료',
        description: '이철수님이 보행보조기를 정상 반납했습니다',
        timestamp: new Date(Date.now() - 15 * 60000),
        user: '이철수'
      },
      {
        id: 3,
        type: 'maintenance',
        title: '장비 점검 시작',
        description: '전동침대 3대에 대한 정기점검이 시작되었습니다',
        timestamp: new Date(Date.now() - 30 * 60000),
        user: '시스템'
      },
      {
        id: 4,
        type: 'alert',
        title: '재고 부족 알림',
        description: '목욕의자의 재고가 5개 미만입니다',
        timestamp: new Date(Date.now() - 45 * 60000),
        user: '시스템'
      },
      {
        id: 5,
        type: 'user',
        title: '신규 회원 가입',
        description: '박민수님이 서비스에 가입했습니다',
        timestamp: new Date(Date.now() - 60 * 60000),
        user: '박민수'
      }
    ],
    realTimeData: {
      timestamps: Array.from({length: 20}, (_, i) => `${i + 1}분 전`),
      values: [12, 15, 8, 22, 18, 25, 19, 16, 24, 21, 17, 26, 23, 20, 28, 24, 19, 22, 25, 27]
    }
  });

  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(true);

  // 현재 시간 업데이트
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 실시간 데이터 업데이트 시뮬레이션
  useEffect(() => {
    if (!isRealTimeEnabled) return;

    const interval = setInterval(() => {
      setDashboardData(prev => ({
        ...prev,
        stats: {
          ...prev.stats,
          activeRentals: prev.stats.activeRentals + Math.floor(Math.random() * 3) - 1,
          equipmentUtilization: Math.max(75, Math.min(95, prev.stats.equipmentUtilization + (Math.random() - 0.5) * 2))
        },
        realTimeData: {
          ...prev.realTimeData,
          values: [...prev.realTimeData.values.slice(1), Math.floor(Math.random() * 15) + 15]
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [isRealTimeEnabled]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`;
  };

  const quickActions = [
    { icon: '📋', label: '신규 대여', color: 'primary', badge: 3 },
    { icon: '✅', label: '반납 처리', color: 'success', badge: 7 },
    { icon: '🔧', label: '점검 관리', color: 'warning', badge: 2 },
    { icon: '📊', label: '보고서', color: 'secondary' },
    { icon: '👥', label: '사용자 관리', color: 'info' },
    { icon: '⚠️', label: '알림 센터', color: 'danger', badge: 5 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 p-4 lg:p-8">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              🏆 Premium Dashboard
            </h1>
            <p className="text-gray-600 flex items-center gap-2">
              <span>실시간 업데이트:</span>
              <StatusIndicator 
                status={isRealTimeEnabled ? 'online' : 'offline'} 
                label={currentTime.toLocaleTimeString('ko-KR')}
                pulse={isRealTimeEnabled}
              />
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard/visual"
              className="px-4 py-2 rounded-lg font-medium transition-all duration-300 bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              ✨ 비주얼 모드
            </Link>
            
            <button
              onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                isRealTimeEnabled 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isRealTimeEnabled ? '🔄 실시간 ON' : '⏸️ 실시간 OFF'}
            </button>
            
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="24hours">최근 24시간</option>
              <option value="7days">최근 7일</option>
              <option value="30days">최근 30일</option>
              <option value="3months">최근 3개월</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* KPI 카드들 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8"
      >
        <StatCard
          title="총 대여 건수"
          value={dashboardData.stats.totalRentals}
          change="+12.5%"
          changeType="positive"
          icon="📋"
          color="primary"
          formatter={formatNumber}
          description="전월 대비 증가"
        />
        
        <StatCard
          title="진행중 대여"
          value={dashboardData.stats.activeRentals}
          change="+5.2%"
          changeType="positive"
          icon="🔄"
          color="info"
          formatter={formatNumber}
          description="실시간 업데이트"
        />
        
        <StatCard
          title="총 수익"
          value={dashboardData.stats.totalRevenue}
          change="+18.7%"
          changeType="positive"
          icon="💰"
          color="success"
          formatter={formatCurrency}
          description="이번 달 누적"
        />
        
        <StatCard
          title="사용자 만족도"
          value={dashboardData.stats.userSatisfaction}
          change="+2.1%"
          changeType="positive"
          icon="😊"
          color="warning"
          formatter={formatPercentage}
          description="평균 평점 기준"
        />
        
        <StatCard
          title="장비 가동률"
          value={dashboardData.stats.equipmentUtilization}
          change="-1.3%"
          changeType="negative"
          icon="⚙️"
          color="purple"
          formatter={formatPercentage}
          description="점검중 장비 포함"
        />
        
        <StatCard
          title="평균 대여 기간"
          value={dashboardData.stats.avgRentalDuration}
          change="0%"
          changeType="neutral"
          icon="📅"
          color="secondary"
          formatter={(val) => `${val}일`}
          description="최근 30일 평균"
        />
      </motion.div>

      {/* 메인 차트 영역 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2">
          <RentalTrendChart data={dashboardData.trends} period={selectedPeriod} />
        </div>
        <div>
          <EquipmentStatusChart data={dashboardData.equipmentStatus} />
        </div>
      </div>

      {/* 세부 차트 및 활동 피드 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        <CategoryBarChart data={dashboardData.categories} />
        <SatisfactionChart data={dashboardData.satisfaction} />
        <ActivityFeed activities={dashboardData.activities} />
      </div>

      {/* 실시간 데이터 및 진행률 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <RealTimeChart 
          data={dashboardData.realTimeData} 
          isLoading={!isRealTimeEnabled} 
        />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">📈 운영 지표</h3>
          <div className="space-y-6">
            <ProgressBar
              label="월간 목표 달성률"
              value={87}
              max={100}
              color="primary"
              animated={true}
            />
            <ProgressBar
              label="고객 만족도 목표"
              value={94.5}
              max={100}
              color="success"
              animated={true}
            />
            <ProgressBar
              label="장비 가동률"
              value={dashboardData.stats.equipmentUtilization}
              max={100}
              color="warning"
              animated={true}
            />
            <ProgressBar
              label="서비스 품질 점수"
              value={92}
              max={100}
              color="info"
              animated={true}
            />
          </div>
        </motion.div>
      </div>

      {/* 퀵 액션 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-lg font-semibold text-gray-900 mb-6">⚡ 빠른 작업</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action, index) => (
            <QuickActionButton
              key={index}
              icon={action.icon}
              label={action.label}
              color={action.color}
              badge={action.badge}
              onClick={() => console.log(`${action.label} 클릭됨`)}
            />
          ))}
        </div>
      </motion.div>

      {/* 푸터 정보 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 text-center text-sm text-gray-500"
      >
        <p>
          💡 실시간 대시보드 • 마지막 업데이트: {currentTime.toLocaleString('ko-KR')} 
          • 데이터 동기화 상태: <span className="text-green-600 font-medium">정상</span>
        </p>
      </motion.div>
    </div>
  );
};

export default PremiumDashboard;