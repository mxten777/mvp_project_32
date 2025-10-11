import React from 'react';

const TestDashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white text-center mb-8">
          🚀 테스트 대시보드
        </h1>
        
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 border border-white border-opacity-20">
          <h2 className="text-2xl font-bold text-white mb-4">
            비주얼 대시보드 테스트
          </h2>
          <p className="text-white text-lg">
            이 페이지가 보인다면 라우팅은 정상 작동합니다.
          </p>
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-500 bg-opacity-20 p-6 rounded-xl">
              <h3 className="text-white font-bold text-xl">📊 통계</h3>
              <p className="text-blue-200 mt-2">대시보드 데이터</p>
            </div>
            
            <div className="bg-green-500 bg-opacity-20 p-6 rounded-xl">
              <h3 className="text-white font-bold text-xl">📈 차트</h3>
              <p className="text-green-200 mt-2">실시간 차트</p>
            </div>
            
            <div className="bg-purple-500 bg-opacity-20 p-6 rounded-xl">
              <h3 className="text-white font-bold text-xl">⚡ 액션</h3>
              <p className="text-purple-200 mt-2">빠른 작업</p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <div className="bg-black bg-opacity-60 p-6 rounded-xl">
              <h4 className="text-white text-xl font-bold mb-4">
                💡 푸터 테스트
              </h4>
              <p className="text-white text-lg font-semibold">
                이 텍스트가 명확하게 보이나요?
              </p>
              <div className="mt-4 flex justify-center gap-4 flex-wrap">
                <span className="text-white bg-blue-600 px-4 py-2 rounded-full">
                  🚀 실시간 업데이트
                </span>
                <span className="text-white bg-green-600 px-4 py-2 rounded-full">
                  📊 인터랙티브 차트
                </span>
                <span className="text-white bg-purple-600 px-4 py-2 rounded-full">
                  🎨 3D 비주얼 효과
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDashboard;