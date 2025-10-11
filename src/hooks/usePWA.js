import { useState, useEffect, useCallback } from 'react';

/**
 * PWA 설치 및 관리를 위한 커스텀 훅
 * Service Worker 등록, PWA 설치, 오프라인 상태 관리
 * 가독성을 위해 기능별로 구조화
 */
export const usePWA = () => {
  // PWA 관련 상태들
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [swRegistration, setSwRegistration] = useState(null);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  /**
   * Service Worker 등록
   */
  const registerServiceWorker = useCallback(async () => {
    if ('serviceWorker' in navigator) {
      try {
        console.log('[PWA] Service Worker 등록 시작...');
        
        const registration = await navigator.serviceWorker.register('/sw.js', {
          scope: '/'
        });
        
        setSwRegistration(registration);
        console.log('[PWA] Service Worker 등록 성공:', registration);
        
        // 업데이트 확인
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[PWA] 업데이트 사용 가능');
                setUpdateAvailable(true);
              }
            });
          }
        });
        
        return registration;
        
      } catch (error) {
        console.error('[PWA] Service Worker 등록 실패:', error);
        return null;
      }
    } else {
      console.warn('[PWA] Service Worker를 지원하지 않는 브라우저입니다.');
      return null;
    }
  }, []);

  /**
   * PWA 설치 프롬프트 처리
   */
  const handleInstallPrompt = useCallback((event) => {
    console.log('[PWA] 설치 프롬프트 감지');
    event.preventDefault();
    setInstallPrompt(event);
    setIsInstallable(true);
  }, []);

  /**
   * PWA 설치 실행
   */
  const installPWA = useCallback(async () => {
    if (!installPrompt) {
      console.warn('[PWA] 설치 프롬프트가 없습니다.');
      return false;
    }
    
    try {
      console.log('[PWA] PWA 설치 시작...');
      
      // 설치 프롬프트 표시
      const result = await installPrompt.prompt();
      console.log('[PWA] 사용자 선택:', result.outcome);
      
      if (result.outcome === 'accepted') {
        console.log('[PWA] PWA 설치 승인됨');
        setIsInstalled(true);
        setIsInstallable(false);
        setInstallPrompt(null);
        return true;
      } else {
        console.log('[PWA] PWA 설치 거부됨');
        return false;
      }
      
    } catch (error) {
      console.error('[PWA] PWA 설치 실패:', error);
      return false;
    }
  }, [installPrompt]);

  /**
   * Service Worker 업데이트 적용
   */
  const applyUpdate = useCallback(async () => {
    if (!swRegistration || !swRegistration.waiting) {
      console.warn('[PWA] 적용할 업데이트가 없습니다.');
      return false;
    }
    
    try {
      console.log('[PWA] Service Worker 업데이트 적용 중...');
      
      // 새로운 Service Worker에게 메시지 전송
      swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      
      // 페이지 새로고침
      window.location.reload();
      
      return true;
      
    } catch (error) {
      console.error('[PWA] 업데이트 적용 실패:', error);
      return false;
    }
  }, [swRegistration]);

  /**
   * 온라인/오프라인 상태 처리
   */
  const handleOnlineStatus = useCallback(() => {
    const updateOnlineStatus = () => {
      const online = navigator.onLine;
      setIsOnline(online);
      console.log('[PWA] 연결 상태 변경:', online ? '온라인' : '오프라인');
      
      // 온라인 상태가 되면 캐시된 데이터 동기화 시도
      if (online && swRegistration) {
        swRegistration.sync?.register('background-sync').catch((error) => {
          console.warn('[PWA] 백그라운드 동기화 등록 실패:', error);
        });
      }
    };
    
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    
    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, [swRegistration]);

  /**
   * PWA 설치 상태 확인
   */
  const checkInstallStatus = useCallback(() => {
    // iOS Safari PWA 확인
    const isIOSPWA = window.navigator.standalone === true;
    
    // Chrome/Edge PWA 확인
    const isStandalonePWA = window.matchMedia('(display-mode: standalone)').matches;
    
    // 기타 PWA 확인
    const isMinimalUI = window.matchMedia('(display-mode: minimal-ui)').matches;
    
    const installed = isIOSPWA || isStandalonePWA || isMinimalUI;
    setIsInstalled(installed);
    
    console.log('[PWA] 설치 상태 확인:', {
      isIOSPWA,
      isStandalonePWA,
      isMinimalUI,
      installed
    });
    
    return installed;
  }, []);

  /**
   * 푸시 알림 권한 요청
   */
  const requestNotificationPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      console.warn('[PWA] 브라우저가 알림을 지원하지 않습니다.');
      return false;
    }
    
    if (Notification.permission === 'granted') {
      console.log('[PWA] 알림 권한이 이미 허용되어 있습니다.');
      return true;
    }
    
    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      console.log('[PWA] 알림 권한 요청 결과:', permission);
      return permission === 'granted';
    }
    
    console.warn('[PWA] 알림 권한이 거부되어 있습니다.');
    return false;
  }, []);

  /**
   * 로컬 알림 전송
   */
  const sendLocalNotification = useCallback(async (title, options = {}) => {
    const hasPermission = await requestNotificationPermission();
    
    if (!hasPermission) {
      console.warn('[PWA] 알림 권한이 없어 알림을 전송할 수 없습니다.');
      return false;
    }
    
    try {
      const notification = new Notification(title, {
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-72x72.png',
        vibrate: [100, 50, 100],
        ...options
      });
      
      console.log('[PWA] 로컬 알림 전송:', title);
      
      // 자동 닫기 (5초 후)
      setTimeout(() => {
        notification.close();
      }, 5000);
      
      return true;
      
    } catch (error) {
      console.error('[PWA] 로컬 알림 전송 실패:', error);
      return false;
    }
  }, [requestNotificationPermission]);

  /**
   * PWA 기능 초기화
   */
  useEffect(() => {
    // Service Worker 등록
    registerServiceWorker();
    
    // PWA 설치 이벤트 리스너
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    
    // 설치 상태 확인
    checkInstallStatus();
    
    // 온라인/오프라인 상태 리스너
    const cleanupOnlineStatus = handleOnlineStatus();
    
    // PWA 설치 완료 이벤트
    window.addEventListener('appinstalled', () => {
      console.log('[PWA] PWA 설치 완료');
      setIsInstalled(true);
      setIsInstallable(false);
      setInstallPrompt(null);
    });
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
      cleanupOnlineStatus();
    };
  }, [registerServiceWorker, handleInstallPrompt, checkInstallStatus, handleOnlineStatus]);

  return {
    // 상태
    isInstallable,
    isInstalled,
    isOnline,
    updateAvailable,
    swRegistration,
    
    // 액션
    installPWA,
    applyUpdate,
    requestNotificationPermission,
    sendLocalNotification,
    
    // 유틸리티
    checkInstallStatus
  };
};