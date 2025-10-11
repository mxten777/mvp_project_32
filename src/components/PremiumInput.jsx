import React from 'react';

const PremiumInput = ({ 
  label,
  error,
  icon: Icon,
  rightIcon: RightIcon,
  variant = 'default',
  size = 'md',
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full border transition-all duration-300 focus-premium';
  
  const variants = {
    default: 'bg-white border-neutral-300 focus:border-primary-500 focus:ring-primary-500/20',
    filled: 'bg-neutral-50 border-transparent focus:bg-white focus:border-primary-500 focus:ring-primary-500/20',
    glass: 'bg-white/10 backdrop-blur-md border-white/30 focus:border-white/50 text-white placeholder-white/70',
    minimal: 'bg-transparent border-0 border-b-2 border-neutral-300 focus:border-primary-500 rounded-none'
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm rounded-lg',
    md: 'px-4 py-3 text-base rounded-xl',
    lg: 'px-6 py-4 text-lg rounded-xl'
  };
  
  const errorClasses = error 
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
    : '';
  
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-neutral-700 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icon className="w-5 h-5 text-neutral-400" />
          </div>
        )}
        
        <input
          className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${errorClasses} ${
            Icon ? 'pl-10' : ''
          } ${RightIcon ? 'pr-10' : ''} ${className}`}
          {...props}
        />
        
        {RightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <RightIcon className="w-5 h-5 text-neutral-400" />
          </div>
        )}
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-600 animate-slide-in-up">
          {error}
        </p>
      )}
    </div>
  );
};

export default PremiumInput;