import React from 'react';

/**
 * 공통 Modal 컴포넌트
 * @param {object} props
 * @param {boolean} props.open - 모달 오픈 여부
 * @param {function} props.onClose - 닫기 핸들러
 * @param {React.ReactNode} props.children
 * @param {string} [props.className]
 */
import { useRef, useEffect } from 'react';
export default function Modal({ open, onClose, children, className = '' }) {
  const modalRef = useRef(null);
  useEffect(() => {
    if (open && modalRef.current) {
      // 포커스 트랩: 모달 열릴 때 첫 포커스
      const focusable = modalRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length) focusable[0].focus();
      // ESC로 닫기
      const handleKey = e => {
        if (e.key === 'Escape') onClose();
        // Tab 포커스 트랩
        if (e.key === 'Tab' && focusable.length) {
          const first = focusable[0], last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      };
      document.addEventListener('keydown', handleKey);
      return () => document.removeEventListener('keydown', handleKey);
    }
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 px-2 transition-opacity duration-300 animate-fadeIn" role="dialog" aria-modal="true">
      <div ref={modalRef} className={`bg-white rounded-2xl shadow-2xl w-full max-w-sm relative border border-blue-100 transition-transform duration-300 scale-95 animate-fadeIn ${className}`}>
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl bg-transparent shadow-none p-0"
          aria-label="닫기"
          onClick={onClose}
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
}
