import React from 'react';

const PageTransition = ({ 
  children, 
  animation = 'slideUp',
  duration = 'normal',
  delay = 0,
  className = '',
  ...props 
}) => {
  const animations = {
    slideUp: 'animate-slide-in-up',
    slideDown: 'animate-slide-in-down',
    slideLeft: 'animate-slide-in-left',
    slideRight: 'animate-slide-in-right',
    fadeIn: 'animate-fade-in',
    fadeScale: 'animate-fade-in-scale',
    bounce: 'animate-bounce-in',
    zoom: 'animate-zoom-in'
  };
  
  const durations = {
    fast: 'duration-200',
    normal: 'duration-300',
    slow: 'duration-500',
    slower: 'duration-700'
  };
  
  const delayClass = delay > 0 ? `delay-${delay}` : '';
  
  return (
    <div
      className={`${animations[animation]} ${durations[duration]} ${delayClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// 특화된 페이지 전환 컴포넌트들
const FadeTransition = ({ children, ...props }) => (
  <PageTransition animation="fadeIn" {...props}>
    {children}
  </PageTransition>
);

const SlideTransition = ({ children, direction = 'up', ...props }) => (
  <PageTransition animation={`slide${direction.charAt(0).toUpperCase() + direction.slice(1)}`} {...props}>
    {children}
  </PageTransition>
);

const ScaleTransition = ({ children, ...props }) => (
  <PageTransition animation="fadeScale" {...props}>
    {children}
  </PageTransition>
);

const StaggeredTransition = ({ children, staggerDelay = 100, ...props }) => {
  return (
    <div>
      {React.Children.map(children, (child, index) => (
        <PageTransition
          key={index}
          delay={index * staggerDelay}
          {...props}
        >
          {child}
        </PageTransition>
      ))}
    </div>
  );
};

// Compound exports
PageTransition.Fade = FadeTransition;
PageTransition.Slide = SlideTransition;
PageTransition.Scale = ScaleTransition;
PageTransition.Staggered = StaggeredTransition;

export default PageTransition;