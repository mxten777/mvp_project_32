import React from 'react';
import { Link } from 'react-router-dom';
import { useRealTimeData, useRealTimeNotifications } from '../hooks/useRealTime';
import {
  RealTimeStatus,
  RealTimeMetricCard,
  RealTimeActivityFeed,
  SystemStatusMonitor
} from '../components/RealTime/RealTimeComponents';
import { RealTimeNotificationCenter } from '../components/RealTime/RealTimeNotifications';

/**
 * 실시간 대시보드 페이지
 * 모든 실시간 데이터를 한눈에 볼 수 있는 페이지
 * 가독성과 사용성을 최우선으로 설계
 */
const RealTimeDashboard = () => {
  // 실시간 데이터 훅 사용
  const { 
    data: realtimeData, 
    isConnected, 
    lastUpdated, 
    refreshData 
  } = useRealTimeData({}, 3000); // 3초마다 업데이트

  // 실시간 알림 훅 사용
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    removeNotification
  } = useRealTimeNotifications();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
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
                ⚡ 실시간 모니터링
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <RealTimeNotificationCenter
                notifications={notifications}
                unreadCount={unreadCount}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onRemove={removeNotification}
              />
              <Link
                to="/dashboard/visual"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                🎨 비주얼 대시보드
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* 연결 상태 */}
        <div className="mb-8">
          <RealTimeStatus
            isConnected={isConnected}
            lastUpdated={lastUpdated}
            onRefresh={refreshData}
          />
        </div>

        {/* 실시간 메트릭 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            📊 실시간 지표
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <RealTimeMetricCard
              title="현재 접속자"
              value={realtimeData.currentUsers}
              unit="명"
              icon="👥"
              color="blue"
              trend={5}
            />
            <RealTimeMetricCard
              title="시스템 부하"
              value={realtimeData.systemLoad}
              unit="%"
              icon="⚡"
              color={realtimeData.systemLoad > 80 ? 'red' : realtimeData.systemLoad > 60 ? 'yellow' : 'green'}
              trend={-2}
            />
            <RealTimeMetricCard
              title="응답 시간"
              value={realtimeData.responseTime}
              unit="ms"
              icon="🕐"
              color={realtimeData.responseTime > 200 ? 'red' : realtimeData.responseTime > 150 ? 'yellow' : 'green'}
              trend={1}
            />
            <RealTimeMetricCard
              title="활성 대여"
              value={realtimeData.activeRentals}
              unit="건"
              icon="📋"
              color="purple"
              trend={3}
            />
          </div>
        </div>

        {/* 메인 컨텐츠 영역 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* 실시간 활동 피드 */}
          <RealTimeActivityFeed activities={realtimeData.recentActivities} />
          
          {/* 시스템 상태 모니터 */}
          <SystemStatusMonitor systemStatus={realtimeData.systemStatus} />
        </div>

        {/* 지역별 현황 */}
        <div className="mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              🗺️ 지역별 실시간 현황
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {realtimeData.regionData && realtimeData.regionData.map((region, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-800">{region.region}</h4>
                    <span className="text-2xl">🏢</span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">활성 대여:</span>
                      <span className="font-medium text-blue-600">{region.active}건</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">총 등록:</span>
                      <span className="font-medium text-gray-800">{region.total}건</span>
                    </div>
                    
                    {/* 진행률 바 */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(region.active / region.total) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 text-center">
                      {Math.round((region.active / region.total) * 100)}% 활용률
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 실시간 통계 요약 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <h3 className="text-xl font-bold mb-4">📈 오늘의 실시간 요약</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold">
                {realtimeData.totalRentals?.toLocaleString() || '0'}
              </p>
              <p className="text-blue-100 text-sm">총 대여 건수</p>
            </div>
            
            <div className="text-center">
              <p className="text-3xl font-bold">
                ₩{Math.floor((realtimeData.totalRevenue || 0) / 10000).toLocaleString()}만
              </p>
              <p className="text-blue-100 text-sm">누적 수익</p>
            </div>
            
            <div className="text-center">
              <p className="text-3xl font-bold">
                {realtimeData.userSatisfaction?.toFixed(1) || '0.0'}%
              </p>
              <p className="text-blue-100 text-sm">고객 만족도</p>
            </div>
            
            <div className="text-center">
              <p className="text-3xl font-bold">
                {notifications.length}
              </p>
              <p className="text-blue-100 text-sm">오늘 알림 수</p>
            </div>
          </div>
        </div>

        {/* 도움말 섹션 */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h4 className="font-bold text-yellow-800 mb-2">💡 실시간 모니터링 가이드</h4>
          <div className="text-sm text-yellow-700 space-y-1">
            <p>• 🟢 녹색 표시: 모든 시스템이 정상 작동 중입니다</p>
            <p>• 🟡 노란색 표시: 주의가 필요한 상태입니다</p>
            <p>• 🔴 빨간색 표시: 즉시 확인이 필요합니다</p>
            <p>• 새로고침 버튼으로 수동 업데이트가 가능합니다</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeDashboard;