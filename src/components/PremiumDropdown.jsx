import React, { useState, useRef, useEffect } from 'react';

const PremiumDropdown = ({ 
  children, 
  trigger,
  position = 'bottom-left',
  className = '',
  variant = 'default',
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  
  const variants = {
    default: 'bg-white border border-neutral-200 shadow-lg',
    glass: 'backdrop-blur-md bg-white/90 border border-white/20 shadow-xl',
    dark: 'bg-neutral-800 border border-neutral-700 shadow-lg'
  };
  
  const positions = {
    'bottom-left': 'top-full left-0 mt-2',
    'bottom-right': 'top-full right-0 mt-2',
    'top-left': 'bottom-full left-0 mb-2',
    'top-right': 'bottom-full right-0 mb-2'
  };
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleTriggerClick = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <div className="relative inline-block" {...props}>
      <div 
        ref={triggerRef}
        onClick={handleTriggerClick}
        className="cursor-pointer"
      >
        {trigger}
      </div>
      
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`absolute z-50 min-w-48 rounded-xl py-2 transition-all duration-200 animate-fade-in-scale ${variants[variant]} ${positions[position]} ${className}`}
        >
          {children}
        </div>
      )}
    </div>
  );
};

const PremiumDropdownItem = ({ 
  children, 
  onClick,
  className = '',
  disabled = false,
  icon,
  ...props 
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };
  
  return (
    <div
      className={`flex items-center px-4 py-2 text-sm cursor-pointer transition-colors duration-150 ${
        disabled 
          ? 'text-neutral-400 cursor-not-allowed' 
          : 'text-neutral-700 hover:bg-neutral-50 hover:text-primary-600'
      } ${className}`}
      onClick={handleClick}
      role="menuitem"
      {...props}
    >
      {icon && (
        <span className="mr-3 flex-shrink-0">
          {icon}
        </span>
      )}
      {children}
    </div>
  );
};

const PremiumDropdownDivider = ({ className = '', ...props }) => {
  return (
    <div 
      className={`my-1 border-t border-neutral-200 ${className}`}
      role="separator"
      {...props}
    />
  );
};

const PremiumDropdownHeader = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`px-4 py-2 text-xs font-semibold text-neutral-500 uppercase tracking-wider ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Compound component pattern
PremiumDropdown.Item = PremiumDropdownItem;
PremiumDropdown.Divider = PremiumDropdownDivider;
PremiumDropdown.Header = PremiumDropdownHeader;

export default PremiumDropdown;