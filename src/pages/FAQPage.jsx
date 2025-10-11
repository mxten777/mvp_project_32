import React, { useState } from 'react';
import PremiumCard from '../components/PremiumCard';
import PremiumInput from '../components/PremiumInput';
import ResponsiveContainer from '../components/ResponsiveContainer';
import { SEOHead, FAQSchema } from '../components/SEO';

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqData = [
    {
      id: 1,
      category: 'general',
      categoryName: '일반',
      question: '복지용품 대여 서비스는 누구나 이용할 수 있나요?',
      answer: '시군구에 주민등록이 되어 있는 주민이라면 누구나 이용할 수 있습니다. 단, 물품에 따라 의사 진단서나 장애인 등록증 등이 필요할 수 있습니다.'
    },
    {
      id: 2,
      category: 'general',
      categoryName: '일반',
      question: '대여 기간은 얼마나 되나요?',
      answer: '물품에 따라 다르지만, 일반적으로 최소 1일부터 최대 30일까지 대여 가능합니다. 필요에 따라 연장 신청도 가능합니다.'
    },
    {
      id: 3,
      category: 'application',
      categoryName: '신청',
      question: '온라인으로만 신청이 가능한가요?',
      answer: '온라인 신청이 기본이지만, 인터넷 사용이 어려운 경우 전화(☎ 1588-0000)나 직접 방문을 통해서도 신청하실 수 있습니다.'
    },
    {
      id: 4,
      category: 'application',
      categoryName: '신청',
      question: '신청 후 언제 받을 수 있나요?',
      answer: '신청서 검토 후 승인되면 보통 1-2일 이내에 수령하실 수 있습니다. 재고 상황에 따라 다소 지연될 수 있습니다.'
    },
    {
      id: 5,
      category: 'usage',
      categoryName: '이용',
      question: '대여료가 있나요?',
      answer: '복지용품 대여는 모두 무료입니다. 단, 분실이나 고의적인 파손 시에는 변상비를 지불하셔야 합니다.'
    },
    {
      id: 6,
      category: 'usage',
      categoryName: '이용',
      question: '사용 중 고장이 나면 어떻게 하나요?',
      answer: '즉시 연락주시면 점검 후 수리하거나 다른 제품으로 교체해드립니다. 고장 신고는 24시간 가능합니다.'
    },
    {
      id: 7,
      category: 'return',
      categoryName: '반납',
      question: '반납은 어떻게 하나요?',
      answer: '대여 기간이 끝나면 직접 방문하여 반납하시거나, 거동이 불편한 경우 수거 서비스를 이용하실 수 있습니다.'
    },
    {
      id: 8,
      category: 'return',
      categoryName: '반납',
      question: '반납이 늦어지면 어떻게 되나요?',
      answer: '연체료는 없지만, 다른 이용자를 위해 정해진 기간 내에 반납해주시기 바랍니다. 연장이 필요한 경우 미리 연락해주세요.'
    },
    {
      id: 9,
      category: 'equipment',
      categoryName: '용품',
      question: '휠체어는 어떤 종류가 있나요?',
      answer: '수동 휠체어와 전동 휠체어가 있습니다. 수동 휠체어는 일반 대여 가능하며, 전동 휠체어는 장애인 등록증이나 의사 소견서가 필요합니다.'
    },
    {
      id: 10,
      category: 'equipment',
      categoryName: '용품',
      question: '의료기기 대여 시 주의사항이 있나요?',
      answer: '혈압계, 혈당계 등 의료기기는 사용법을 충분히 숙지하신 후 사용하세요. 측정 결과는 참고용이며, 정확한 진단은 의료진과 상담하시기 바랍니다.'
    },
    {
      id: 11,
      category: 'delivery',
      categoryName: '배송',
      question: '배송 서비스가 있나요?',
      answer: '거동이 불편하거나 대중교통 이용이 어려운 경우 무료 배송 서비스를 제공합니다. 신청 시 배송 희망 여부를 선택해주세요.'
    },
    {
      id: 12,
      category: 'delivery',
      categoryName: '배송',
      question: '배송 가능 지역은 어디인가요?',
      answer: '시군구 관내 전 지역이 배송 가능합니다. 도서 지역이나 접근이 어려운 곳은 별도 상담 후 결정됩니다.'
    },
    {
      id: 13,
      category: 'emergency',
      categoryName: '응급',
      question: '응급상황 시 어떻게 하나요?',
      answer: '24시간 응급 연락처(☎ 119)로 연락하시거나, 복지용품 관련 응급상황은 ☎ 1588-0000으로 연락해주세요.'
    },
    {
      id: 14,
      category: 'maintenance',
      categoryName: '점검',
      question: '정기 점검은 어떻게 이루어지나요?',
      answer: '전문 기술자가 월 1회 방문하여 대여 중인 용품의 상태를 점검합니다. 점검 일정은 미리 연락드립니다.'
    },
    {
      id: 15,
      category: 'extension',
      categoryName: '연장',  
      question: '대여 기간 연장이 가능한가요?',
      answer: '필요에 따라 1회에 한해 연장 가능합니다. 연장 신청은 반납일 3일 전까지 해주시기 바랍니다.'
    }
  ];

  const categories = [
    { value: 'all', name: '전체' },
    { value: 'general', name: '일반' },
    { value: 'application', name: '신청' },
    { value: 'usage', name: '이용' },
    { value: 'return', name: '반납' },
    { value: 'equipment', name: '용품' },
    { value: 'delivery', name: '배송' },
    { value: 'emergency', name: '응급' },
    { value: 'maintenance', name: '점검' },
    { value: 'extension', name: '연장' }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8">
      <SEOHead 
        title="자주 묻는 질문"
        description="복지용품 대여 서비스에 대한 자주 묻는 질문과 답변을 확인하세요."
        keywords="FAQ, 자주 묻는 질문, 복지용품, 대여 서비스, 이용 안내"
        url="/faq"
      />
      
      <FAQSchema faqs={faqData.map(faq => ({
        question: faq.question,
        answer: faq.answer
      }))} />
      
      <ResponsiveContainer.Content>
        {/* Header */}
        <ResponsiveContainer.Hero className="text-center mb-12">
          <h1 className="text-display-lg md:text-display-xl font-extrabold text-neutral-800 mb-6">
            자주 묻는 질문
          </h1>
          <p className="text-responsive-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            복지용품 대여 서비스에 대해 궁금한 점들을 확인해보세요.
            <br />
            원하는 답변을 찾지 못하셨다면 언제든 문의해주세요.
          </p>
        </ResponsiveContainer.Hero>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <PremiumCard variant="default" className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <PremiumInput
                  label="질문 검색"
                  placeholder="궁금한 내용을 검색해보세요..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  카테고리
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </PremiumCard>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.length === 0 ? (
              <PremiumCard variant="outline" className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-neutral-800 mb-2">
                  검색 결과가 없습니다
                </h3>
                <p className="text-neutral-600">
                  다른 키워드로 검색하시거나 카테고리를 변경해보세요.
                </p>
              </PremiumCard>
            ) : (
              filteredFAQs.map((faq) => (
                <PremiumCard key={faq.id} variant="outline" className="overflow-hidden">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full p-6 text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset"
                    aria-expanded={openItems.has(faq.id)}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                            {faq.categoryName}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-neutral-800 group-hover:text-primary-600 transition-colors">
                          {faq.question}
                        </h3>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        <svg
                          className={`w-5 h-5 text-neutral-500 transition-transform duration-200 ${
                            openItems.has(faq.id) ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  
                  {openItems.has(faq.id) && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="px-6 pb-6 animate-fadeIn"
                      role="region"
                      aria-labelledby={`faq-question-${faq.id}`}
                    >
                      <div className="border-t border-neutral-200 pt-4">
                        <p className="text-neutral-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </PremiumCard>
              ))
            )}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="max-w-2xl mx-auto mt-16 text-center">
          <PremiumCard variant="glass" className="bg-gradient-to-r from-primary-50 to-secondary-50">
            <PremiumCard.Header>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">
                더 궁금한 점이 있으신가요?
              </h3>
              <p className="text-neutral-600 mb-6">
                FAQ에서 답변을 찾지 못하셨다면 언제든 문의해주세요.
                <br />
                전문 상담원이 친절하게 도움을 드리겠습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:1588-0000" className="inline-block">
                  <button className="bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors w-full sm:w-auto">
                    📞 전화 문의 (1588-0000)
                  </button>
                </a>
                <a href="/contact" className="inline-block">
                  <button className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-medium hover:bg-primary-50 transition-colors w-full sm:w-auto">
                    ✉️ 온라인 문의
                  </button>
                </a>
              </div>
            </PremiumCard.Header>
          </PremiumCard>
        </div>
      </ResponsiveContainer.Content>
    </main>
  );
};

export default FAQPage;