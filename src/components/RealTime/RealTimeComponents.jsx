import React from 'react';

/**
 * 실시간 연결 상태 표시 컴포넌트
 * 명확하고 읽기 쉬운 UI로 구성
 */
const RealTimeStatus = ({ isConnected, lastUpdated, onRefresh }) => {
  const formatLastUpdated = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);
    
    if (diff < 10) return '방금 전';
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    return date.toLocaleTimeString('ko-KR');
  };

  return (
    <div className="flex items-center justify-between bg-white rounded-lg p-4 shadow-sm border">
      {/* 연결 상태 */}
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${
          isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'
        }`}></div>
        
        <div>
          <p className="font-medium text-gray-800">
            {isConnected ? '실시간 연결됨' : '연결 끊어짐'}
          </p>
          <p className="text-sm text-gray-500">
            마지막 업데이트: {formatLastUpdated(lastUpdated)}
          </p>
        </div>
      </div>

      {/* 새로고침 버튼 */}
      <button
        onClick={onRefresh}
        className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
      >
        <span className="text-sm">🔄</span>
        <span className="text-sm font-medium">새로고침</span>
      </button>
    </div>
  );
};

/**
 * 실시간 메트릭 카드
 * 각 메트릭을 명확하게 표시
 */
const RealTimeMetricCard = ({ title, value, unit, icon, color, trend }) => {
  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200',
      red: 'bg-red-50 text-red-600 border-red-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200'
    };
    return colors[color] || colors.blue;
  };

  const getTrendIcon = (trend) => {
    if (trend > 0) return '📈';
    if (trend < 0) return '📉';
    return '➡️';
  };

  return (
    <div className={`p-4 rounded-xl border-2 transition-all hover:shadow-md ${getColorClasses(color)}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        {trend !== undefined && (
          <span className="text-sm font-medium">
            {getTrendIcon(trend)} {Math.abs(trend)}%
          </span>
        )}
      </div>
      
      <h3 className="font-bold text-lg mb-1">
        {typeof value === 'number' ? value.toLocaleString() : value}
        {unit && <span className="text-sm font-normal ml-1">{unit}</span>}
      </h3>
      
      <p className="text-sm opacity-80">{title}</p>
    </div>
  );
};

/**
 * 실시간 활동 피드
 * 최근 활동을 시간순으로 표시
 */
const RealTimeActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    const icons = {
      rental: '📝',
      return: '📦',
      maintenance: '🔧',
      system: '⚙️',
      user: '👤',
      alert: '🚨'
    };
    return icons[type] || '📋';
  };

  const getStatusColor = (status) => {
    const colors = {
      success: 'text-green-600 bg-green-50',
      info: 'text-blue-600 bg-blue-50',
      warning: 'text-yellow-600 bg-yellow-50',
      error: 'text-red-600 bg-red-50'
    };
    return colors[status] || colors.info;
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        📊 실시간 활동
      </h3>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities && activities.length > 0 ? (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${getStatusColor(activity.status)}`}>
                {getActivityIcon(activity.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 leading-relaxed">
                  {activity.message}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-gray-500">
                    👤 {activity.user}
                  </span>
                  <span className="text-xs text-gray-400">
                    🕐 {formatTime(activity.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-4xl mb-2">📭</p>
            <p>최근 활동이 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 시스템 상태 모니터
 * 각 시스템 컴포넌트의 상태를 표시
 */
const SystemStatusMonitor = ({ systemStatus }) => {
  const getStatusInfo = (status) => {
    const statusMap = {
      healthy: { icon: '✅', text: '정상', color: 'text-green-600 bg-green-50 border-green-200' },
      warning: { icon: '⚠️', text: '주의', color: 'text-yellow-600 bg-yellow-50 border-yellow-200' },
      error: { icon: '❌', text: '오류', color: 'text-red-600 bg-red-50 border-red-200' }
    };
    return statusMap[status] || statusMap.error;
  };

  const systemComponents = [
    { key: 'database', name: '데이터베이스', icon: '🗄️' },
    { key: 'api', name: 'API 서버', icon: '🔗' },
    { key: 'storage', name: '저장소', icon: '💾' },
    { key: 'network', name: '네트워크', icon: '🌐' }
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        🖥️ 시스템 상태
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {systemComponents.map((component) => {
          const status = systemStatus?.[component.key] || 'error';
          const statusInfo = getStatusInfo(status);
          
          return (
            <div
              key={component.key}
              className={`p-4 rounded-lg border-2 ${statusInfo.color}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{component.icon}</span>
                  <span className="font-medium">{component.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">{statusInfo.icon}</span>
                  <span className="text-sm font-medium">{statusInfo.text}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export {
  RealTimeStatus,
  RealTimeMetricCard,
  RealTimeActivityFeed,
  SystemStatusMonitor
};