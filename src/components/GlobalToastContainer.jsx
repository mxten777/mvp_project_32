import React from 'react';
import { useApp } from '../hooks/useApp';
import PremiumToast from './PremiumToast';

const GlobalToastContainer = () => {
  const { state, removeToast } = useApp();
  
  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-4">
      {state.toasts.map((toast) => (
        <PremiumToast
          key={toast.id}
          open={true}
          message={toast.message}
          title={toast.title}
          type={toast.type || 'success'}
          variant={toast.variant || 'default'}
          position="top-right"
          duration={toast.duration || 4000}
          onClose={() => removeToast(toast.id)}
          closable={toast.closable !== false}
          icon={toast.icon}
          action={toast.action}
        />
      ))}
    </div>
  );
};

export default GlobalToastContainer;