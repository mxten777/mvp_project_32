import React from 'react';

/**
 * 공통 Input 컴포넌트
 * @param {object} props
 * @param {string} [props.label] - 라벨 텍스트
 * @param {string} [props.className] - 추가 클래스
 * @param {string} [props.inputClassName] - input에만 적용할 클래스
 * @param {string} [props.type] - input type
 * @param {string} [props.name] - input name
 * @param {string} [props.value] - input value
 * @param {function} [props.onChange] - onChange 핸들러
 * @param {boolean} [props.required]
 * @param {string} [props.placeholder]
 */
export default function Input({
  label,
  className = '',
  inputClassName = '',
  type = 'text',
  id,
  'aria-label': ariaLabel,
  ...rest
}) {
  // id 자동 생성 (label 연결)
  const inputId = id || (label ? `input_${label.replace(/\s/g, '')}` : undefined);
  // aria-label 자동 지정
  const computedAriaLabel = ariaLabel || label;
  return (
    <label className={`flex flex-col gap-1 text-sm font-semibold ${className}`} htmlFor={inputId}>
      {label && <span>{label}</span>}
      <input
        id={inputId}
        type={type}
        role="textbox"
        aria-label={computedAriaLabel}
        className={`border-2 border-blue-100 rounded-lg px-2 py-1 mt-1 focus:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none transition text-sm sm:text-base ${inputClassName}`}
        {...rest}
      />
    </label>
  );
}
