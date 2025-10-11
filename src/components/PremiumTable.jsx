import React from 'react';

const PremiumTable = ({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) => {
  const variants = {
    default: 'bg-white border border-neutral-200 shadow-sm',
    glass: 'backdrop-blur-md bg-white/10 border border-white/20',
    minimal: 'bg-transparent border-none'
  };
  
  return (
    <div className={`overflow-hidden rounded-xl ${variants[variant]} ${className}`} {...props}>
      <div className="overflow-x-auto">
        <table className="w-full">
          {children}
        </table>
      </div>
    </div>
  );
};

const PremiumTableHeader = ({ children, className = '', ...props }) => {
  return (
    <thead className={`bg-neutral-50 ${className}`} {...props}>
      {children}
    </thead>
  );
};

const PremiumTableBody = ({ children, className = '', ...props }) => {
  return (
    <tbody className={`divide-y divide-neutral-200 ${className}`} {...props}>
      {children}
    </tbody>
  );
};

const PremiumTableRow = ({ children, className = '', hover = true, ...props }) => {
  const hoverClass = hover ? 'hover:bg-neutral-50 transition-colors duration-150' : '';
  
  return (
    <tr className={`${hoverClass} ${className}`} {...props}>
      {children}
    </tr>
  );
};

const PremiumTableHeaderCell = ({ children, className = '', ...props }) => {
  return (
    <th 
      className={`px-6 py-4 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider ${className}`} 
      {...props}
    >
      {children}
    </th>
  );
};

const PremiumTableCell = ({ children, className = '', ...props }) => {
  return (
    <td className={`px-6 py-4 text-sm text-neutral-900 ${className}`} {...props}>
      {children}
    </td>
  );
};

// Compound component pattern
PremiumTable.Header = PremiumTableHeader;
PremiumTable.Body = PremiumTableBody;
PremiumTable.Row = PremiumTableRow;
PremiumTable.HeaderCell = PremiumTableHeaderCell;
PremiumTable.Cell = PremiumTableCell;

export default PremiumTable;