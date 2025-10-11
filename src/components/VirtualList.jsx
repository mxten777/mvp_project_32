import React, { useState, useMemo, useCallback } from 'react';

const VirtualList = ({ 
  items, 
  renderItem, 
  itemHeight = 80,
  containerHeight = 400,
  overscan = 5,
  className = '',
  ...props 
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const visibleRange = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const endIndex = Math.min(
      items.length - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    );
    
    return { startIndex, endIndex };
  }, [scrollTop, itemHeight, containerHeight, overscan, items.length]);
  
  const visibleItems = useMemo(() => {
    const { startIndex, endIndex } = visibleRange;
    return items.slice(startIndex, endIndex + 1).map((item, index) => ({
      item,
      index: startIndex + index,
      top: (startIndex + index) * itemHeight
    }));
  }, [items, visibleRange, itemHeight]);
  
  const totalHeight = useMemo(() => items.length * itemHeight, [items.length, itemHeight]);
  
  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []);
  
  const setRef = useCallback((node) => {
    // Container ref for future use if needed
    if (node) {
      // Future enhancements can use this ref
    }
  }, []);
  
  return (
    <div
      ref={setRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      onScroll={handleScroll}
      {...props}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map(({ item, index, top }) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: top,
              left: 0,
              right: 0,
              height: itemHeight
            }}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>
    </div>
  );
};

// 사용 예시를 위한 간단한 Virtual Table 컴포넌트
const VirtualTable = ({ 
  data, 
  columns, 
  rowHeight = 60,
  maxHeight = 500,
  className = ''
}) => {
  const renderRow = useCallback((item, index) => (
    <div 
      className={`flex items-center px-4 border-b border-neutral-200 ${
        index % 2 === 0 ? 'bg-white' : 'bg-neutral-50'
      } hover:bg-primary-50 transition-colors`}
      style={{ height: rowHeight }}
    >
      {columns.map((column, colIndex) => (
        <div 
          key={colIndex} 
          className={`flex-1 text-sm ${column.className || ''}`}
          style={{ minWidth: column.width }}
        >
          {column.render ? column.render(item[column.key], item, index) : item[column.key]}
        </div>
      ))}
    </div>
  ), [columns, rowHeight]);
  
  return (
    <div className={`border border-neutral-200 rounded-xl overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex bg-neutral-100 px-4 py-3 border-b border-neutral-200">
        {columns.map((column, index) => (
          <div 
            key={index} 
            className={`flex-1 text-sm font-semibold text-neutral-700 ${column.headerClassName || ''}`}
            style={{ minWidth: column.width }}
          >
            {column.title}
          </div>
        ))}
      </div>
      
      {/* Virtual List Body */}
      <VirtualList
        items={data}
        renderItem={renderRow}
        itemHeight={rowHeight}
        containerHeight={Math.min(maxHeight, data.length * rowHeight)}
      />
    </div>
  );
};

// Compound exports
VirtualList.Table = VirtualTable;

export default VirtualList;