import React from 'react';

const PremiumModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'md',
  variant = 'default',
  className = ''
}) => {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4'
  };

  const variants = {
    default: 'bg-white border border-neutral-200',
    glass: 'bg-white/90 backdrop-blur-xl border border-white/30',
    dark: 'bg-neutral-900 border border-neutral-800 text-white'
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className={`
          relative w-full ${sizes[size]} ${variants[variant]} 
          rounded-2xl shadow-2xl transform transition-all duration-300 
          animate-fade-in-scale ${className}
        `}>
          {/* Header */}
          {title && (
            <div className="flex items-center justify-between p-6 pb-4 border-b border-neutral-200">
              <h3 className="text-xl font-bold text-neutral-900">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}
          
          {/* Body */}
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

const PremiumModalHeader = ({ children, onClose }) => (
  <div className="flex items-center justify-between p-6 pb-4 border-b border-neutral-200">
    <div>{children}</div>
    {onClose && (
      <button
        onClick={onClose}
        className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    )}
  </div>
);

const PremiumModalBody = ({ children, className = '' }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

const PremiumModalFooter = ({ children, className = '' }) => (
  <div className={`p-6 pt-4 border-t border-neutral-200 bg-neutral-50/50 flex justify-end space-x-3 ${className}`}>
    {children}
  </div>
);

PremiumModal.Header = PremiumModalHeader;
PremiumModal.Body = PremiumModalBody;
PremiumModal.Footer = PremiumModalFooter;

export default PremiumModal;