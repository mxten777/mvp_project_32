import React from 'react';
import SmartRecommendationSystem from '../components/AI/SmartRecommendationSystem';
import { Link } from 'react-router-dom';

/**
 * AI 추천 시스템 페이지
 */
const AIRecommendationPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                to="/" 
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                ← 홈으로
              </Link>
              <h1 className="text-2xl font-bold text-gray-800">
                🤖 AI 맞춤 추천
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                📊 대시보드
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 */}
      <div className="py-8">
        <SmartRecommendationSystem />
      </div>

      {/* 추가 정보 섹션 */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-bold text-lg mb-2">정확한 매칭</h3>
            <p className="text-gray-600 text-sm">
              개인의 상태와 필요에 맞는 최적의 제품을 AI가 분석하여 추천합니다.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="font-bold text-lg mb-2">비용 최적화</h3>
            <p className="text-gray-600 text-sm">
              예산에 맞는 제품을 우선 추천하며, 보험 혜택까지 고려합니다.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-bold text-lg mb-2">빠른 처리</h3>
            <p className="text-gray-600 text-sm">
              몇 분만에 개인 맞춤 추천을 받고 바로 대여 신청이 가능합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationPage;