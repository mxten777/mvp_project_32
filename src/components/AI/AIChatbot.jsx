import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * AI 챗봇 컴포넌트
 * 고객 문의, 대여 안내, 스마트 추천 기능 제공
 */
const AIChatbot = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: '안녕하세요! 🤖 복지용품 대여 AI 어시스턴트입니다. 무엇을 도와드릴까요?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI 응답 시뮬레이션
  const generateAIResponse = (userMessage) => {
    const responses = {
      '안녕': '안녕하세요! 복지용품 대여에 관해 궁금한 점이 있으시면 언제든 말씀해주세요! 😊',
      '대여': '🏥 복지용품 대여 서비스를 이용해주셔서 감사합니다!\n\n📋 대여 가능한 품목:\n• 휠체어 (수동/전동)\n• 병원용 침대\n• 보행기\n• 산소농축기\n• 욕창방지매트리스\n\n📞 상담 문의: 1588-1234',
      '가격': '💰 대여 요금 안내:\n\n🦽 휠체어: 월 30,000원~\n🛏️ 병원용 침대: 월 50,000원~\n🚶 보행기: 월 20,000원~\n🫁 산소농축기: 월 80,000원~\n\n💳 보험 적용 시 본인부담금 10% 할인 가능합니다!',
      '신청': '📝 대여 신청 방법:\n\n1️⃣ 온라인 신청서 작성\n2️⃣ 신분증 및 진단서 제출\n3️⃣ 상담 및 배송일 조율\n4️⃣ 제품 배송 및 설치\n\n⏰ 평균 처리 시간: 1-2일\n📞 긴급 상담: 1588-1234',
      '추천': '🎯 맞춤 제품 추천을 위해 몇 가지 질문드릴게요:\n\n👤 사용자 연령대는?\n🏥 필요한 기간은?\n🏠 사용 장소는?\n💪 신체 상태는?\n\n더 정확한 추천을 위해 상담원과 연결해드릴까요?',
      default: '🤔 죄송합니다. 정확한 답변을 위해 다시 한번 말씀해주시거나,\n📞 고객센터 1588-1234로 연락 주시면 전문 상담원이 도와드리겠습니다!'
    };

    const userMessageLower = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (userMessageLower.includes(key)) {
        return response;
      }
    }
    return responses.default;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // AI 응답 시뮬레이션 (1-2초 후)
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: generateAIResponse(inputValue),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, Math.random() * 1000 + 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { label: '🦽 휠체어 대여', action: '휠체어 대여 문의드립니다' },
    { label: '🛏️ 병원용 침대', action: '병원용 침대 대여 문의드립니다' },
    { label: '💰 가격 문의', action: '가격 안내 부탁드립니다' },
    { label: '📞 상담 신청', action: '전화 상담 신청하고 싶습니다' }
  ];

  const handleQuickAction = (action) => {
    setInputValue(action);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50"
      >
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-t-2xl text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                🤖
              </div>
              <div>
                <h3 className="font-bold">AI 어시스턴트</h3>
                <p className="text-xs opacity-90">복지용품 대여 상담</p>
              </div>
            </div>
            <button
              onClick={onToggle}
              className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 메시지 영역 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-blue-600 text-white rounded-br-md'
                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
                <p className={`text-xs mt-1 ${
                  message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString('ko-KR', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 text-gray-800 p-3 rounded-2xl rounded-bl-md">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 빠른 액션 */}
        <div className="p-3 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {quickActions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction(item.action)}
                className="text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-gray-700"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 입력 영역 */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="메시지를 입력하세요..."
              className="flex-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              📤
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AIChatbot;