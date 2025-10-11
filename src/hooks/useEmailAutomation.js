import { useState, useEffect, useCallback } from 'react';

/**
 * 이메일 자동화 관리 훅
 * 이메일 발송, 템플릿 관리, 자동화 규칙 설정
 * 가독성을 위해 기능별로 구조화
 */
export const useEmailAutomation = () => {
  const [emailHistory, setEmailHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [automationRules, setAutomationRules] = useState([]);

  // 이메일 템플릿 초기화
  useEffect(() => {
    const defaultTemplates = [
      {
        id: 'rental_confirmation',
        name: '대여 신청 확인',
        subject: '[복지용품 대여] 신청이 접수되었습니다',
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">대여 신청 확인</h2>
            <p>안녕하세요, <strong>{userName}</strong>님</p>
            <p><strong>{itemName}</strong> 대여 신청이 정상적으로 접수되었습니다.</p>
            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>신청 내용</h3>
              <p><strong>물품명:</strong> {itemName}</p>
              <p><strong>신청일:</strong> {applicationDate}</p>
              <p><strong>희망 대여기간:</strong> {rentalPeriod}일</p>
            </div>
            <p>담당자 검토 후 승인 결과를 안내드리겠습니다.</p>
            <p>문의사항이 있으시면 언제든 연락주세요.</p>
            <hr style="margin: 30px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              복지용품 대여 서비스<br>
              전화: 1588-0000<br>
              이메일: support@welfare-rental.gov.kr
            </p>
          </div>
        `,
        variables: ['userName', 'itemName', 'applicationDate', 'rentalPeriod']
      },
      {
        id: 'rental_approved',
        name: '대여 승인 알림',
        subject: '[복지용품 대여] 대여 신청이 승인되었습니다',
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #059669;">대여 승인</h2>
            <p>안녕하세요, <strong>{userName}</strong>님</p>
            <p>신청하신 <strong>{itemName}</strong> 대여가 승인되었습니다.</p>
            <div style="background: #ecfdf5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #059669;">
              <h3>대여 정보</h3>
              <p><strong>물품명:</strong> {itemName}</p>
              <p><strong>대여 시작일:</strong> {startDate}</p>
              <p><strong>반납 예정일:</strong> {returnDate}</p>
              <p><strong>픽업 장소:</strong> {pickupLocation}</p>
            </div>
            <p>픽업 시 신분증을 지참해 주시기 바랍니다.</p>
            <p style="color: #dc2626; font-weight: bold;">반납일을 꼭 지켜주시기 바랍니다.</p>
            <hr style="margin: 30px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              복지용품 대여 서비스<br>
              전화: 1588-0000<br>
              이메일: support@welfare-rental.gov.kr
            </p>
          </div>
        `,
        variables: ['userName', 'itemName', 'startDate', 'returnDate', 'pickupLocation']
      },
      {
        id: 'return_reminder',
        name: '반납 안내',
        subject: '[복지용품 대여] 반납 안내',
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #d97706;">반납 안내</h2>
            <p>안녕하세요, <strong>{userName}</strong>님</p>
            <p>대여하신 <strong>{itemName}</strong>의 반납일이 다가왔습니다.</p>
            <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d97706;">
              <h3>반납 정보</h3>
              <p><strong>물품명:</strong> {itemName}</p>
              <p><strong>반납 예정일:</strong> {returnDate}</p>
              <p><strong>반납 장소:</strong> {returnLocation}</p>
              <p><strong>남은 일수:</strong> {daysLeft}일</p>
            </div>
            <p>연장을 원하시면 반납일 3일 전까지 연락주시기 바랍니다.</p>
            <p>제때 반납해 주셔서 감사합니다.</p>
            <hr style="margin: 30px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              복지용품 대여 서비스<br>
              전화: 1588-0000<br>
              이메일: support@welfare-rental.gov.kr
            </p>
          </div>
        `,
        variables: ['userName', 'itemName', 'returnDate', 'returnLocation', 'daysLeft']
      },
      {
        id: 'newsletter',
        name: '뉴스레터',
        subject: '[복지용품 대여] {month}월 소식',
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">{month}월 복지용품 대여 소식</h2>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>이달의 신규 물품</h3>
              <p>{newItems}</p>
            </div>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>공지사항</h3>
              <p>{announcement}</p>
            </div>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3>이용 통계</h3>
              <p>이번 달 총 대여 건수: <strong>{monthlyRentals}</strong>건</p>
              <p>만족도: <strong>{satisfaction}</strong>점</p>
            </div>
            <hr style="margin: 30px 0;">
            <p style="color: #6b7280; font-size: 14px;">
              복지용품 대여 서비스<br>
              전화: 1588-0000<br>
              이메일: support@welfare-rental.gov.kr
            </p>
          </div>
        `,
        variables: ['month', 'newItems', 'announcement', 'monthlyRentals', 'satisfaction']
      }
    ];
    
    setTemplates(defaultTemplates);
    
    // 자동화 규칙 초기화
    const defaultRules = [
      {
        id: 'new_application',
        name: '신규 신청 시 확인 메일',
        trigger: 'rental_application_created',
        templateId: 'rental_confirmation',
        enabled: true,
        delay: 0 // 즉시 발송
      },
      {
        id: 'approval_notification',
        name: '승인 시 알림 메일',
        trigger: 'rental_approved',
        templateId: 'rental_approved', 
        enabled: true,
        delay: 0
      },
      {
        id: 'return_reminder_3days',
        name: '반납 3일 전 알림',
        trigger: 'return_due_in_3days',
        templateId: 'return_reminder',
        enabled: true,
        delay: 0
      },
      {
        id: 'monthly_newsletter',
        name: '월간 뉴스레터',
        trigger: 'monthly_schedule',
        templateId: 'newsletter',
        enabled: false, // 기본 비활성화
        delay: 0,
        schedule: { day: 1, hour: 9 } // 매월 1일 오전 9시
      }
    ];
    
    setAutomationRules(defaultRules);
  }, []);

  /**
   * 이메일 발송 함수
   */
  const sendEmail = useCallback(async (to, subject, htmlContent, templateId = null) => {
    setIsLoading(true);
    
    try {
      // 이메일 주소 유효성 검사
      if (!isValidEmail(to)) {
        throw new Error('유효하지 않은 이메일 주소입니다.');
      }
      
      console.log('[EMAIL] 발송 시도:', { to, subject, templateId });
      
      // 실제 환경에서는 여기서 이메일 API 호출
      // 예: await emailAPI.send({ to, subject, html: htmlContent, templateId });
      
      // 시뮬레이션: 3초 대기
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // 발송 성공 시 이력 저장
      const emailRecord = {
        id: Date.now(),
        to: maskEmail(to),
        subject,
        templateId,
        status: 'sent',
        sentAt: new Date().toISOString(),
        opens: 0,
        clicks: 0
      };
      
      setEmailHistory(prev => [emailRecord, ...prev]);
      
      console.log('[EMAIL] 발송 성공:', emailRecord);
      return { success: true, messageId: emailRecord.id };
      
    } catch (error) {
      console.error('[EMAIL] 발송 실패:', error);
      
      // 실패 이력도 저장
      const failedRecord = {
        id: Date.now(),
        to: maskEmail(to),
        subject,
        templateId,
        status: 'failed',
        error: error.message,
        sentAt: new Date().toISOString()
      };
      
      setEmailHistory(prev => [failedRecord, ...prev]);
      
      return { success: false, error: error.message };
      
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * 템플릿을 사용한 이메일 발송
   */
  const sendEmailFromTemplate = useCallback(async (to, templateId, variables = {}) => {
    const template = templates.find(t => t.id === templateId);
    
    if (!template) {
      return { success: false, error: '존재하지 않는 템플릿입니다.' };
    }
    
    let subject = template.subject;
    let htmlContent = template.htmlContent;
    
    // 변수 치환
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{${key}}`, 'g');
      subject = subject.replace(regex, value);
      htmlContent = htmlContent.replace(regex, value);
    });
    
    return await sendEmail(to, subject, htmlContent, templateId);
  }, [templates, sendEmail]);

  /**
   * 자동화 규칙 트리거
   */
  const triggerAutomation = useCallback(async (triggerType, data) => {
    const activeRules = automationRules.filter(rule => 
      rule.enabled && rule.trigger === triggerType
    );
    
    const results = [];
    
    for (const rule of activeRules) {
      try {
        // 지연 시간이 있으면 대기
        if (rule.delay > 0) {
          await new Promise(resolve => setTimeout(resolve, rule.delay * 1000));
        }
        
        const result = await sendEmailFromTemplate(
          data.email,
          rule.templateId,
          data.variables || {}
        );
        
        results.push({ ruleId: rule.id, ...result });
        
      } catch (error) {
        results.push({ 
          ruleId: rule.id, 
          success: false, 
          error: error.message 
        });
      }
    }
    
    return results;
  }, [automationRules, sendEmailFromTemplate]);

  /**
   * 이메일 통계 조회
   */
  const getEmailStatistics = useCallback(() => {
    const totalSent = emailHistory.filter(email => email.status === 'sent').length;
    const totalFailed = emailHistory.filter(email => email.status === 'failed').length;
    const totalOpens = emailHistory.reduce((sum, email) => sum + (email.opens || 0), 0);
    const totalClicks = emailHistory.reduce((sum, email) => sum + (email.clicks || 0), 0);
    
    return {
      totalSent,
      totalFailed,
      totalOpens,
      totalClicks,
      deliveryRate: totalSent + totalFailed > 0 ? (totalSent / (totalSent + totalFailed) * 100).toFixed(1) : 0,
      openRate: totalSent > 0 ? (totalOpens / totalSent * 100).toFixed(1) : 0,
      clickRate: totalOpens > 0 ? (totalClicks / totalOpens * 100).toFixed(1) : 0
    };
  }, [emailHistory]);

  /**
   * 자동화 규칙 토글
   */
  const toggleAutomationRule = useCallback((ruleId, enabled) => {
    setAutomationRules(prev => 
      prev.map(rule => 
        rule.id === ruleId ? { ...rule, enabled } : rule
      )
    );
  }, []);

  return {
    // 상태
    emailHistory,
    isLoading,
    templates,
    automationRules,
    
    // 액션
    sendEmail,
    sendEmailFromTemplate,
    triggerAutomation,
    toggleAutomationRule,
    
    // 유틸리티
    getEmailStatistics
  };
};

/**
 * 이메일 주소 유효성 검사
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * 이메일 주소 마스킹 (개인정보 보호)
 */
function maskEmail(email) {
  const [local, domain] = email.split('@');
  if (local.length <= 2) {
    return `${local[0]}***@${domain}`;
  }
  return `${local.substring(0, 2)}***@${domain}`;
}