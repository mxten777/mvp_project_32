import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSMSNotification } from '../../hooks/useSMSNotification';
import { useEmailAutomation } from '../../hooks/useEmailAutomation';
import { useQRCodeSystem } from '../../hooks/useQRCodeSystem';

/**
 * 외부 시스템 연동 관리 컴포넌트
 * SMS, 이메일, QR코드 시스템을 통합 관리
 * 가독성을 위해 기능별로 탭 구조화
 */
const ExternalSystemsManager = () => {
  const [activeTab, setActiveTab] = useState('sms');
  
  // Hooks 사용
  const smsSystem = useSMSNotification();
  const emailSystem = useEmailAutomation();
  const qrSystem = useQRCodeSystem();

  // 탭 메뉴 설정
  const tabs = [
    { id: 'sms', name: 'SMS 알림', icon: '📱', count: smsSystem.smsHistory.length },
    { id: 'email', name: '이메일 자동화', icon: '📧', count: emailSystem.emailHistory.length },
    { id: 'qr', name: 'QR코드 관리', icon: '📊', count: qrSystem.qrCodes.length },
    { id: 'integration', name: '통합 설정', icon: '⚙️' }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      {/* 헤더 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          🔗 외부 시스템 연동
        </h1>
        <p className="text-gray-600">
          SMS, 이메일, QR코드 시스템을 통합 관리하고 자동화를 설정하세요
        </p>
      </div>

      {/* 탭 네비게이션 */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200
              ${activeTab === tab.id
                ? 'bg-white shadow-md text-blue-600'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }
            `}
          >
            <span className="text-lg">{tab.icon}</span>
            <span>{tab.name}</span>
            {tab.count !== undefined && (
              <span className={`
                px-2 py-1 rounded-full text-xs font-bold
                ${activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-200 text-gray-600'}
              `}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 탭 콘텐츠 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'sms' && <SMSPanel {...smsSystem} />}
          {activeTab === 'email' && <EmailPanel {...emailSystem} />}
          {activeTab === 'qr' && <QRCodePanel {...qrSystem} />}
          {activeTab === 'integration' && <IntegrationPanel />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/**
 * SMS 관리 패널
 */
const SMSPanel = ({ 
  smsHistory, 
  isLoading, 
  templates, 
  sendSMS, 
  sendSMSFromTemplate, 
  getSMSStatistics 
}) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [templateVariables, setTemplateVariables] = useState({});

  const statistics = getSMSStatistics();

  const handleSendSMS = async () => {
    if (selectedTemplate) {
      await sendSMSFromTemplate(phoneNumber, selectedTemplate, templateVariables);
    } else {
      await sendSMS(phoneNumber, message);
    }
    
    // 폼 초기화
    setPhoneNumber('');
    setMessage('');
    setSelectedTemplate('');
    setTemplateVariables({});
  };

  return (
    <div className="space-y-6">
      {/* SMS 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-green-50 p-4 rounded-xl border border-green-200">
          <div className="text-2xl font-bold text-green-600">{statistics.totalSent}</div>
          <div className="text-sm text-green-600">발송 성공</div>
        </div>
        <div className="bg-red-50 p-4 rounded-xl border border-red-200">
          <div className="text-2xl font-bold text-red-600">{statistics.totalFailed}</div>
          <div className="text-sm text-red-600">발송 실패</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">{statistics.successRate}%</div>
          <div className="text-sm text-blue-600">성공률</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
          <div className="text-2xl font-bold text-purple-600">{statistics.totalCost}원</div>
          <div className="text-sm text-purple-600">총 비용</div>
        </div>
      </div>

      {/* SMS 발송 폼 */}
      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">SMS 발송</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                전화번호
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="010-1234-5678"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                템플릿 선택 (선택사항)
              </label>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">직접 입력</option>
                {templates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              메시지 ({message.length}/2000자)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="메시지를 입력하세요..."
              rows={6}
              maxLength={2000}
              disabled={selectedTemplate}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
            />
          </div>
        </div>

        <button
          onClick={handleSendSMS}
          disabled={isLoading || !phoneNumber || (!message && !selectedTemplate)}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? '발송 중...' : 'SMS 발송'}
        </button>
      </div>

      {/* SMS 발송 이력 */}
      <div>
        <h3 className="text-lg font-semibold mb-4">발송 이력</h3>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {smsHistory.map((sms) => (
            <div
              key={sms.id}
              className={`p-4 rounded-lg border ${
                sms.status === 'sent' 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">{sms.phoneNumber}</div>
                  <div className="text-sm text-gray-600 mt-1">{sms.message}</div>
                  {sms.error && (
                    <div className="text-sm text-red-600 mt-1">오류: {sms.error}</div>
                  )}
                </div>
                <div className="text-right text-sm text-gray-500">
                  <div>{new Date(sms.sentAt).toLocaleString('ko-KR')}</div>
                  {sms.cost > 0 && <div>{sms.cost}원</div>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 이메일 관리 패널
 */
const EmailPanel = ({ 
  emailHistory, 
  isLoading, 
  templates, 
  automationRules,
  sendEmailFromTemplate, 
  getEmailStatistics,
  toggleAutomationRule 
}) => {
  const [testEmail, setTestEmail] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const statistics = getEmailStatistics();

  const handleSendTestEmail = async () => {
    if (selectedTemplate && testEmail) {
      await sendEmailFromTemplate(testEmail, selectedTemplate, {
        userName: '테스트 사용자',
        itemName: '테스트 물품',
        applicationDate: new Date().toLocaleDateString('ko-KR')
      });
      setTestEmail('');
      setSelectedTemplate('');
    }
  };

  return (
    <div className="space-y-6">
      {/* 이메일 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-green-50 p-4 rounded-xl border border-green-200">
          <div className="text-2xl font-bold text-green-600">{statistics.totalSent}</div>
          <div className="text-sm text-green-600">발송 성공</div>
        </div>
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">{statistics.deliveryRate}%</div>
          <div className="text-sm text-blue-600">전달률</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
          <div className="text-2xl font-bold text-purple-600">{statistics.openRate}%</div>
          <div className="text-sm text-purple-600">오픈율</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
          <div className="text-2xl font-bold text-orange-600">{statistics.clickRate}%</div>
          <div className="text-sm text-orange-600">클릭률</div>
        </div>
      </div>

      {/* 테스트 이메일 발송 */}
      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">테스트 이메일 발송</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="email"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
            placeholder="test@example.com"
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          
          <select
            value={selectedTemplate}
            onChange={(e) => setSelectedTemplate(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">템플릿 선택</option>
            {templates.map((template) => (
              <option key={template.id} value={template.id}>
                {template.name}
              </option>
            ))}
          </select>
          
          <button
            onClick={handleSendTestEmail}
            disabled={isLoading || !testEmail || !selectedTemplate}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? '발송 중...' : '테스트 발송'}
          </button>
        </div>
      </div>

      {/* 자동화 규칙 */}
      <div>
        <h3 className="text-lg font-semibold mb-4">자동화 규칙</h3>
        <div className="space-y-3">
          {automationRules.map((rule) => (
            <div key={rule.id} className="flex items-center justify-between p-4 bg-white border rounded-lg">
              <div>
                <div className="font-medium">{rule.name}</div>
                <div className="text-sm text-gray-600">트리거: {rule.trigger}</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={rule.enabled}
                  onChange={(e) => toggleAutomationRule(rule.id, e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * QR코드 관리 패널
 */
const QRCodePanel = ({ 
  qrCodes, 
  isGenerating, 
  generateRentalQRCode, 
  generateItemQRCode, 
  getQRStatistics 
}) => {
  const [qrType, setQrType] = useState('rental');
  const [qrData, setQrData] = useState({});

  const statistics = getQRStatistics();

  const handleGenerateQR = async () => {
    if (qrType === 'rental') {
      await generateRentalQRCode('test-rental-123', {
        id: 'user-123',
        name: qrData.userName || '테스트 사용자'
      });
    } else if (qrType === 'item') {
      await generateItemQRCode({
        id: 'item-123',
        name: qrData.itemName || '테스트 물품',
        category: 'wheelchair'
      });
    }
    
    setQrData({});
  };

  return (
    <div className="space-y-6">
      {/* QR코드 통계 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">{statistics.totalGenerated}</div>
          <div className="text-sm text-blue-600">생성된 QR코드</div>
        </div>
        <div className="bg-green-50 p-4 rounded-xl border border-green-200">
          <div className="text-2xl font-bold text-green-600">{statistics.activeQRCodes}</div>
          <div className="text-sm text-green-600">활성 QR코드</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
          <div className="text-2xl font-bold text-purple-600">{statistics.totalScans}</div>
          <div className="text-sm text-purple-600">총 스캔 횟수</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
          <div className="text-2xl font-bold text-orange-600">
            {Object.keys(statistics.scansByType).length}
          </div>
          <div className="text-sm text-orange-600">스캔 유형</div>
        </div>
      </div>

      {/* QR코드 생성 */}
      <div className="bg-gray-50 p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">QR코드 생성</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                QR코드 유형
              </label>
              <select
                value={qrType}
                onChange={(e) => setQrType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="rental">대여 확인용</option>
                <option value="item">물품 정보용</option>
                <option value="access">출입 확인용</option>
              </select>
            </div>
            
            {qrType === 'rental' && (
              <input
                type="text"
                value={qrData.userName || ''}
                onChange={(e) => setQrData(prev => ({...prev, userName: e.target.value}))}
                placeholder="사용자 이름"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
            
            {qrType === 'item' && (
              <input
                type="text"
                value={qrData.itemName || ''}
                onChange={(e) => setQrData(prev => ({...prev, itemName: e.target.value}))}
                placeholder="물품 이름"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}
            
            <button
              onClick={handleGenerateQR}
              disabled={isGenerating}
              className="w-full px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isGenerating ? '생성 중...' : 'QR코드 생성'}
            </button>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">미리보기</h4>
            <div className="w-48 h-48 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
              <span className="text-gray-400">QR코드 미리보기</span>
            </div>
          </div>
        </div>
      </div>

      {/* 생성된 QR코드 목록 */}
      <div>
        <h3 className="text-lg font-semibold mb-4">생성된 QR코드</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {qrCodes.map((qr) => (
            <div key={qr.id} className="bg-white p-4 rounded-lg border">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-medium">{qr.metadata.description}</div>
                  <div className="text-sm text-gray-600">{qr.type}</div>
                </div>
                <span className={`
                  px-2 py-1 rounded-full text-xs font-medium
                  ${qr.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}
                `}>
                  {qr.isActive ? '활성' : '비활성'}
                </span>
              </div>
              
              <div className="w-full h-32 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                <img 
                  src={qr.imageUrl} 
                  alt="QR Code" 
                  className="w-24 h-24 object-contain"
                />
              </div>
              
              <div className="text-sm text-gray-600">
                <div>생성일: {new Date(qr.createdAt).toLocaleDateString('ko-KR')}</div>
                <div>스캔 횟수: {qr.scannedCount}회</div>
                {qr.expiresAt && (
                  <div>만료일: {new Date(qr.expiresAt).toLocaleDateString('ko-KR')}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * 통합 설정 패널
 */
const IntegrationPanel = () => {
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-4">🔧 시스템 통합 설정</h3>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-medium mb-2">SMS API 설정</h4>
            <p className="text-sm text-gray-600 mb-3">SMS 발송을 위한 외부 API 연동 설정</p>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              API 키 설정
            </button>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-medium mb-2">이메일 SMTP 설정</h4>
            <p className="text-sm text-gray-600 mb-3">이메일 발송을 위한 SMTP 서버 설정</p>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              SMTP 설정
            </button>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-medium mb-2">카카오톡 알림톡</h4>
            <p className="text-sm text-gray-600 mb-3">카카오톡 알림톡 발송을 위한 API 연동</p>
            <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
              카카오 API 연동
            </button>
          </div>
          
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-medium mb-2">전자서명 연동</h4>
            <p className="text-sm text-gray-600 mb-3">전자서명 서비스 연동 설정</p>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
              전자서명 설정
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-green-50 p-6 rounded-xl border border-green-200">
        <h3 className="text-lg font-semibold text-green-800 mb-4">✅ 연동 상태</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span>SMS 서비스</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
              연결됨 (시뮬레이션)
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span>이메일 서비스</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
              연결됨 (시뮬레이션)
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span>QR코드 생성</span>
            <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
              활성화됨
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span>카카오톡 알림톡</span>
            <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
              미연동
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExternalSystemsManager;