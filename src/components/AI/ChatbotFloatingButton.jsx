import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AIChatbot from './AIChatbot';

/**
 * AI 챗봇 플로팅 버튼
 * 화면 우하단에 고정되어 언제든 챗봇을 호출할 수 있음
 */
const ChatbotFloatingButton = () => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  return (
    <>
      {/* 플로팅 버튼 */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <button
          onClick={toggleChatbot}
          className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300 ${
            isChatbotOpen
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
          }`}
        >
          <motion.div
            animate={{ rotate: isChatbotOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isChatbotOpen ? '✕' : '🤖'}
          </motion.div>
        </button>
        
        {/* 도구 설명 */}
        {!isChatbotOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-20 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap pointer-events-none"
          >
            AI 상담원에게 문의하기
            <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-800 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
          </motion.div>
        )}
      </motion.div>

      {/* 챗봇 컴포넌트 */}
      <AIChatbot isOpen={isChatbotOpen} onToggle={toggleChatbot} />
    </>
  );
};

export default ChatbotFloatingButton;