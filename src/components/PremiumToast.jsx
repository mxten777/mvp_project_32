import React, { useEffect, useState, useCallback } from 'react';

const PremiumToast = ({ 
  open, 
  message, 
  title,
  type = 'success', 
  variant = 'default',
  position = 'top-right',
  duration = 4000, 
  onClose,
  className = '',
  closable = true,
  icon,
  action,
  ...props 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  
  const handleClose = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, 300);
  }, [onClose]);
  
  useEffect(() => {
    if (open) {
      setIsVisible(true);
      setIsLeaving(false);
      
      if (duration > 0) {
        const timer = setTimeout(() => {
          handleClose();
        }, duration);
        return () => clearTimeout(timer);
      }
    }
  }, [open, duration, handleClose]);
  
  if (!open || !isVisible) return null;
  
  const types = {
    success: {
      bg: 'bg-green-50 border-green-200',
      text: 'text-green-800',
      icon: '✅',
      accent: 'border-l-green-500'
    },
    error: {
      bg: 'bg-red-50 border-red-200',
      text: 'text-red-800',
      icon: '❌',
      accent: 'border-l-red-500'
    },
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      text: 'text-yellow-800',
      icon: '⚠️',
      accent: 'border-l-yellow-500'
    },
    info: {
      bg: 'bg-blue-50 border-blue-200',
      text: 'text-blue-800',
      icon: 'ℹ️',
      accent: 'border-l-blue-500'
    }
  };
  
  const variants = {
    default: `border ${types[type].bg} ${types[type].text} border-l-4 ${types[type].accent}`,
    filled: `${type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'} text-white`,
    glass: 'backdrop-blur-md bg-white/90 border border-white/20 text-neutral-800 shadow-xl'
  };
  
  const positions = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2'
  };
  
  const animationClass = isLeaving 
    ? 'animate-slide-out-right opacity-0 scale-95' 
    : 'animate-slide-in-up opacity-100 scale-100';
  
  return (
    <div
      className={`fixed z-[9999] max-w-sm w-full transition-all duration-300 ${positions[position]} ${animationClass}`}
      {...props}
    >
      <div className={`rounded-xl shadow-lg p-4 ${variants[variant]} ${className}`}>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            {icon || (
              <span className="text-xl">
                {types[type].icon}
              </span>
            )}
          </div>
          
          <div className="ml-3 flex-1">
            {title && (
              <h4 className="text-sm font-semibold mb-1">
                {title}
              </h4>
            )}
            <p className="text-sm">
              {message}
            </p>
            
            {action && (
              <div className="mt-3">
                {action}
              </div>
            )}
          </div>
          
          {closable && (
            <button
              onClick={handleClose}
              className="flex-shrink-0 ml-4 text-lg leading-none hover:opacity-70 transition-opacity"
              aria-label="닫기"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumToast;