import React from 'react';

/**
 * 공통 Card 컴포넌트
 * @param {object} props
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Card({ className = '', children, ...rest }) {
  return (
    <div
      className={`bg-white dark:bg-zinc-800 rounded-2xl shadow-xl dark:shadow-lg border border-blue-100 dark:border-zinc-700 p-4 sm:p-6 transition-shadow duration-300 hover:shadow-2xl dark:hover:shadow-2xl ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
