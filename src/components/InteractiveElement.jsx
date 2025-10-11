import React, { useState } from 'react';

const InteractiveElement = ({ 
  children, 
  animation = 'lift',
  className = '',
  disabled = false,
  onClick,
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  
  const animations = {
    lift: 'hover-lift',
    scale: 'hover-scale',
    rotate: 'hover-rotate',
    none: ''
  };
  
  const pressedClass = isPressed ? 'scale-95' : '';
  
  const handleMouseDown = () => {
    if (!disabled) setIsPressed(true);
  };
  
  const handleMouseUp = () => {
    setIsPressed(false);
  };
  
  const handleMouseLeave = () => {
    setIsPressed(false);
  };
  
  const handleClick = (e) => {
    if (!disabled && onClick) {
      onClick(e);
    }
  };
  
  return (
    <div
      className={`transition-transform duration-150 cursor-pointer ${animations[animation]} ${pressedClass} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      {...props}
    >
      {children}
    </div>
  );
};

const FloatingElement = ({ 
  children, 
  className = '',
  intensity = 'normal',
  ...props 
}) => {
  const intensities = {
    subtle: 'animate-float',
    normal: 'animate-float',
    strong: 'animate-bounce-in'
  };
  
  return (
    <div
      className={`${intensities[intensity]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const PulsingElement = ({ 
  children, 
  className = '',
  speed = 'normal',
  ...props 
}) => {
  const speeds = {
    slow: 'animate-pulse [animation-duration:3s]',
    normal: 'animate-pulse',
    fast: 'animate-pulse [animation-duration:1s]'
  };
  
  return (
    <div
      className={`${speeds[speed]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

const LoadingSpinner = ({ 
  size = 'md',
  className = '',
  ...props 
}) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };
  
  return (
    <div
      className={`loading-spinner ${sizes[size]} ${className}`}
      {...props}
    />
  );
};

const CounterAnimation = ({ 
  value, 
  duration = 1000,
  className = '',
  ...props 
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  React.useEffect(() => {
    const startValue = 0;
    const endValue = value;
    const startTime = Date.now();
    
    const updateValue = () => {
      const currentTime = Date.now();
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const currentValue = Math.floor(startValue + (endValue - startValue) * progress);
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(updateValue);
      }
    };
    
    requestAnimationFrame(updateValue);
  }, [value, duration]);
  
  return (
    <span className={className} {...props}>
      {displayValue.toLocaleString()}
    </span>
  );
};

// Compound exports
InteractiveElement.Float = FloatingElement;
InteractiveElement.Pulse = PulsingElement;
InteractiveElement.Spinner = LoadingSpinner;
InteractiveElement.Counter = CounterAnimation;

export default InteractiveElement;