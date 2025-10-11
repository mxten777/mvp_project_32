import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePWA } from '../../hooks/usePWA';

/**
 * PWA 설치 및 관리 컴포넌트
 * 앱 설치, 업데이트, 오프라인 상태 관리
 * 가독성을 위해 기능별로 구조화
 */
const PWAInstallButton = () => {
  const {
    isInstallable,
    isInstalled,
    isOnline,
    updateAvailable,
    installPWA,
    applyUpdate,
    sendLocalNotification
  } = usePWA();

  const [showDetails, setShowDetails] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [updating, setUpdating] = useState(false);

  /**
   * PWA 설치 처리
   */
  const handleInstall = async () => {
    setInstalling(true);
    
    try {
      const success = await installPWA();
      
      if (success) {
        await sendLocalNotification(
          'MVP Platform 설치 완료!',
          {
            body: '이제 앱처럼 사용하실 수 있습니다.',
            tag: 'pwa-installed'
          }
        );
      }
    } catch (error) {
      console.error('PWA 설치 실패:', error);
    } finally {
      setInstalling(false);
    }
  };

  /**
   * 업데이트 적용 처리
   */
  const handleUpdate = async () => {
    setUpdating(true);
    
    try {
      await applyUpdate();
    } catch (error) {
      console.error('업데이트 적용 실패:', error);
    } finally {
      setUpdating(false);
    }
  };

  /**
   * 설치 버튼 렌더링
   */
  const renderInstallButton = () => {
    if (!isInstallable || isInstalled) return null;

    return (
      <motion.button
        onClick={handleInstall}
        disabled={installing}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-xl font-medium
          transition-all duration-300 shadow-lg
          ${installing 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
          }
        `}
        whileHover={!installing ? { scale: 1.02 } : {}}
        whileTap={!installing ? { scale: 0.98 } : {}}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        {installing ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            설치 중...
          </>
        ) : (
          <>
            <span className="text-lg">📱</span>
            앱으로 설치
          </>
        )}
      </motion.button>
    );
  };

  /**
   * 업데이트 버튼 렌더링
   */
  const renderUpdateButton = () => {
    if (!updateAvailable) return null;

    return (
      <motion.button
        onClick={handleUpdate}
        disabled={updating}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-xl font-medium
          transition-all duration-300 shadow-lg
          ${updating 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white'
          }
        `}
        whileHover={!updating ? { scale: 1.02 } : {}}
        whileTap={!updating ? { scale: 0.98 } : {}}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
      >
        {updating ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            업데이트 중...
          </>
        ) : (
          <>
            <span className="text-lg">🔄</span>
            업데이트 적용
          </>
        )}
      </motion.button>
    );
  };

  /**
   * 연결 상태 표시
   */
  const renderConnectionStatus = () => {
    return (
      <motion.div
        className={`
          flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium
          ${isOnline 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
          }
        `}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        layout
      >
        <div 
          className={`
            w-2 h-2 rounded-full
            ${isOnline ? 'bg-green-500' : 'bg-red-500'}
            animate-pulse
          `} 
        />
        {isOnline ? '온라인' : '오프라인'}
      </motion.div>
    );
  };

  /**
   * PWA 상태 세부 정보
   */
  const renderStatusDetails = () => {
    if (!showDetails) return null;

    return (
      <motion.div
        className="absolute top-full left-0 mt-2 p-4 bg-white rounded-xl shadow-xl border z-50 min-w-64"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
      >
        <h3 className="font-semibold text-gray-800 mb-3">PWA 상태</h3>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">설치 가능:</span>
            <span className={`font-medium ${isInstallable ? 'text-green-600' : 'text-gray-500'}`}>
              {isInstallable ? '✅ 예' : '❌ 아니요'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">설치됨:</span>
            <span className={`font-medium ${isInstalled ? 'text-green-600' : 'text-gray-500'}`}>
              {isInstalled ? '✅ 예' : '❌ 아니요'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">연결 상태:</span>
            <span className={`font-medium ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
              {isOnline ? '🟢 온라인' : '🔴 오프라인'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">업데이트:</span>
            <span className={`font-medium ${updateAvailable ? 'text-orange-600' : 'text-green-600'}`}>
              {updateAvailable ? '🟠 사용 가능' : '✅ 최신'}
            </span>
          </div>
        </div>
        
        {isInstalled && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              💡 앱이 설치되어 있습니다. 홈 화면에서 실행하세요!
            </p>
          </div>
        )}
      </motion.div>
    );
  };

  // PWA 기능이 지원되지 않으면 렌더링하지 않음
  if (!('serviceWorker' in navigator)) {
    return null;
  }

  return (
    <div className="relative">
      {/* PWA 컨트롤 패널 */}
      <motion.div 
        className="flex items-center gap-2 flex-wrap"
        layout
      >
        {/* 연결 상태 */}
        {renderConnectionStatus()}
        
        {/* 설치 버튼 */}
        <AnimatePresence>
          {renderInstallButton()}
        </AnimatePresence>
        
        {/* 업데이트 버튼 */}
        <AnimatePresence>
          {renderUpdateButton()}
        </AnimatePresence>
        
        {/* 상세 정보 토글 버튼 */}
        <motion.button
          onClick={() => setShowDetails(!showDetails)}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="text-gray-600">ℹ️</span>
        </motion.button>
      </motion.div>
      
      {/* 상세 정보 패널 */}
      <AnimatePresence>
        {renderStatusDetails()}
      </AnimatePresence>
      
      {/* 배경 클릭으로 상세 패널 닫기 */}
      {showDetails && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default PWAInstallButton;