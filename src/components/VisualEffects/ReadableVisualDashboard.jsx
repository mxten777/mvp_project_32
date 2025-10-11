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
 * 가독성이 개선된 비주얼 대시보드
 */
const ReadableVisualDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeEffect, setActiveEffect] = useState('particles');
  const [readingMode, setReadingMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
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
    { id: 'particles', name: '✨ 파티클', component: <ParticleSystem particleCount={20} /> },
    { id: 'sakura', name: '🌸 벚꽃', component: <ParticleSystem particleCount={12} type="sakura" /> },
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

  const containerClass = `min-h-screen relative overflow-hidden ${
    readingMode ? 'reading-mode' : ''
  } ${highContrast ? 'high-contrast' : ''}`;

  return (
    <div className={containerClass}>
      {/* 배경 효과 */}
      {!readingMode && (
        <div className="fixed inset-0 bg-improved-gradient z-0"></div>
      )}
      
      {/* 활성화된 비주얼 효과 - 읽기 모드에서는 비활성화 */}
      {!readingMode && currentEffect?.component}
      
      {/* 메인 콘텐츠 */}
      <div className="relative z-10 p-4 lg:p-8">
        
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                {readingMode ? (
                  <span className="text-gray-900">📊 Visual Dashboard</span>
                ) : (
                  <span className="neon-glow-soft text-blue-400">
                    🚀 Visual Dashboard
                  </span>
                )}
              </h1>
              <p className="readable-subtext flex items-center gap-4 text-lg flex-wrap">
                <StatusIndicator 
                  status={isRealTimeEnabled ? 'online' : 'offline'} 
                  label={currentTime.toLocaleTimeString('ko-KR')}
                  pulse={isRealTimeEnabled}
                />
                <span className="mx-2">•</span>
                <span>마우스: ({mousePosition.x}, {mousePosition.y})</span>
              </p>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                to="/dashboard"
                className="glass-morphism-readable px-4 py-2 rounded-xl readable-text border border-blue-400/30 hover:bg-blue-400/10 transition-all duration-300"
              >
                ← 일반 모드
              </Link>
              
              {/* 접근성 옵션 */}
              <HolographicButton
                onClick={() => setReadingMode(!readingMode)}
                size="sm"
                variant={readingMode ? 'primary' : 'glass'}
              >
                📖 읽기모드
              </HolographicButton>
              
              <HolographicButton
                onClick={() => setHighContrast(!highContrast)}
                size="sm"
                variant={highContrast ? 'primary' : 'glass'}
              >
                🔲 고대비
              </HolographicButton>
              
              {/* 비주얼 효과 선택 - 읽기 모드에서는 숨김 */}
              {!readingMode && (
                <div className="flex gap-1">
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
              )}
              
              <MagneticButton
                onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isRealTimeEnabled 
                    ? 'glass-morphism-readable readable-text border border-green-400/30 text-green-400' 
                    : 'glass-morphism-readable readable-text border border-red-400/30 text-red-400'
                }`}
              >
                {isRealTimeEnabled ? '🔄 실시간 ON' : '⏸️ 실시간 OFF'}
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* KPI 카드들 - 가독성 개선 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8"
        >
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "blue"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                📋
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">총 대여 건수</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {formatNumber(dashboardData.stats.totalRentals)}
              </div>
              <div className="text-xs color-label color-label-success">+12.5% ↗</div>
            </div>
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "purple"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
                🔄
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">진행중 대여</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {formatNumber(dashboardData.stats.activeRentals)}
              </div>
              <div className="text-xs color-label color-label-success">+5.2% ↗</div>
            </div>
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "green"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                💰
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">총 수익</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {formatCurrency(dashboardData.stats.totalRevenue)}
              </div>
              <div className="text-xs color-label color-label-success">+18.7% ↗</div>
            </div>
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "yellow"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">
                😊
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">사용자 만족도</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {formatPercentage(dashboardData.stats.userSatisfaction)}
              </div>
              <div className="text-xs color-label color-label-success">+2.1% ↗</div>
            </div>
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "purple"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-indigo-100 rounded-full flex items-center justify-center text-2xl">
                ⚙️
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">장비 가동률</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {formatPercentage(dashboardData.stats.equipmentUtilization)}
              </div>
              <div className="text-xs color-label color-label-danger">-1.3% ↘</div>
            </div>
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "blue"} 
            interactive={!readingMode}
            className={readingMode ? "bg-white shadow-lg" : "glass-morphism-readable"}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                📅
              </div>
              <div className="text-sm readable-subtext uppercase tracking-wide mb-1">평균 대여 기간</div>
              <div className="text-2xl font-bold readable-text-dark mb-1">
                {dashboardData.stats.avgRentalDuration}일
              </div>
              <div className="text-xs color-label color-label-info">0% →</div>
            </div>
          </Card3D>
        </motion.div>

        {/* 메인 차트 영역 */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          <div className="xl:col-span-2">
            <Card3D 
              intensity={readingMode ? "subtle" : "normal"} 
              glowColor={readingMode ? "" : "purple"} 
              className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
            >
              <RentalTrendChart data={dashboardData.trends} />
            </Card3D>
          </div>
          <div>
            <Card3D 
              intensity={readingMode ? "subtle" : "normal"} 
              glowColor={readingMode ? "" : "green"} 
              className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
            >
              <EquipmentStatusChart data={dashboardData.equipmentStatus} />
            </Card3D>
          </div>
        </div>

        {/* 세부 차트 및 활동 피드 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "blue"} 
            className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
          >
            <CategoryBarChart data={dashboardData.categories} />
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "yellow"} 
            className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
          >
            <SatisfactionChart data={dashboardData.satisfaction} />
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "green"} 
            className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
          >
            <ActivityFeed activities={dashboardData.activities} />
          </Card3D>
        </div>

        {/* 실시간 데이터 및 진행률 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "purple"} 
            className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
          >
            <RealTimeChart 
              data={dashboardData.realTimeData} 
              isLoading={!isRealTimeEnabled} 
            />
          </Card3D>
          
          <Card3D 
            intensity={readingMode ? "subtle" : "normal"} 
            glowColor={readingMode ? "" : "blue"} 
            className={readingMode ? "bg-white shadow-lg" : "card-bg-improved"}
          >
            <h3 className="text-lg font-semibold readable-text-dark mb-4 flex items-center gap-2">
              📈 운영 지표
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

        {/* 퀵 액션 */}
        <div className={readingMode ? "bg-gray-50 rounded-2xl p-6 mb-8" : ""}>
          {!readingMode && (
            <div className="glass-morphism-readable rounded-2xl p-6 mb-8">
              <h3 className="text-2xl font-bold readable-text-dark mb-6 text-center">
                ⚡ 빠른 작업
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {quickActions.map((action, index) => (
                  <MagneticButton
                    key={index}
                    onClick={() => console.log(`${action.label} 클릭됨`)}
                    className="group"
                  >
                    <Card3D 
                      intensity="normal" 
                      glowColor={action.color}
                      className="text-center card-bg-improved group-hover:opacity-90 transition-all duration-300 relative"
                    >
                      <div className="text-3xl mb-2">{action.icon}</div>
                      <div className="text-sm font-medium readable-text">{action.label}</div>
                      {action.badge && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                          {action.badge}
                        </div>
                      )}
                    </Card3D>
                  </MagneticButton>
                ))}
              </div>
            </div>
          )}

          {readingMode && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                ⚡ 빠른 작업
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => console.log(`${action.label} 클릭됨`)}
                    className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 text-center relative border border-gray-200"
                  >
                    <div className="text-3xl mb-2">{action.icon}</div>
                    <div className="text-sm font-medium text-gray-800">{action.label}</div>
                    {action.badge && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {action.badge}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 푸터 - 강력한 가시성 보장 */}
        <div className="text-center mt-8">
          <div 
            className="rounded-2xl p-8 mx-auto max-w-4xl shadow-2xl border-2"
            style={{
              background: readingMode 
                ? '#ffffff' 
                : 'linear-gradient(135deg, rgba(0,0,0,0.95) 0%, rgba(30,30,30,0.95) 100%)',
              borderColor: readingMode ? '#d1d5db' : '#ffffff80',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}
          >
            <div 
              className="text-3xl font-black mb-6"
              style={{
                color: readingMode ? '#111827' : '#ffffff',
                textShadow: readingMode 
                  ? 'none' 
                  : '0 0 20px rgba(255,255,255,0.9), 0 4px 8px rgba(0,0,0,1), 0 0 40px rgba(255,255,255,0.5)',
                fontWeight: '900'
              }}
            >
              💡 고도화된 비주얼 대시보드
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div 
                className="p-4 rounded-lg border"
                style={{
                  background: readingMode 
                    ? 'rgba(239, 246, 255, 1)' 
                    : 'rgba(30, 58, 138, 0.8)',
                  borderColor: readingMode ? '#3b82f6' : '#60a5fa',
                  color: readingMode ? '#1e40af' : '#ffffff'
                }}
              >
                <div 
                  className="text-lg font-bold"
                  style={{
                    textShadow: !readingMode ? '0 2px 4px rgba(0,0,0,0.8)' : 'none'
                  }}
                >
                  📅 실시간 업데이트
                </div>
                <div 
                  className="text-sm mt-1"
                  style={{
                    textShadow: !readingMode ? '0 1px 2px rgba(0,0,0,0.6)' : 'none'
                  }}
                >
                  {currentTime.toLocaleString('ko-KR')}
                </div>
              </div>
              
              <div 
                className="p-4 rounded-lg border"
                style={{
                  background: readingMode 
                    ? 'rgba(236, 253, 245, 1)' 
                    : 'rgba(22, 101, 52, 0.8)',
                  borderColor: readingMode ? '#10b981' : '#34d399',
                  color: readingMode ? '#047857' : '#ffffff'
                }}
              >
                <div 
                  className="text-lg font-bold"
                  style={{
                    textShadow: !readingMode ? '0 2px 4px rgba(0,0,0,0.8)' : 'none'
                  }}
                >
                  🔄 시스템 상태
                </div>
                <div 
                  className="text-sm mt-1 font-semibold"
                  style={{
                    textShadow: !readingMode ? '0 1px 2px rgba(0,0,0,0.6)' : 'none'
                  }}
                >
                  ✅ 정상 운영중
                </div>
              </div>
              
              <div 
                className="p-4 rounded-lg border"
                style={{
                  background: readingMode 
                    ? 'rgba(250, 245, 255, 1)' 
                    : 'rgba(88, 28, 135, 0.8)',
                  borderColor: readingMode ? '#8b5cf6' : '#a78bfa',
                  color: readingMode ? '#7c3aed' : '#ffffff'
                }}
              >
                <div 
                  className="text-lg font-bold"
                  style={{
                    textShadow: !readingMode ? '0 2px 4px rgba(0,0,0,0.8)' : 'none'
                  }}
                >
                  🎨 비주얼 모드
                </div>
                <div 
                  className="text-sm mt-1"
                  style={{
                    textShadow: !readingMode ? '0 1px 2px rgba(0,0,0,0.6)' : 'none'
                  }}
                >
                  {readingMode ? '📖 읽기모드' : '🚀 비주얼모드'}
                </div>
              </div>
            </div>
            
            <div className={`
              text-sm border-t pt-4
              ${readingMode 
                ? 'border-gray-300 text-gray-600' 
                : 'border-white border-opacity-20'}
            `}>
              <div className="flex items-center justify-center gap-6 flex-wrap">
                <span className={readingMode ? 'text-gray-600' : 'text-white font-bold drop-shadow-lg'} 
                      style={!readingMode ? {textShadow: '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)'} : {}}>
                  🚀 실시간 업데이트
                </span>
                <span className={readingMode ? 'text-gray-600' : 'text-white font-bold drop-shadow-lg'} 
                      style={!readingMode ? {textShadow: '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)'} : {}}>
                  📊 인터랙티브 차트
                </span>
                <span className={readingMode ? 'text-gray-600' : 'text-white font-bold drop-shadow-lg'} 
                      style={!readingMode ? {textShadow: '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)'} : {}}>
                  🎨 3D 비주얼 효과
                </span>
                <span className={readingMode ? 'text-gray-600' : 'text-white font-bold drop-shadow-lg'} 
                      style={!readingMode ? {textShadow: '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)'} : {}}>
                  ⚡ 고성능 대시보드
                </span>
              </div>
              
              {(readingMode || highContrast) && (
                <div className="mt-3 pt-3 border-t border-gray-300 border-opacity-30">
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    {readingMode && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        📖 읽기 모드 활성화
                      </span>
                    )}
                    {highContrast && (
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                        🔲 고대비 모드 활성화
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadableVisualDashboard;