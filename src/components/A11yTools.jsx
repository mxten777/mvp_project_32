import React from 'react';

/**
 * A11y Audit Tool - 접근성 검사 도구 (개발 환경에서만 사용)
 */
export const A11yAudit = () => {
  React.useEffect(() => {
    if (import.meta.env.PROD) return;
    
    const runAudit = () => {
      const issues = [];
      
      // 1. img 태그에 alt 속성 검사
      const images = document.querySelectorAll('img');
      images.forEach((img, index) => {
        if (!img.hasAttribute('alt')) {
          issues.push(`이미지 ${index + 1}: alt 속성이 누락되었습니다.`);
        } else if (img.alt === '') {
          console.info(`이미지 ${index + 1}: 장식용 이미지로 빈 alt 속성 사용`);
        }
      });
      
      // 2. 버튼에 접근 가능한 이름 검사
      const buttons = document.querySelectorAll('button');
      buttons.forEach((button, index) => {
        const hasText = button.textContent?.trim();
        const hasAriaLabel = button.hasAttribute('aria-label');
        const hasAriaLabelledBy = button.hasAttribute('aria-labelledby');
        
        if (!hasText && !hasAriaLabel && !hasAriaLabelledBy) {
          issues.push(`버튼 ${index + 1}: 접근 가능한 이름이 없습니다.`);
        }
      });
      
      // 3. 폼 요소에 label 검사
      const inputs = document.querySelectorAll('input, select, textarea');
      inputs.forEach((input, index) => {
        const hasLabel = document.querySelector(`label[for="${input.id}"]`);
        const hasAriaLabel = input.hasAttribute('aria-label');
        const hasAriaLabelledBy = input.hasAttribute('aria-labelledby');
        
        if (!hasLabel && !hasAriaLabel && !hasAriaLabelledBy && input.type !== 'hidden') {
          issues.push(`입력 필드 ${index + 1}: 레이블이 없습니다.`);
        }
      });
      
      // 4. 헤딩 구조 검사 (h1 -> h2 -> h3 순서)
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      let prevLevel = 0;
      headings.forEach((heading, index) => {
        const level = parseInt(heading.tagName[1]);
        if (index === 0 && level !== 1) {
          issues.push('첫 번째 헤딩이 h1이 아닙니다.');
        }
        if (level > prevLevel + 1) {
          issues.push(`헤딩 ${index + 1}: 헤딩 레벨이 건너뛰어졌습니다 (${prevLevel} -> ${level})`);
        }
        prevLevel = level;
      });
      
      // 5. 색상 대비 검사 (간단한 버전)
      const checkColorContrast = (element) => {
        const style = window.getComputedStyle(element);
        const color = style.color;
        const backgroundColor = style.backgroundColor;
        
        // 기본적인 색상 대비 체크 (실제로는 더 복합적인 계산 필요)
        if (color && backgroundColor && 
            color !== 'rgba(0, 0, 0, 0)' && 
            backgroundColor !== 'rgba(0, 0, 0, 0)') {
          // 여기서는 경고만 출력
          console.info('색상 대비 검사:', { element, color, backgroundColor });
        }
      };
      
      const textElements = document.querySelectorAll('p, span, div, button, a');
      textElements.forEach(checkColorContrast);
      
      // 6. 키보드 접근성 검사
      const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]');
      interactiveElements.forEach((element, index) => {
        const tabindex = element.getAttribute('tabindex');
        if (tabindex && parseInt(tabindex) > 0) {
          issues.push(`상호작용 요소 ${index + 1}: tabindex가 0보다 큽니다. (${tabindex})`);
        }
      });
      
      // 7. ARIA 속성 검사
      const elementsWithAria = document.querySelectorAll('[aria-expanded], [aria-controls], [aria-describedby]');
      elementsWithAria.forEach((element, index) => {
        const controls = element.getAttribute('aria-controls');
        const describedBy = element.getAttribute('aria-describedby');
        
        if (controls) {
          const controlledElement = document.getElementById(controls);
          if (!controlledElement) {
            issues.push(`ARIA controls ${index + 1}: 참조된 요소 #${controls}가 존재하지 않습니다.`);
          }
        }
        
        if (describedBy) {
          const describedByElements = describedBy.split(' ');
          describedByElements.forEach(id => {
            const describedElement = document.getElementById(id);
            if (!describedElement) {
              issues.push(`ARIA describedby ${index + 1}: 참조된 요소 #${id}가 존재하지 않습니다.`);
            }
          });
        }
      });
      
      // 결과 출력
      if (issues.length > 0) {
        console.group('🚨 접근성 검사 결과 - 개선이 필요한 항목들');
        issues.forEach(issue => console.warn(issue));
        console.groupEnd();
      } else {
        console.log('✅ 접근성 검사 완료 - 발견된 문제가 없습니다.');
      }
      
      // 통계 출력
      console.group('📊 접근성 검사 통계');
      console.log(`총 검사 항목: ${images.length + buttons.length + inputs.length + headings.length + interactiveElements.length + elementsWithAria.length}개`);
      console.log(`발견된 문제: ${issues.length}개`);
      console.log(`이미지: ${images.length}개, 버튼: ${buttons.length}개, 입력 필드: ${inputs.length}개`);
      console.log(`헤딩: ${headings.length}개, 상호작용 요소: ${interactiveElements.length}개`);
      console.groupEnd();
    };
    
    // DOM이 변경될 때마다 검사 실행
    const observer = new MutationObserver(() => {
      setTimeout(runAudit, 100); // 디바운스
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['alt', 'aria-label', 'aria-labelledby', 'aria-expanded', 'aria-controls', 'aria-describedby']
    });
    
    // 초기 검사 실행
    setTimeout(runAudit, 1000);
    
    return () => observer.disconnect();
  }, []);
  
  return null; // 렌더링하지 않음
};

