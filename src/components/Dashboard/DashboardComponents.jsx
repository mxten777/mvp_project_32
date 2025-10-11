import React from 'react';
import { motion } from 'framer-motion';

/**
 * 통계 카드 컴포넌트 - 애니메이션과 아이콘이 포함된 KPI 표시
 */
export const StatCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'positive', 
  icon, 
  color = 'primary',
  isLoading = false,
  formatter = (val) => val,
  description
}) => {
  const colorClasses = {
    primary: 'bg-gradient-to-br from-primary-500 to-primary-600',
    secondary: 'bg-gradient-to-br from-secondary-500 to-secondary-600',
    success: 'bg-gradient-to-br from-green-500 to-green-600',
    warning: 'bg-gradient-to-br from-amber-500 to-amber-600',
    danger: 'bg-gradient-to-br from-red-500 to-red-600',
    info: 'bg-gradient-to-br from-blue-500 to-blue-600',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-600'
  };

  const changeColors = {
    positive: 'text-green-600 bg-green-100',
    negative: 'text-red-600 bg-red-100',
    neutral: 'text-gray-600 bg-gray-100'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl ${colorClasses[color]} flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
          {change && (
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${changeColors[changeType]}`}>
              {changeType === 'positive' ? '↗' : changeType === 'negative' ? '↘' : '→'} {change}
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            {title}
          </h3>
          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-24"></div>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-3xl font-bold text-gray-900"
            >
              {formatter(value)}
            </motion.div>
          )}
          {description && (
            <p className="text-sm text-gray-500 mt-2">
              {description}
            </p>
          )}
        </div>
      </div>
      
      {/* Decorative gradient line */}
      <div className={`h-1 ${colorClasses[color]} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
    </motion.div>
  );
};

/**
 * 진행률 바 컴포넌트
 */
export const ProgressBar = ({ 
  label, 
  value, 
  max = 100, 
  color = 'primary',
  showValue = true,
  animated = true
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  const colorClasses = {
    primary: 'bg-primary-600',
    secondary: 'bg-secondary-600',
    success: 'bg-green-600',
    warning: 'bg-amber-600',
    danger: 'bg-red-600'
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {showValue && (
          <span className="text-sm text-gray-500">
            {value} / {max} ({Math.round(percentage)}%)
          </span>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: animated ? 1 : 0, ease: "easeOut" }}
          className={`h-full ${colorClasses[color]} rounded-full relative overflow-hidden`}
        >
          {animated && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

/**
 * 활동 피드 컴포넌트
 */
export const ActivityFeed = ({ activities, maxItems = 5 }) => {
  const getActivityIcon = (type) => {
    const icons = {
      rental: '📋',
      return: '✅',
      maintenance: '🔧',
      alert: '⚠️',
      user: '👤',
      system: '⚙️'
    };
    return icons[type] || '📝';
  };

  const getActivityColor = (type) => {
    const colors = {
      rental: 'bg-blue-100 text-blue-800',
      return: 'bg-green-100 text-green-800',
      maintenance: 'bg-amber-100 text-amber-800',
      alert: 'bg-red-100 text-red-800',
      user: 'bg-purple-100 text-purple-800',
      system: 'bg-gray-100 text-gray-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now - time;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;
    if (diffHours < 24) return `${diffHours}시간 전`;
    return `${diffDays}일 전`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        📊 실시간 활동
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
      </h3>
      
      <div className="space-y-4">
        {activities.slice(0, maxItems).map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors duration-200"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${getActivityColor(activity.type)}`}>
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 mb-1">
                {activity.title}
              </p>
              <p className="text-xs text-gray-500 mb-2">
                {activity.description}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">
                  {formatTimeAgo(activity.timestamp)}
                </span>
                {activity.user && (
                  <>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-400">
                      {activity.user}
                    </span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {activities.length > maxItems && (
        <div className="mt-4 text-center">
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
            {activities.length - maxItems}개 더 보기
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * 실시간 상태 인디케이터
 */
export const StatusIndicator = ({ status, label, pulse = false }) => {
  const statusColors = {
    online: 'bg-green-400',
    offline: 'bg-red-400',
    warning: 'bg-amber-400',
    maintenance: 'bg-blue-400',
    loading: 'bg-gray-400'
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${statusColors[status]} ${pulse ? 'animate-pulse' : ''}`}></div>
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
  );
};

/**
 * 퀵 액션 버튼
 */
export const QuickActionButton = ({ 
  icon, 
  label, 
  onClick, 
  color = 'primary',
  badge,
  disabled = false
}) => {
  const colorClasses = {
    primary: 'bg-primary-50 text-primary-700 hover:bg-primary-100 border-primary-200',
    secondary: 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100 border-secondary-200',
    success: 'bg-green-50 text-green-700 hover:bg-green-100 border-green-200',
    warning: 'bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-200',
    danger: 'bg-red-50 text-red-700 hover:bg-red-100 border-red-200'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 min-w-[120px]
        ${disabled ? 'opacity-50 cursor-not-allowed' : colorClasses[color]}
      `}
    >
      <div className="text-2xl">
        {icon}
      </div>
      <span className="text-sm font-medium text-center">
        {label}
      </span>
      {badge && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
          {badge}
        </div>
      )}
    </motion.button>
  );
};

export default {
  StatCard,
  ProgressBar,
  ActivityFeed,
  StatusIndicator,
  QuickActionButton
};