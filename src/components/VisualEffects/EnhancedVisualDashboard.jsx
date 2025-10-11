import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  StatCard, 
  ProgressBar, 
  ActivityFeed, 
  StatusIndicator,
  QuickActionButton 
} from '../Dashboard/DashboardComponents';
import {
  RentalTrendChart,
  CategoryBarChart,
  EquipmentStatusChart,
  SatisfactionChart,
  RealTimeChart
} from '../Dashboard/ChartComponents';
import {
  Card3D,
  LiquidBlob,
  NeonText,
  HolographicButton,
  StardustContainer,
  ColorShiftBackground,
  MagneticButton,
  ParticleSystem,
  ConstellationBackground
} from './VisualComponents';

/**
 * 고도화된 비주얼 대시보드
 */
const EnhancedVisualDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeEffect, setActiveEffect] = useState('particles');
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

  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(true);

  // 마우스 위치 추적
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 현재 시간 업데이트
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 실시간 데이터 업데이트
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

  const effectOptions = [
    { id: 'particles', name: '✨ 파티클', component: <ParticleSystem particleCount={30} /> },
    { id: 'sakura', name: '🌸 벚꽃', component: <ParticleSystem particleCount={20} type="sakura" /> },
    { id: 'constellation', name: '⭐ 별자리', component: <ConstellationBackground className="fixed inset-0 z-0" /> },
    { id: 'none', name: '🚫 없음', component: null }
  ];

  const quickActions = [
    { icon: '📋', label: '신규 대여', color: 'primary', badge: 3 },
    { icon: '✅', label: '반납 처리', color: 'success', badge: 7 },
    { icon: '🔧', label: '점검 관리', color: 'warning', badge: 2 },
    { icon: '📊', label: '보고서', color: 'secondary' },
    { icon: '👥', label: '사용자 관리', color: 'info' },
    { icon: '⚠️', label: '알림 센터', color: 'danger', badge: 5 }
  ];

  const currentEffect = effectOptions.find(e => e.id === activeEffect);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* 배경 효과 */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-0"></div>
      
      {/* 활성화된 비주얼 효과 */}
      {currentEffect?.component}
      
      {/* 메인 콘텐츠 */}
      <div className="relative z-10 p-4 lg:p-8">
        
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <StardustContainer>
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                  <NeonText rainbow className="text-6xl">
                    🚀 Visual Dashboard
                  </NeonText>
                </h1>
                <p className="text-gray-300 flex items-center gap-4 text-lg">
                  <StatusIndicator 
                    status={isRealTimeEnabled ? 'online' : 'offline'} 
                    label={currentTime.toLocaleTimeString('ko-KR')}
                    pulse={isRealTimeEnabled}
                  />
                  <span className="mx-2">•</span>
                  <span>마우스: ({mousePosition.x}, {mousePosition.y})</span>
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <Link
                  to="/dashboard"
                  className="glass-morphism px-4 py-2 rounded-xl text-blue-400 border border-blue-400/30 hover:bg-blue-400/10 transition-all duration-300"
                >
                  ← 일반 모드
                </Link>
                
                {/* 비주얼 효과 선택 */}
                <div className="flex gap-2">
                  {effectOptions.map(effect => (
                    <HolographicButton
                      key={effect.id}
                      onClick={() => setActiveEffect(effect.id)}
                      size="sm"
                      variant={activeEffect === effect.id ? 'primary' : 'glass'}
                    >
                      {effect.name}
                    </HolographicButton>
                  ))}
                </div>
                
                <MagneticButton
                  onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isRealTimeEnabled 
                      ? 'glass-morphism text-green-400 border border-green-400/30' 
                      : 'glass-morphism text-red-400 border border-red-400/30'
                  }`}
                >
                  {isRealTimeEnabled ? '🔄 실시간 ON' : '⏸️ 실시간 OFF'}
                </MagneticButton>
              </div>
            </div>
          </StardustContainer>
        </motion.div>

        {/* KPI 카드들 - 3D 효과 적용 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8"
        >
          <Card3D intensity="deep" glowColor="blue" interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="primary">
                📋
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">총 대여 건수</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText color="blue">{formatNumber(dashboardData.stats.totalRentals)}</NeonText>
              </div>
              <div className="text-xs text-green-400">+12.5% ↗</div>
            </div>
          </Card3D>
          
          <Card3D intensity="deep" glowColor="purple" holographic interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="secondary">
                🔄
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">진행중 대여</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText color="purple">{formatNumber(dashboardData.stats.activeRentals)}</NeonText>
              </div>
              <div className="text-xs text-green-400">+5.2% ↗</div>
            </div>
          </Card3D>
          
          <Card3D intensity="deep" glowColor="green" interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="success">
                💰
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">총 수익</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText color="green">{formatCurrency(dashboardData.stats.totalRevenue)}</NeonText>
              </div>
              <div className="text-xs text-green-400">+18.7% ↗</div>
            </div>
          </Card3D>
          
          <Card3D intensity="deep" glowColor="fire" interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="warning">
                😊
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">사용자 만족도</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText color="yellow">{formatPercentage(dashboardData.stats.userSatisfaction)}</NeonText>
              </div>
              <div className="text-xs text-green-400">+2.1% ↗</div>
            </div>
          </Card3D>
          
          <Card3D intensity="deep" glowColor="neon" interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="rainbow">
                ⚙️
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">장비 가동률</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText rainbow>{formatPercentage(dashboardData.stats.equipmentUtilization)}</NeonText>
              </div>
              <div className="text-xs text-red-400">-1.3% ↘</div>
            </div>
          </Card3D>
          
          <Card3D intensity="deep" glowColor="blue" interactive>
            <div className="text-center">
              <LiquidBlob size="w-12 h-12 mx-auto mb-3" color="primary">
                📅
              </LiquidBlob>
              <div className="text-sm text-gray-400 uppercase tracking-wide mb-1">평균 대여 기간</div>
              <div className="text-2xl font-bold text-white mb-1">
                <NeonText color="blue">{dashboardData.stats.avgRentalDuration}일</NeonText>
              </div>
              <div className="text-xs text-gray-400">0% →</div>
            </div>
          </Card3D>
        </motion.div>

        {/* 메인 차트 영역 - 3D 효과 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="xl:col-span-2">
            <Card3D intensity="normal" glowColor="purple" className="bg-black/40 backdrop-blur-xl">
              <RentalTrendChart data={dashboardData.trends} />
            </Card3D>
          </div>
          <div>
            <Card3D intensity="normal" glowColor="green" className="bg-black/40 backdrop-blur-xl">
              <EquipmentStatusChart data={dashboardData.equipmentStatus} />
            </Card3D>
          </div>
        </div>

        {/* 세부 차트 및 활동 피드 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <Card3D intensity="normal" glowColor="blue" className="bg-black/40 backdrop-blur-xl">
            <CategoryBarChart data={dashboardData.categories} />
          </Card3D>
          
          <Card3D intensity="normal" glowColor="fire" className="bg-black/40 backdrop-blur-xl">
            <SatisfactionChart data={dashboardData.satisfaction} />
          </Card3D>
          
          <Card3D intensity="normal" glowColor="neon" className="bg-black/40 backdrop-blur-xl">
            <ActivityFeed activities={dashboardData.activities} />
          </Card3D>
        </div>

        {/* 실시간 데이터 및 진행률 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card3D intensity="deep" glowColor="purple" holographic className="bg-black/40 backdrop-blur-xl">
            <RealTimeChart 
              data={dashboardData.realTimeData} 
              isLoading={!isRealTimeEnabled} 
            />
          </Card3D>
          
          <Card3D intensity="deep" glowColor="green" className="bg-black/40 backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <NeonText color="green">📈 운영 지표</NeonText>
            </h3>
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
          </Card3D>
        </div>

        {/* 퀵 액션 - 홀로그래픽 효과 */}
        <ColorShiftBackground className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            <NeonText rainbow>⚡ 빠른 작업</NeonText>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <MagneticButton
                key={index}
                onClick={() => console.log(`${action.label} 클릭됨`)}
                className="group"
              >
                <Card3D 
                  intensity="deep" 
                  glowColor={action.color}
                  className="text-center bg-black/50 backdrop-blur-xl group-hover:bg-black/70 transition-all duration-300"
                >
                  <div className="text-3xl mb-2">{action.icon}</div>
                  <div className="text-sm font-medium text-white">{action.label}</div>
                  {action.badge && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                      {action.badge}
                    </div>
                  )}
                </Card3D>
              </MagneticButton>
            ))}
          </div>
        </ColorShiftBackground>

        {/* 푸터 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <StardustContainer>
            <p className="text-gray-400 text-sm">
              <NeonText color="blue">💡 고도화된 비주얼 대시보드</NeonText> • 
              마지막 업데이트: {currentTime.toLocaleString('ko-KR')} • 
              데이터 동기화 상태: <NeonText color="green">정상</NeonText>
            </p>
          </StardustContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default EnhancedVisualDashboard;