import React from 'react';

const ResponsiveContainer = ({ 
  children, 
  size = 'default',
  className = '',
  ...props 
}) => {
  const sizes = {
    sm: 'max-w-2xl',
    default: 'max-w-6xl', 
    lg: 'max-w-7xl',
    full: 'max-w-full',
    screen: 'max-w-screen-2xl'
  };
  
  return (
    <div 
      className={`container-premium ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// 특화된 컨테이너들
const HeroContainer = ({ children, className = '', ...props }) => (
  <ResponsiveContainer
    size="lg"
    className={`text-center space-component ${className}`}
    {...props}
  >
    {children}
  </ResponsiveContainer>
);

const ContentContainer = ({ children, className = '', ...props }) => (
  <ResponsiveContainer
    size="default"
    className={`space-y-8 md:space-y-12 lg:space-y-16 ${className}`}
    {...props}
  >
    {children}
  </ResponsiveContainer>
);

const FormContainer = ({ children, className = '', ...props }) => (
  <ResponsiveContainer
    size="sm"
    className={`space-y-6 ${className}`}
    {...props}
  >
    {children}
  </ResponsiveContainer>
);

// Compound exports
ResponsiveContainer.Hero = HeroContainer;
ResponsiveContainer.Content = ContentContainer;
ResponsiveContainer.Form = FormContainer;

export default ResponsiveContainer;