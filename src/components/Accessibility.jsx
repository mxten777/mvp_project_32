import React from 'react';

/**
 * Screen Reader Only component for accessibility
 * Content is hidden visually but available to screen readers
 */
export const ScreenReaderOnly = ({ children, asChild = false, ...props }) => {
  const className = "sr-only";
  
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: `${children.props.className || ''} ${className}`.trim(),
      ...props
    });
  }
  
  return (
    <span className={className} {...props}>
      {children}
    </span>
  );
};

/**
 * Focus management component for accessibility
 * Ensures proper focus behavior for interactive elements
 */
export const FocusTrap = ({ children, enabled = true, ...props }) => {
  const trapRef = React.useRef(null);
  
  React.useEffect(() => {
    if (!enabled || !trapRef.current) return;
    
    const currentElement = trapRef.current;
    const focusableElements = currentElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    const handleTabKey = (e) => {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement?.focus();
          e.preventDefault();
        }
      }
    };
    
    currentElement.addEventListener('keydown', handleTabKey);
    firstElement?.focus();
    
    return () => {
      currentElement.removeEventListener('keydown', handleTabKey);
    };
  }, [enabled]);
  
  return (
    <div ref={trapRef} {...props}>
      {children}
    </div>
  );
};

/**
 * Live Region component for dynamic content announcements
 * Announces content changes to screen readers
 */
export const LiveRegion = ({ 
  children, 
  politeness = 'polite', // 'polite' | 'assertive' | 'off'
  atomic = false,
  relevant = 'additions text',
  ...props 
}) => {
  return (
    <div
      aria-live={politeness}
      aria-atomic={atomic}
      aria-relevant={relevant}
      className="sr-only"
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Skip Link component for keyboard navigation
 */
export const SkipLink = ({ href = "#main-content", children = "메인 콘텐츠로 건너뛰기", ...props }) => {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-primary-300"
      {...props}
    >
      {children}
    </a>
  );
};

/**
 * Accessible Button component with proper ARIA attributes
 */
export const AccessibleButton = React.forwardRef(({ 
  children, 
  disabled = false,
  pressed = undefined,
  expanded = undefined,
  controls = undefined,
  describedBy = undefined,
  label = undefined,
  ...props 
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled}
      aria-pressed={pressed}
      aria-expanded={expanded}
      aria-controls={controls}
      aria-describedby={describedBy}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  );
});

AccessibleButton.displayName = 'AccessibleButton';

/**
 * Accessible Form Field with proper labeling and error handling
 */
export const AccessibleFormField = ({ 
  label, 
  children, 
  error, 
  hint, 
  required = false,
  id,
  ...props 
}) => {
  const generatedId = React.useId();
  const fieldId = id || generatedId;
  const errorId = error ? `${fieldId}-error` : undefined;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  
  return (
    <div className="space-y-2" {...props}>
      <label 
        htmlFor={fieldId}
        className="block text-sm font-medium text-neutral-700"
      >
        {label}
        {required && (
          <span className="text-red-500 ml-1" aria-label="필수 입력">*</span>
        )}
      </label>
      
      {hint && (
        <p id={hintId} className="text-sm text-neutral-500">
          {hint}
        </p>
      )}
      
      {React.cloneElement(children, {
        id: fieldId,
        'aria-describedby': describedBy,
        'aria-invalid': error ? 'true' : 'false',
        'aria-required': required
      })}
      
      {error && (
        <p id={errorId} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

/**
 * Accessible Landmark component for page structure
 */
export const Landmark = ({ 
  as = 'div', 
  role, 
  label, 
  labelledBy, 
  children, 
  ...props 
}) => {
  const Component = as;
  
  return (
    <Component
      role={role}
      aria-label={label}
      aria-labelledby={labelledBy}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Progress indicator with accessibility features
 */
export const AccessibleProgress = ({ 
  value, 
  max = 100, 
  label, 
  showValue = true,
  ...props 
}) => {
  const percentage = Math.round((value / max) * 100);
  
  return (
    <div className="space-y-2" {...props}>
      {label && (
        <div className="flex justify-between text-sm">
          <span>{label}</span>
          {showValue && <span>{percentage}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin="0"
        aria-valuemax={max}
        aria-label={label}
        className="w-full bg-neutral-200 rounded-full h-2"
      >
        <div
          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default {
  ScreenReaderOnly,
  FocusTrap,
  LiveRegion,
  SkipLink,
  AccessibleButton,
  AccessibleFormField,
  Landmark,
  AccessibleProgress
};