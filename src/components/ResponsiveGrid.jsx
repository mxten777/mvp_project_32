import React from 'react';

const ResponsiveGrid = ({ 
  children, 
  cols = { sm: 1, md: 2, lg: 3, xl: 4 },
  gap = { sm: 4, md: 6, lg: 8 },
  className = '',
  ...props 
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-2', 
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
    6: 'grid-cols-6'
  };
  
  const gridGaps = {
    2: 'gap-2',
    4: 'gap-4',
    6: 'gap-6', 
    8: 'gap-8',
    10: 'gap-10',
    12: 'gap-12'
  };
  
  const responsiveClasses = [
    // Mobile first (기본)
    gridCols[cols.sm || 1],
    gridGaps[gap.sm || 4],
    
    // Small screens and up
    cols.md && `sm:${gridCols[cols.md]}`,
    gap.md && `sm:${gridGaps[gap.md]}`,
    
    // Medium screens and up  
    cols.lg && `md:${gridCols[cols.lg]}`,
    gap.lg && `md:${gridGaps[gap.lg]}`,
    
    // Large screens and up
    cols.xl && `lg:${gridCols[cols.xl]}`,
    gap.xl && `lg:${gridGaps[gap.xl]}`,
    
    // Extra large screens and up
    cols['2xl'] && `xl:${gridCols[cols['2xl']]}`,
    gap['2xl'] && `xl:${gridGaps[gap['2xl']]}`
  ].filter(Boolean).join(' ');
  
  return (
    <div 
      className={`grid ${responsiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// 특화된 반응형 그리드 컴포넌트들
const ProductGrid = ({ children, className = '', ...props }) => (
  <ResponsiveGrid
    cols={{ sm: 1, md: 2, lg: 3, xl: 4 }}
    gap={{ sm: 4, md: 6, lg: 8 }}
    className={`w-full ${className}`}
    {...props}
  >
    {children}
  </ResponsiveGrid>
);

const CardGrid = ({ children, className = '', ...props }) => (
  <ResponsiveGrid
    cols={{ sm: 1, md: 2, lg: 2, xl: 3 }}
    gap={{ sm: 4, md: 6, lg: 8 }}
    className={`w-full ${className}`}
    {...props}
  >
    {children}
  </ResponsiveGrid>
);

const StatsGrid = ({ children, className = '', ...props }) => (
  <ResponsiveGrid
    cols={{ sm: 2, md: 4, lg: 4, xl: 6 }}
    gap={{ sm: 4, md: 6, lg: 6 }}
    className={`w-full ${className}`}
    {...props}
  >
    {children}
  </ResponsiveGrid>
);

// Compound exports
ResponsiveGrid.Product = ProductGrid;
ResponsiveGrid.Card = CardGrid;
ResponsiveGrid.Stats = StatsGrid;

export default ResponsiveGrid;