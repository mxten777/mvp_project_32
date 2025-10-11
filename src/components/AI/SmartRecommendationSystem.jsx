import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * AI 기반 스마트 추천 시스템
 * 사용자 프로필과 행동 패턴을 분석하여 맞춤형 복지용품 추천
 */
const SmartRecommendationSystem = () => {
  const [userProfile, setUserProfile] = useState({
    age: '',
    condition: '',
    mobility: '',
    livingArrangement: '',
    budget: ''
  });
  const [recommendations, setRecommendations] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // 추천 알고리즘 시뮬레이션
  const generateRecommendations = (profile) => {
    const allProducts = [
      {
        id: 1,
        name: '경량 수동 휠체어',
        category: '이동보조',
        price: '월 30,000원',
        rating: 4.8,
        image: '🦽',
        features: ['경량 알루미늄', '접이식', '실내외 겸용'],
        matchScore: 95,
        reason: '가벼워서 이동이 편리하고 실내외 모두 사용 가능합니다'
      },
      {
        id: 2,
        name: '전동 리클라이닝 침대',
        category: '침실용품',
        price: '월 80,000원',
        rating: 4.9,
        image: '🛏️',
        features: ['전동 각도조절', '난방기능', '안전레일'],
        matchScore: 88,
        reason: '편안한 휴식과 안전한 기상을 도와줍니다'
      },
      {
        id: 3,
        name: '4점 지팡이',
        category: '보행보조',
        price: '월 15,000원',
        rating: 4.6,
        image: '🚶',
        features: ['높이조절', '논슬립', '경량소재'],
        matchScore: 82,
        reason: '안정적인 보행을 위한 기본적인 보조기구입니다'
      },
      {
        id: 4,
        name: '휴대용 산소농축기',
        category: '의료기기',
        price: '월 120,000원',
        rating: 4.7,
        image: '🫁',
        features: ['배터리 내장', '소음 저감', '이동 가능'],
        matchScore: 75,
        reason: '호흡 보조가 필요할 때 이동하며 사용할 수 있습니다'
      },
      {
        id: 5,
        name: '욕실 안전바',
        category: '안전용품',
        price: '월 10,000원',
        rating: 4.4,
        image: '🚿',
        features: ['흡착식', '미끄럼방지', '항균코팅'],
        matchScore: 78,
        reason: '욕실에서의 안전사고를 예방해줍니다'
      }
    ];

    // 간단한 매칭 로직
    let scored = allProducts.map(product => {
      let score = product.matchScore;
      
      // 연령대별 가중치
      if (profile.age === '65+' && product.category === '안전용품') score += 10;
      if (profile.age === '40-64' && product.category === '이동보조') score += 5;
      
      // 상태별 가중치
      if (profile.condition === 'mobility' && product.category === '이동보조') score += 15;
      if (profile.condition === 'respiratory' && product.category === '의료기기') score += 20;
      if (profile.condition === 'recovery' && product.category === '침실용품') score += 10;
      
      // 예산별 필터링
      const price = parseInt(product.price.replace(/[^0-9]/g, ''));
      if (profile.budget === 'low' && price > 50000) score -= 20;
      if (profile.budget === 'high' && price < 30000) score -= 5;
      
      return { ...product, finalScore: score };
    });

    // 점수순 정렬 후 상위 3개 반환
    return scored.sort((a, b) => b.finalScore - a.finalScore).slice(0, 3);
  };

  const handleAnalyze = () => {
    if (!userProfile.age || !userProfile.condition) {
      alert('연령대와 주요 상태를 선택해주세요.');
      return;
    }

    setIsAnalyzing(true);
    setShowResults(false);

    // AI 분석 시뮬레이션
    setTimeout(() => {
      const results = generateRecommendations(userProfile);
      setRecommendations(results);
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  const resetAnalysis = () => {
    setUserProfile({
      age: '',
      condition: '',
      mobility: '',
      livingArrangement: '',
      budget: ''
    });
    setRecommendations([]);
    setShowResults(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">🎯 AI 맞춤 추천 시스템</h2>
          <p className="opacity-90">개인 맞춤형 복지용품을 AI가 추천해드립니다</p>
        </div>

        {!showResults ? (
          <div className="p-6">
            {/* 사용자 프로필 입력 */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  👤 연령대
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['20-39', '40-64', '65-79', '80+'].map(age => (
                    <button
                      key={age}
                      onClick={() => setUserProfile(prev => ({ ...prev, age }))}
                      className={`p-3 rounded-lg border transition-all ${
                        userProfile.age === age
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {age}세
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🏥 주요 상태
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { key: 'mobility', label: '이동 불편', icon: '🦽' },
                    { key: 'respiratory', label: '호흡 보조', icon: '🫁' },
                    { key: 'recovery', label: '회복/재활', icon: '🏥' }
                  ].map(condition => (
                    <button
                      key={condition.key}
                      onClick={() => setUserProfile(prev => ({ ...prev, condition: condition.key }))}
                      className={`p-4 rounded-lg border transition-all text-left ${
                        userProfile.condition === condition.key
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl mb-1">{condition.icon}</div>
                      <div className="font-medium">{condition.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🚶 이동 능력
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { key: 'independent', label: '독립적 이동' },
                    { key: 'assisted', label: '보조 필요' },
                    { key: 'wheelchair', label: '휠체어 사용' }
                  ].map(mobility => (
                    <button
                      key={mobility.key}
                      onClick={() => setUserProfile(prev => ({ ...prev, mobility: mobility.key }))}
                      className={`p-3 rounded-lg border transition-all ${
                        userProfile.mobility === mobility.key
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {mobility.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  💰 예산 범위
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { key: 'low', label: '월 5만원 이하', icon: '💳' },
                    { key: 'medium', label: '월 5-10만원', icon: '💵' },
                    { key: 'high', label: '월 10만원 이상', icon: '💎' }
                  ].map(budget => (
                    <button
                      key={budget.key}
                      onClick={() => setUserProfile(prev => ({ ...prev, budget: budget.key }))}
                      className={`p-4 rounded-lg border transition-all text-left ${
                        userProfile.budget === budget.key
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-xl mb-1">{budget.icon}</div>
                      <div className="font-medium">{budget.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isAnalyzing ? '🔄 AI 분석 중...' : '🎯 맞춤 추천 받기'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6">
            {/* 추천 결과 */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">🎯 AI 추천 결과</h3>
                <button
                  onClick={resetAnalysis}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  🔄 다시 분석하기
                </button>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-xl mb-6">
                <p className="text-blue-800 font-medium">
                  📊 분석 완료! 회원님의 프로필에 맞는 상위 3개 제품을 추천드립니다.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {recommendations.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{product.image}</div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-bold text-gray-800">{product.name}</h4>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          매칭도 {product.finalScore}%
                        </span>
                        {index === 0 && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                            🏆 최고 추천
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-purple-600 font-bold">{product.price}</span>
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="text-sm text-gray-600">{product.rating}</span>
                        </div>
                        <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                          {product.category}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{product.reason}</p>
                      
                      <div className="flex items-center gap-2 mb-4">
                        {product.features.map((feature, idx) => (
                          <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex gap-3">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          대여 신청
                        </button>
                        <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                          상세 정보
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
              <h4 className="font-bold text-gray-800 mb-2">💡 추가 혜택 안내</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 첫 대여 시 20% 할인 혜택</li>
                <li>• 보험 적용 시 본인부담금 최대 90% 할인</li>
                <li>• 무료 배송 및 설치 서비스</li>
                <li>• 24시간 고객 지원 서비스</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartRecommendationSystem;