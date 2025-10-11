import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 실시간 알림 센터
 * 직관적이고 사용하기 쉬운 인터페이스
 */
const RealTimeNotificationCenter = ({ 
  notifications, 
  unreadCount, 
  onMarkAsRead, 
  onClearAll 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* 알림 벨 아이콘 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <span className="text-2xl">🔔</span>
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </motion.span>
        )}
      </button>

      {/* 알림 패널 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border z-50 max-h-96 overflow-hidden"
          >
            {/* 헤더 */}
            <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-800">실시간 알림</h3>
                <div className="flex gap-2">
                  <button
                    onClick={onClearAll}
                    className="text-sm text-gray-500 hover:text-gray-700 px-2 py-1 rounded hover:bg-gray-100"
                  >
                    모두 삭제
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-500 hover:text-gray-700 p-1 rounded hover:bg-gray-100"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>

            {/* 알림 목록 */}
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  <span className="text-4xl mb-2 block">📭</span>
                  <p>새로운 알림이 없습니다</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors ${
                      notification.read ? 'opacity-60' : 'bg-blue-50'
                    }`}
                    onClick={() => onMarkAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl flex-shrink-0">
                        {notification.type === 'success' ? '✅' : 
                         notification.type === 'warning' ? '⚠️' : 
                         notification.type === 'error' ? '❌' : '📢'}
                      </span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1">
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">
                          {notification.message}
                        </p>
                        <span className="text-xs text-gray-400">
                          {new Date(notification.timestamp).toLocaleString('ko-KR')}
                        </span>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/**
 * 개별 토스트 알림
 * 우하단에 표시되는 팝업 알림
 */
const RealTimeToast = ({ notification, onClose }) => {
  const getToastStyles = () => {
    const baseStyles = "relative overflow-hidden rounded-xl shadow-lg border-l-4 p-4 max-w-sm";
    
    switch (notification.type) {
      case 'success':
        return `${baseStyles} bg-green-50 border-green-500 text-green-800`;
      case 'warning':
        return `${baseStyles} bg-yellow-50 border-yellow-500 text-yellow-800`;
      case 'error':
        return `${baseStyles} bg-red-50 border-red-500 text-red-800`;
      default:
        return `${baseStyles} bg-blue-50 border-blue-500 text-blue-800`;
    }
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return '📢';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 300, scale: 0.3 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.5 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={getToastStyles()}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0">{getIcon()}</span>
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{notification.title}</h4>
          <p className="text-sm opacity-90">{notification.message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-current opacity-50 hover:opacity-100 transition-opacity p-1"
        >
          ✕
        </button>
      </div>
      
      {/* 진행 바 */}
      <motion.div
        initial={{ width: "100%" }}
        animate={{ width: "0%" }}
        transition={{ duration: 5, ease: "linear" }}
        className="absolute bottom-0 left-0 h-1 bg-current opacity-30"
      />
    </motion.div>
  );
};

/**
 * 토스트 알림 컨테이너
 * 여러 토스트를 관리
 */
const RealTimeToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  // 토스트 제거 함수
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  // 새 토스트 추가
  const addToast = useCallback((notification) => {
    const toast = {
      ...notification,
      id: Date.now()
    };
    
    setToasts(prev => [...prev, toast]);
    
    // 5초 후 자동 제거
    setTimeout(() => {
      removeToast(toast.id);
    }, 5000);
  }, [removeToast]);

  // 전역에서 접근 가능하도록 함수 등록
  useEffect(() => {
    window.showRealTimeToast = addToast;
    return () => {
      delete window.showRealTimeToast;
    };
  }, [addToast]);

  return (
    <div className="fixed bottom-0 right-0 p-6 pointer-events-none z-50">
      <AnimatePresence>
        {toasts.map((toast) => (
          <div key={toast.id} className="mb-4 pointer-events-auto">
            <RealTimeToast
              notification={toast}
              onClose={() => removeToast(toast.id)}
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export {
  RealTimeNotificationCenter,
  RealTimeToast,
  RealTimeToastContainer
};