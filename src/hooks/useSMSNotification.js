import { useState, useEffect, useCallback } from 'react';

/**
 * SMS 알림 관리 훅
 * SMS 발송, 템플릿 관리, 발송 이력 추적
 * 가독성을 위해 기능별로 구조화
 */
export const useSMSNotification = () => {
  const [smsHistory, setSmsHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [templates, setTemplates] = useState([]);

  // SMS 템플릿 초기화
  useEffect(() => {
    const defaultTemplates = [
      {
        id: 'rental_approved',
        name: '대여 승인 알림',
        content: '[복지용품 대여] {userName}님의 {itemName} 대여 신청이 승인되었습니다. 대여 기간: {rentalPeriod} 문의: 1588-0000',
        variables: ['userName', 'itemName', 'rentalPeriod']
      },
      {
        id: 'rental_rejected',
        name: '대여 거부 알림',
        content: '[복지용품 대여] {userName}님의 {itemName} 대여 신청이 거부되었습니다. 사유: {reason} 문의: 1588-0000',
        variables: ['userName', 'itemName', 'reason']
      },
      {
        id: 'return_reminder',
        name: '반납 알림',
        content: '[복지용품 대여] {userName}님, {itemName} 반납 예정일이 {returnDate}입니다. 연장 문의: 1588-0000',
        variables: ['userName', 'itemName', 'returnDate']
      },
      {
        id: 'maintenance_notice',
        name: '점검 알림',
        content: '[복지용품 대여] 시스템 점검으로 {startTime}~{endTime} 서비스 중단됩니다. 양해 부탁드립니다.',
        variables: ['startTime', 'endTime']
      },
      {
        id: 'emergency_alert',
        name: '긴급 알림',
        content: '[긴급알림] {message} 자세한 내용은 홈페이지를 확인해주세요.',
        variables: ['message']
      }
    ];
    
    setTemplates(defaultTemplates);
  }, []);

  /**
   * SMS 발송 함수 (실제 환경에서는 SMS API 연동)
   */
  const sendSMS = useCallback(async (phoneNumber, message, templateId = null) => {
    setIsLoading(true);
    
    try {
      // 전화번호 유효성 검사
      if (!isValidPhoneNumber(phoneNumber)) {
        throw new Error('유효하지 않은 전화번호입니다.');
      }
      
      // 메시지 길이 검사 (SMS 제한: 90자, LMS: 2000자)
      if (message.length > 2000) {
        throw new Error('메시지가 너무 깁니다. (최대 2000자)');
      }
      
      console.log('[SMS] 발송 시도:', { phoneNumber, message, templateId });
      
      // 실제 환경에서는 여기서 SMS API 호출
      // 예: await smsAPI.send({ to: phoneNumber, message, templateId });
      
      // 시뮬레이션: 2초 대기
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 발송 성공 시 이력 저장
      const smsRecord = {
        id: Date.now(),
        phoneNumber: maskPhoneNumber(phoneNumber),
        message: message.substring(0, 50) + (message.length > 50 ? '...' : ''),
        templateId,
        status: 'sent',
        sentAt: new Date().toISOString(),
        cost: calculateSMSCost(message.length)
      };
      
      setSmsHistory(prev => [smsRecord, ...prev]);
      
      console.log('[SMS] 발송 성공:', smsRecord);
      return { success: true, messageId: smsRecord.id };
      
    } catch (error) {
      console.error('[SMS] 발송 실패:', error);
      
      // 실패 이력도 저장
      const failedRecord = {
        id: Date.now(),
        phoneNumber: maskPhoneNumber(phoneNumber),
        message: message.substring(0, 50) + (message.length > 50 ? '...' : ''),
        templateId,
        status: 'failed',
        error: error.message,
        sentAt: new Date().toISOString(),
        cost: 0
      };
      
      setSmsHistory(prev => [failedRecord, ...prev]);
      
      return { success: false, error: error.message };
      
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * 템플릿을 사용한 SMS 발송
   */
  const sendSMSFromTemplate = useCallback(async (phoneNumber, templateId, variables = {}) => {
    const template = templates.find(t => t.id === templateId);
    
    if (!template) {
      return { success: false, error: '존재하지 않는 템플릿입니다.' };
    }
    
    let message = template.content;
    
    // 변수 치환
    Object.entries(variables).forEach(([key, value]) => {
      message = message.replace(new RegExp(`{${key}}`, 'g'), value);
    });
    
    // 미치환 변수 체크
    const unReplacedVars = message.match(/{[^}]+}/g);
    if (unReplacedVars) {
      return { 
        success: false, 
        error: `필수 변수가 누락되었습니다: ${unReplacedVars.join(', ')}` 
      };
    }
    
    return await sendSMS(phoneNumber, message, templateId);
  }, [templates, sendSMS]);

  /**
   * 대량 SMS 발송
   */
  const sendBulkSMS = useCallback(async (phoneNumbers, message, templateId = null) => {
    const results = [];
    
    for (const phoneNumber of phoneNumbers) {
      const result = await sendSMS(phoneNumber, message, templateId);
      results.push({ phoneNumber, ...result });
      
      // API 호출 제한을 위한 지연 (실제 환경에서 조정)
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    return results;
  }, [sendSMS]);

  /**
   * SMS 통계 조회
   */
  const getSMSStatistics = useCallback(() => {
    const totalSent = smsHistory.filter(sms => sms.status === 'sent').length;
    const totalFailed = smsHistory.filter(sms => sms.status === 'failed').length;
    const totalCost = smsHistory.reduce((sum, sms) => sum + (sms.cost || 0), 0);
    
    return {
      totalSent,
      totalFailed,
      totalCost,
      successRate: totalSent + totalFailed > 0 ? (totalSent / (totalSent + totalFailed) * 100).toFixed(1) : 0
    };
  }, [smsHistory]);

  return {
    // 상태
    smsHistory,
    isLoading,
    templates,
    
    // 액션
    sendSMS,
    sendSMSFromTemplate,
    sendBulkSMS,
    
    // 유틸리티
    getSMSStatistics
  };
};

/**
 * 전화번호 유효성 검사
 */
function isValidPhoneNumber(phoneNumber) {
  // 한국 휴대폰 번호 패턴 (010, 011, 016, 017, 018, 019)
  const phoneRegex = /^01[016789]-?\d{3,4}-?\d{4}$/;
  return phoneRegex.test(phoneNumber.replace(/\s/g, ''));
}

/**
 * 전화번호 마스킹 (개인정보 보호)
 */
function maskPhoneNumber(phoneNumber) {
  const cleaned = phoneNumber.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `${cleaned.substring(0, 3)}-****-${cleaned.substring(7)}`;
  }
  return phoneNumber;
}

/**
 * SMS 비용 계산
 */
function calculateSMSCost(messageLength) {
  // SMS(90자 이하): 20원, LMS(90자 초과): 50원
  return messageLength <= 90 ? 20 : 50;
}