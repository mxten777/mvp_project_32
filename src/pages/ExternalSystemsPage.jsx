import React from 'react';
import { motion } from 'framer-motion';
import ExternalSystemsManager from '../components/ExternalSystems/ExternalSystemsManager';

/**
 * 외부 시스템 연동 페이지
 * SMS, 이메일, QR코드 등 외부 시스템 통합 관리
 * 가독성을 위해 컴포넌트를 명확히 분리
 */
const ExternalSystemsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50"
    >
      {/* 페이지 헤더 */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">🔗</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                외부 시스템 연동
              </h1>
              <p className="text-gray-600 mt-1">
                SMS, 이메일, QR코드 시스템을 통합 관리하고 자동화하세요
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <ExternalSystemsManager />
        </motion.div>
      </div>

      {/* 도움말 섹션 */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            💡 시스템 연동 가이드
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">📱</span>
                <h3 className="font-medium">SMS 알림</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 대여 신청/승인 알림</li>
                <li>• 반납 알림 및 연체 안내</li>
                <li>• 일괄 발송 및 템플릿 관리</li>
                <li>• 발송 비용 및 통계 추적</li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">📧</span>
                <h3 className="font-medium">이메일 자동화</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• HTML 이메일 템플릿</li>
                <li>• 자동화 규칙 설정</li>
                <li>• 전달률 및 오픈율 추적</li>
                <li>• 이벤트 기반 발송</li>
              </ul>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-lg">📊</span>
                <h3 className="font-medium">QR코드 관리</h3>
              </div>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 대여 확인용 QR코드</li>
                <li>• 물품 정보 QR코드</li>
                <li>• 출입 관리 QR코드</li>
                <li>• 스캔 통계 및 위치 추적</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-3">
              <span className="text-blue-600 text-lg flex-shrink-0">ℹ️</span>
              <div className="text-sm text-blue-800">
                <strong>개발 모드:</strong> 현재 시뮬레이션 모드로 동작합니다. 
                실제 SMS 발송이나 이메일 전송은 이루어지지 않으며, 
                모든 기능은 테스트 데이터로 시연됩니다.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ExternalSystemsPage;