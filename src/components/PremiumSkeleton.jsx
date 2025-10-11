import React from 'react';

const PremiumSkeleton = ({ 
  variant = 'rectangular',
  width = '100%',
  height = 'auto',
  className = '',
  animation = 'pulse',
  ...props 
}) => {
  const baseClasses = 'bg-neutral-200 dark:bg-neutral-700';
  
  const variants = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded h-4',
    card: 'rounded-xl h-48',
    avatar: 'rounded-full w-12 h-12'
  };
  
  const animations = {
    pulse: 'animate-pulse',
    shimmer: 'animate-shimmer',
    none: ''
  };
  
  const style = {
    width: width,
    height: variant === 'text' ? '1rem' : height
  };
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${animations[animation]} ${className}`}
      style={style}
      {...props}
    />
  );
};

// 복합 스켈레톤 컴포넌트들
const PremiumSkeletonCard = ({ className = '', ...props }) => {
  return (
    <div className={`space-y-4 p-6 ${className}`} {...props}>
      <PremiumSkeleton variant="text" width="60%" />
      <PremiumSkeleton variant="text" width="80%" />
      <PremiumSkeleton variant="text" width="40%" />
      <PremiumSkeleton variant="rectangular" height="200px" />
    </div>
  );
};

const PremiumSkeletonList = ({ count = 3, className = '', ...props }) => {
  return (
    <div className={`space-y-3 ${className}`} {...props}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center space-x-4">
          <PremiumSkeleton variant="avatar" />
          <div className="flex-1 space-y-2">
            <PremiumSkeleton variant="text" width="75%" />
            <PremiumSkeleton variant="text" width="50%" />
          </div>
        </div>
      ))}
    </div>
  );
};

const PremiumSkeletonTable = ({ rows = 5, columns = 4, className = '', ...props }) => {
  return (
    <div className={`space-y-4 ${className}`} {...props}>
      {/* Header */}
      <div className="flex space-x-4">
        {Array.from({ length: columns }).map((_, index) => (
          <PremiumSkeleton key={index} variant="text" width="100px" className="flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex space-x-4">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <PremiumSkeleton key={colIndex} variant="text" className="flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
};

// Compound component pattern
PremiumSkeleton.Card = PremiumSkeletonCard;
PremiumSkeleton.List = PremiumSkeletonList;
PremiumSkeleton.Table = PremiumSkeletonTable;

export default PremiumSkeleton;