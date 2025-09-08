import React from 'react';

/**
 * 공통 버튼 컴포넌트
 * @param {object} props
 * @param {string} props.children - 버튼 텍스트/노드
 * @param {string} [props.variant] - primary/accent/outline 등
 * @param {string} [props.className] - 추가 클래스
 * @param {boolean} [props.disabled]
 * @param {function} [props.onClick]
 */
export default function Button({
  children,
  variant = 'primary',
  className = '',
  disabled = false,
  type,
  'aria-label': ariaLabel,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center px-4 py-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:outline-none active:scale-95';
  const variants = {
    primary:
      'bg-primary text-white hover:bg-primary-light active:bg-primary-dark',
    accent:
      'bg-accent text-white hover:bg-accent/80 active:bg-accent/90',
    outline:
      'border border-primary text-primary bg-white hover:bg-primary/10',
    ghost:
      'bg-transparent text-primary hover:bg-primary/10',
  };
  // 버튼 타입 자동 지정 (submit, button, reset)
  const btnType = type || 'button';
  // aria-label 자동 지정 (텍스트가 없을 때)
  const computedAriaLabel = ariaLabel || (typeof children === 'string' ? undefined : '버튼');
  return (
    <button
      type={btnType}
      role="button"
      aria-label={computedAriaLabel}
      className={`${base} ${variants[variant] || ''} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