/**
 * 접근성 가이드 컴포넌트 (개발자용)
 */
export const A11yGuide = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  
    if (import.meta.env.PROD) return null;
  
  const guidelines = [
    {
      category: '키보드 접근성',
      items: [
        'Tab 키로 모든 상호작용 요소에 접근 가능해야 함',
        'Enter/Space 키로 버튼 활성화 가능해야 함',
        'Escape 키로 모달/드롭다운 닫기 가능해야 함',
        'Arrow 키로 메뉴 탐색 가능해야 함'
      ]
    },
    {
      category: '스크린 리더',
      items: [
        '모든 이미지에 적절한 alt 텍스트 제공',
        '폼 요소에 명확한 레이블 제공',
        '페이지 구조를 나타내는 헤딩 사용',
        '상태 변화를 알리는 live region 사용'
      ]
    },
    {
      category: 'ARIA 속성',
      items: [
        'aria-label로 요소에 접근 가능한 이름 제공',
        'aria-expanded로 확장/축소 상태 표시',
        'aria-describedby로 추가 설명 연결',
        'role 속성으로 요소의 역할 명시'
      ]
    },
    {
      category: '색상과 대비',
      items: [
        '텍스트와 배경 간 충분한 대비율 유지 (4.5:1)',
        '색상만으로 정보 전달 금지',
        '포커스 표시자를 명확하게 표시',
        '고대비 모드 지원'
      ]
    }
  ];
  
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        aria-label="접근성 가이드 열기/닫기"
      >
        ♿
      </button>
      
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-96 bg-white dark:bg-zinc-800 rounded-lg shadow-xl border border-neutral-200 dark:border-zinc-700 p-6 max-h-96 overflow-y-auto">
          <h3 className="text-lg font-bold text-neutral-800 dark:text-white mb-4">
            웹 접근성 가이드라인
          </h3>
          
          {guidelines.map((guideline, index) => (
            <div key={index} className="mb-4">
              <h4 className="font-semibold text-primary-600 dark:text-primary-400 mb-2">
                {guideline.category}
              </h4>
              <ul className="space-y-1 text-sm text-neutral-600 dark:text-neutral-300">
                {guideline.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <span className="text-secondary-500 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-zinc-600">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              개발 환경에서만 표시됩니다. 콘솔에서 접근성 검사 결과를 확인하세요.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default {
  A11yAudit,
  A11yGuide
};