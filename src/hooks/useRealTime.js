import { useState, useEffect, useCallback } from 'react';

/**
 * 실시간 데이터 업데이트 훅
 * 가독성을 위해 간단하고 명확한 구조로 작성
 */
export const useRealTimeData = (initialData = {}, updateInterval = 5000) => {
  const [data, setData] = useState(initialData);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // 실시간 데이터 시뮬레이션 (실제 환경에서는 WebSocket 사용)
  const generateRealtimeData = useCallback(() => {
    const now = new Date();
    const randomVariation = () => Math.random() * 20 - 10; // -10 ~ +10 범위

    return {
      // 기본 통계
      totalRentals: Math.max(1200 + Math.floor(randomVariation()), 1000),
      activeRentals: Math.max(180 + Math.floor(randomVariation() / 2), 150),
      totalRevenue: Math.max(12500000 + Math.floor(randomVariation() * 100000), 10000000),
      userSatisfaction: Math.max(Math.min(94.5 + randomVariation() / 10, 100), 80),
      
      // 실시간 메트릭
      currentUsers: Math.max(Math.floor(50 + randomVariation()), 20),
      systemLoad: Math.max(Math.min(Math.floor(65 + randomVariation()), 100), 30),
      responseTime: Math.max(Math.floor(120 + randomVariation() * 2), 80),
      
      // 최근 활동
      recentActivities: [
        {
          id: Date.now(),
          type: 'rental',
          message: '새로운 휠체어 대여 신청이 접수되었습니다.',
          user: '김○○',
          timestamp: now,
          status: 'success'
        },
        {
          id: Date.now() - 1000,
          type: 'return',
          message: '병원용 침대가 반납되었습니다.',
          user: '이○○',
          timestamp: new Date(now.getTime() - 1000 * 60 * 3),
          status: 'info'
        },
        {
          id: Date.now() - 2000,
          type: 'maintenance',
          message: '전동 휠체어 정기 점검이 완료되었습니다.',
          user: '관리자',
          timestamp: new Date(now.getTime() - 1000 * 60 * 8),
          status: 'warning'
        }
      ],
      
      // 시스템 상태
      systemStatus: {
        database: Math.random() > 0.1 ? 'healthy' : 'warning',
        api: Math.random() > 0.05 ? 'healthy' : 'error',
        storage: Math.random() > 0.02 ? 'healthy' : 'warning',
        network: Math.random() > 0.08 ? 'healthy' : 'error'
      },
      
      // 지역별 현황
      regionData: [
        { region: '강남구', active: Math.floor(45 + randomVariation()), total: 120 },
        { region: '서초구', active: Math.floor(38 + randomVariation()), total: 95 },
        { region: '송파구', active: Math.floor(52 + randomVariation()), total: 130 },
        { region: '영등포구', active: Math.floor(31 + randomVariation()), total: 85 }
      ],
      
      timestamp: now
    };
  }, []);

  // 연결 상태 시뮬레이션
  useEffect(() => {
    setIsConnected(true);
    
    const interval = setInterval(() => {
      const newData = generateRealtimeData();
      setData(newData);
      setLastUpdated(new Date());
    }, updateInterval);

    return () => {
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [generateRealtimeData, updateInterval]);

  // 수동 새로고침 함수
  const refreshData = useCallback(() => {
    const newData = generateRealtimeData();
    setData(newData);
    setLastUpdated(new Date());
  }, [generateRealtimeData]);

  return {
    data,
    isConnected,
    lastUpdated,
    refreshData
  };
};

/**
 * 실시간 알림 훅
 * 시스템 알림과 사용자 액션을 관리
 */
export const useRealTimeNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // 새 알림 추가
  const addNotification = useCallback((notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date(),
      isRead: false,
      ...notification
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 49)]); // 최대 50개 유지
    setUnreadCount(prev => prev + 1);
  }, []);

  // 알림 읽음 처리
  const markAsRead = useCallback((notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  }, []);

  // 모든 알림 읽음 처리
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
    setUnreadCount(0);
  }, []);

  // 알림 삭제
  const removeNotification = useCallback((notificationId) => {
    setNotifications(prev => {
      const notification = prev.find(n => n.id === notificationId);
      if (notification && !notification.isRead) {
        setUnreadCount(current => Math.max(0, current - 1));
      }
      return prev.filter(n => n.id !== notificationId);
    });
  }, []);

  // 실시간 알림 생성 시뮬레이션
  useEffect(() => {
    const notificationTypes = [
      {
        type: 'success',
        title: '대여 승인',
        message: '새로운 대여 신청이 승인되었습니다.',
        icon: '✅'
      },
      {
        type: 'info',
        title: '반납 완료',
        message: '장비 반납이 정상적으로 처리되었습니다.',
        icon: '📦'
      },
      {
        type: 'warning',
        title: '점검 필요',
        message: '정기 점검 일정이 도래했습니다.',
        icon: '⚠️'
      },
      {
        type: 'error',
        title: '시스템 알림',
        message: '일시적인 연결 문제가 발생했습니다.',
        icon: '🔴'
      }
    ];

    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% 확률로 알림 생성
        const randomNotification = notificationTypes[
          Math.floor(Math.random() * notificationTypes.length)
        ];
        addNotification(randomNotification);
      }
    }, 10000); // 10초마다 체크

    return () => clearInterval(interval);
  }, [addNotification]);

  return {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    removeNotification
  };
};