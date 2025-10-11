import React from 'react';
import { useApp } from '../hooks/useApp';
import InteractiveElement from './InteractiveElement';

const GlobalLoading = () => {
  const { state } = useApp();
  
  if (!state.isLoading) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998] flex items-center justify-center">
      <div className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center space-y-6 max-w-sm mx-4">
        <InteractiveElement.Spinner size="xl" />
        <div className="text-center">
          <h3 className="text-lg font-semibold text-neutral-800 mb-2">
            로딩 중...
          </h3>
          <p className="text-neutral-600 text-sm">
            잠시만 기다려주세요
          </p>
        </div>
      </div>
    </div>
  );
};

export default GlobalLoading;