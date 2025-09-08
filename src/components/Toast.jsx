import React, { useEffect } from 'react';

export default function Toast({ open, message, icon, type = 'success', duration = 2000, onClose }) {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => onClose?.(), duration);
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);

  if (!open) return null;
  const color = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9999] px-5 py-3 rounded-xl shadow-lg text-white flex items-center gap-2 text-base font-semibold animate-fadeIn ${color}`}
      style={{ minWidth: 180 }}>
      {icon && <span className="text-xl">{icon}</span>}
      <span>{message}</span>
    </div>
  );
}
