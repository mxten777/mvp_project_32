import { useState, useCallback, useRef } from 'react';

/**
 * QR코드 시스템 관리 훅
 * QR코드 생성, 스캔, 추적 기능
 * 가독성을 위해 기능별로 구조화
 */
export const useQRCodeSystem = () => {
  const [qrCodes, setQrCodes] = useState([]);
  const [scanHistory, setScanHistory] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  
  // QR코드 스캐너 참조
  const scannerRef = useRef(null);

  /**
   * QR코드 생성
   */
  const generateQRCode = useCallback(async (data, options = {}) => {
    setIsGenerating(true);
    
    try {
      const qrData = {
        id: Date.now(),
        type: options.type || 'rental',
        data: data,
        createdAt: new Date().toISOString(),
        expiresAt: options.expiresAt || null,
        scannedCount: 0,
        isActive: true,
        metadata: options.metadata || {}
      };
      
      // QR코드 데이터 URL 생성 (실제로는 QR라이브러리 사용)
      const qrCodeDataURL = await generateQRCodeImage(qrData);
      qrData.imageUrl = qrCodeDataURL;
      
      setQrCodes(prev => [qrData, ...prev]);
      
      console.log('[QR] 코드 생성 완료:', qrData);
      return { success: true, qrCode: qrData };
      
    } catch (error) {
      console.error('[QR] 코드 생성 실패:', error);
      return { success: false, error: error.message };
      
    } finally {
      setIsGenerating(false);
    }
  }, []);

  /**
   * 대여 신청용 QR코드 생성
   */
  const generateRentalQRCode = useCallback(async (rentalId, userInfo) => {
    const qrData = {
      action: 'rental_verification',
      rentalId: rentalId,
      userId: userInfo.id,
      userName: userInfo.name,
      timestamp: Date.now()
    };
    
    return await generateQRCode(qrData, {
      type: 'rental_verification',
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24시간 후 만료
      metadata: {
        description: `대여 확인용 - ${userInfo.name}`,
        category: 'rental'
      }
    });
  }, [generateQRCode]);

  /**
   * 물품 정보용 QR코드 생성
   */
  const generateItemQRCode = useCallback(async (itemInfo) => {
    const qrData = {
      action: 'item_info',
      itemId: itemInfo.id,
      itemName: itemInfo.name,
      category: itemInfo.category,
      url: `${window.location.origin}/items/${itemInfo.id}`
    };
    
    return await generateQRCode(qrData, {
      type: 'item_info',
      metadata: {
        description: `물품 정보 - ${itemInfo.name}`,
        category: 'item'
      }
    });
  }, [generateQRCode]);

  /**
   * 출입 확인용 QR코드 생성
   */
  const generateAccessQRCode = useCallback(async (facilityId, validDuration = 60) => {
    const qrData = {
      action: 'facility_access',
      facilityId: facilityId,
      validUntil: Date.now() + (validDuration * 60 * 1000), // 분 단위
      authToken: generateRandomToken()
    };
    
    return await generateQRCode(qrData, {
      type: 'facility_access',
      expiresAt: new Date(Date.now() + validDuration * 60 * 1000).toISOString(),
      metadata: {
        description: `출입 확인용 - ${validDuration}분간 유효`,
        category: 'access'
      }
    });
  }, [generateQRCode]);

  /**
   * QR코드 스캔 처리
   */
  const processQRScan = useCallback(async (scannedData) => {
    try {
      let parsedData;
      
      // 스캔된 데이터 파싱
      try {
        parsedData = typeof scannedData === 'string' ? JSON.parse(scannedData) : scannedData;
      } catch {
        // JSON이 아닌 경우 단순 URL이나 텍스트로 처리
        parsedData = { action: 'external_url', url: scannedData };
      }
      
      const scanRecord = {
        id: Date.now(),
        data: parsedData,
        scannedAt: new Date().toISOString(),
        location: await getCurrentLocation(),
        userAgent: navigator.userAgent
      };
      
      setScanHistory(prev => [scanRecord, ...prev]);
      
      // QR코드가 시스템에서 생성된 것인지 확인
      const existingQR = qrCodes.find(qr => 
        JSON.stringify(qr.data) === JSON.stringify(parsedData)
      );
      
      if (existingQR) {
        // 스캔 횟수 증가
        setQrCodes(prev => 
          prev.map(qr => 
            qr.id === existingQR.id 
              ? { ...qr, scannedCount: qr.scannedCount + 1 }
              : qr
          )
        );
        
        // 만료 확인
        if (existingQR.expiresAt && new Date(existingQR.expiresAt) < new Date()) {
          return { 
            success: false, 
            error: 'QR코드가 만료되었습니다.',
            data: parsedData 
          };
        }
      }
      
      // 액션별 처리
      const result = await handleQRAction(parsedData, scanRecord);
      
      console.log('[QR] 스캔 처리 완료:', { scanRecord, result });
      return { success: true, data: parsedData, result };
      
    } catch (error) {
      console.error('[QR] 스캔 처리 실패:', error);
      return { success: false, error: error.message };
    }
  }, [qrCodes]);

  /**
   * QR코드 액션 처리
   */
  const handleQRAction = useCallback(async (data, scanRecord) => {
    switch (data.action) {
      case 'rental_verification':
        return await handleRentalVerification(data, scanRecord);
      
      case 'item_info':
        return await handleItemInfo(data, scanRecord);
      
      case 'facility_access':
        return await handleFacilityAccess(data, scanRecord);
      
      case 'external_url':
        return { action: 'redirect', url: data.url };
      
      default:
        return { action: 'unknown', message: '알 수 없는 QR코드입니다.' };
    }
  }, []);

  /**
   * 대여 확인 처리
   */
  const handleRentalVerification = useCallback(async (data, scanRecord) => {
    // 실제 환경에서는 API 호출하여 대여 정보 확인
    console.log('[QR] 대여 확인:', data);
    
    return {
      action: 'rental_verified',
      rentalId: data.rentalId,
      userName: data.userName,
      message: '대여 확인이 완료되었습니다.',
      timestamp: scanRecord.scannedAt
    };
  }, []);

  /**
   * 물품 정보 처리
   */
  const handleItemInfo = useCallback(async (data, scanRecord) => {
    console.log('[QR] 물품 정보 조회:', data);
    
    return {
      action: 'item_info_displayed',
      itemId: data.itemId,
      itemName: data.itemName,
      redirectUrl: data.url
    };
  }, []);

  /**
   * 출입 확인 처리
   */
  const handleFacilityAccess = useCallback(async (data, scanRecord) => {
    const now = Date.now();
    
    if (data.validUntil && now > data.validUntil) {
      return {
        action: 'access_denied',
        reason: 'QR코드가 만료되었습니다.'
      };
    }
    
    console.log('[QR] 출입 확인:', data);
    
    return {
      action: 'access_granted',
      facilityId: data.facilityId,
      message: '출입이 승인되었습니다.',
      validUntil: data.validUntil
    };
  }, []);

  /**
   * QR코드 비활성화
   */
  const deactivateQRCode = useCallback((qrId) => {
    setQrCodes(prev => 
      prev.map(qr => 
        qr.id === qrId ? { ...qr, isActive: false } : qr
      )
    );
  }, []);

  /**
   * QR코드 통계 조회
   */
  const getQRStatistics = useCallback(() => {
    const totalGenerated = qrCodes.length;
    const activeQRCodes = qrCodes.filter(qr => qr.isActive).length;
    const totalScans = qrCodes.reduce((sum, qr) => sum + qr.scannedCount, 0);
    const scansByType = scanHistory.reduce((acc, scan) => {
      const type = scan.data.action || 'unknown';
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {});
    
    return {
      totalGenerated,
      activeQRCodes,
      totalScans,
      scansByType,
      recentScans: scanHistory.slice(0, 10)
    };
  }, [qrCodes, scanHistory]);

  return {
    // 상태
    qrCodes,
    scanHistory,
    isGenerating,
    isScanning,
    
    // QR코드 생성
    generateQRCode,
    generateRentalQRCode,
    generateItemQRCode,
    generateAccessQRCode,
    
    // QR코드 스캔
    processQRScan,
    deactivateQRCode,
    
    // 유틸리티
    getQRStatistics
  };
};

/**
 * QR코드 이미지 생성 (시뮬레이션)
 */
async function generateQRCodeImage(qrData) {
  // 실제로는 qrcode 라이브러리 사용
  // import QRCode from 'qrcode';
  // return await QRCode.toDataURL(JSON.stringify(qrData.data));
  
  // 시뮬레이션용 placeholder
  const canvas = document.createElement('canvas');
  canvas.width = 200;
  canvas.height = 200;
  
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, 200, 200);
  
  // 간단한 패턴 생성
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      if ((i + j + qrData.id) % 3 === 0) {
        ctx.fillRect(i * 20, j * 20, 20, 20);
      }
    }
  }
  
  return canvas.toDataURL();
}

/**
 * 현재 위치 가져오기
 */
async function getCurrentLocation() {
  try {
    if (!navigator.geolocation) {
      return null;
    }
    
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        position => resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        }),
        error => resolve(null), // 위치 정보 실패 시에도 계속 진행
        { timeout: 5000, enableHighAccuracy: false }
      );
    });
  } catch {
    return null;
  }
}

/**
 * 랜덤 토큰 생성
 */
function generateRandomToken() {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}