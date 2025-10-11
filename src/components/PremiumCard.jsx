import React from 'react';

const PremiumCard = ({ 
  children, 
  variant = 'default', 
  hover = true,
  className = '',
  ...props 
}) => {
  const baseClasses = 'relative overflow-hidden transition-all duration-300';
  
  const variants = {
    default: 'card-premium bg-white border border-neutral-200 shadow-lg',
    glass: 'card-glass backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl',
    elevated: 'bg-white border border-neutral-200 shadow-2xl rounded-2xl',
    gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 border border-primary-200 shadow-lg rounded-2xl',
    dark: 'bg-neutral-900 border border-neutral-800 text-white shadow-2xl rounded-2xl'
  };
  
  const hoverClasses = hover ? 'hover:shadow-2xl hover:-translate-y-1' : '';
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const PremiumCardHeader = ({ children, className = '' }) => (
  <div className={`p-6 pb-4 ${className}`}>
    {children}
  </div>
);

const PremiumCardBody = ({ children, className = '' }) => (
  <div className={`p-6 pt-2 ${className}`}>
    {children}
  </div>
);

const PremiumCardFooter = ({ children, className = '' }) => (
  <div className={`p-6 pt-4 border-t border-neutral-100 bg-neutral-50/50 ${className}`}>
    {children}
  </div>
);

PremiumCard.Header = PremiumCardHeader;
PremiumCard.Body = PremiumCardBody;
PremiumCard.Footer = PremiumCardFooter;

export default PremiumCard;