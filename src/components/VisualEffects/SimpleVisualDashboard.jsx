import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * 간소화된 비주얼 대시보드
 */
const SimpleVisualDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [readingMode, setReadingMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  // 시간 업데이트
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dashboardData = {
    stats: {
      totalRentals: 1247,
      activeRentals: 189,
      totalRevenue: 12540000,
      userSatisfaction: 94.5,
      equipmentUtilization: 87.3
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      highContrast
        ? 'bg-black text-white'
        : readingMode 
          ? 'bg-white text-gray-900' 
          : 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white'
    }`}>
      {/* 헤더 */}
      <div className="p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className={`text-4xl font-bold ${
              highContrast ? 'text-white' : readingMode ? 'text-gray-900' : 'text-white'
            }`}>
              🚀 비주얼 대시보드
            </h1>
            <p className={`text-lg mt-2 ${
              highContrast ? 'text-gray-300' : readingMode ? 'text-gray-600' : 'text-gray-300'
            }`}>
              실시간 모니터링 및 관리 시스템
            </p>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => setReadingMode(!readingMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                readingMode 
                  ? 'bg-blue-600 text-white hover:bg-blue-700' 
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              {readingMode ? '🎨 비주얼 모드' : '📖 읽기 모드'}
            </button>
            
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                highContrast
                  ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                  : readingMode 
                    ? 'bg-gray-600 text-white hover:bg-gray-700' 
                    : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              {highContrast ? '🔲 고대비 OFF' : '🔲 고대비 ON'}
            </button>
            
            <Link
              to="/dashboard"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                readingMode 
                  ? 'bg-gray-600 text-white hover:bg-gray-700' 
                  : 'bg-white bg-opacity-20 text-white hover:bg-opacity-30'
              }`}
            >
              ← 일반 대시보드
            </Link>
          </div>
        </div>

        {/* 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-blue-50 border-blue-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${readingMode ? 'text-blue-600' : 'text-blue-300'}`}>
                  총 대여 건수
                </p>
                <p className={`text-3xl font-bold mt-1 ${readingMode ? 'text-blue-900' : 'text-white'}`}>
                  {dashboardData.stats.totalRentals.toLocaleString()}
                </p>
              </div>
              <div className={`text-4xl ${readingMode ? 'text-blue-500' : 'text-blue-400'}`}>
                📊
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-green-50 border-green-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${readingMode ? 'text-green-600' : 'text-green-300'}`}>
                  활성 대여
                </p>
                <p className={`text-3xl font-bold mt-1 ${readingMode ? 'text-green-900' : 'text-white'}`}>
                  {dashboardData.stats.activeRentals}
                </p>
              </div>
              <div className={`text-4xl ${readingMode ? 'text-green-500' : 'text-green-400'}`}>
                🔄
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-purple-50 border-purple-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${readingMode ? 'text-purple-600' : 'text-purple-300'}`}>
                  총 수익
                </p>
                <p className={`text-3xl font-bold mt-1 ${readingMode ? 'text-purple-900' : 'text-white'}`}>
                  ₩{(dashboardData.stats.totalRevenue / 10000).toFixed(0)}만
                </p>
              </div>
              <div className={`text-4xl ${readingMode ? 'text-purple-500' : 'text-purple-400'}`}>
                💰
              </div>
            </div>
          </div>

          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-orange-50 border-orange-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm ${readingMode ? 'text-orange-600' : 'text-orange-300'}`}>
                  고객 만족도
                </p>
                <p className={`text-3xl font-bold mt-1 ${readingMode ? 'text-orange-900' : 'text-white'}`}>
                  {dashboardData.stats.userSatisfaction}%
                </p>
              </div>
              <div className={`text-4xl ${readingMode ? 'text-orange-500' : 'text-orange-400'}`}>
                ⭐
              </div>
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠 영역 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-white border-gray-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <h3 className={`text-2xl font-bold mb-4 ${readingMode ? 'text-gray-900' : 'text-white'}`}>
              📈 실시간 차트
            </h3>
            <div className={`h-64 rounded-xl flex items-center justify-center ${
              readingMode ? 'bg-gray-100' : 'bg-black bg-opacity-20'
            }`}>
              <p className={`text-lg ${readingMode ? 'text-gray-600' : 'text-gray-300'}`}>
                차트 영역 (개발 예정)
              </p>
            </div>
          </div>

          <div className={`p-6 rounded-2xl backdrop-blur-md border ${
            readingMode 
              ? 'bg-white border-gray-200' 
              : 'bg-white bg-opacity-10 border-white border-opacity-20'
          }`}>
            <h3 className={`text-2xl font-bold mb-4 ${readingMode ? 'text-gray-900' : 'text-white'}`}>
              🎯 빠른 액션
            </h3>
            <div className="space-y-3">
              {['새 대여 등록', '재고 관리', '고객 관리', '보고서 생성'].map((action, index) => (
                <button
                  key={index}
                  className={`w-full p-4 rounded-xl text-left transition-all hover:scale-105 ${
                    readingMode 
                      ? 'bg-blue-50 text-blue-900 hover:bg-blue-100' 
                      : 'bg-white bg-opacity-10 text-white hover:bg-opacity-20'
                  }`}
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 푸터 - 완전히 새로운 접근 */}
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
            
            <div className="text-sm border-t pt-4" style={{
              borderColor: readingMode ? '#d1d5db' : 'rgba(255,255,255,0.2)'
            }}>
              <div className="flex items-center justify-center gap-6 flex-wrap">
                <span 
                  className="font-bold"
                  style={{
                    color: readingMode ? '#6b7280' : '#ffffff',
                    textShadow: !readingMode ? '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)' : 'none'
                  }}
                >
                  🚀 실시간 업데이트
                </span>
                <span 
                  className="font-bold"
                  style={{
                    color: readingMode ? '#6b7280' : '#ffffff',
                    textShadow: !readingMode ? '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)' : 'none'
                  }}
                >
                  📊 인터랙티브 차트
                </span>
                <span 
                  className="font-bold"
                  style={{
                    color: readingMode ? '#6b7280' : '#ffffff',
                    textShadow: !readingMode ? '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)' : 'none'
                  }}
                >
                  🎨 3D 비주얼 효과
                </span>
                <span 
                  className="font-bold"
                  style={{
                    color: readingMode ? '#6b7280' : '#ffffff',
                    textShadow: !readingMode ? '0 0 10px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,1)' : 'none'
                  }}
                >
                  ⚡ 고성능 대시보드
                </span>
              </div>
              
              {(readingMode || highContrast) && (
                <div className="mt-3 pt-3" style={{
                  borderTop: readingMode ? '1px solid #d1d5db' : '1px solid rgba(255,255,255,0.3)'
                }}>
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

export default SimpleVisualDashboard;