import React from 'react';
import { Link } from 'react-router-dom';
import PremiumCard from '../components/PremiumCard';
import PremiumButton from '../components/PremiumButton';
import ResponsiveContainer from '../components/ResponsiveContainer';
import ResponsiveGrid from '../components/ResponsiveGrid';
import { SEOHead, ServiceSchema } from '../components/SEO';

const AboutPage = () => {
  const benefits = [
    {
      icon: '💰',
      title: '무료 대여 서비스',
      description: '시군구 주민이라면 누구나 무료로 복지용품을 대여받을 수 있습니다.'
    },
    {
      icon: '🚚',
      title: '배송 서비스',
      description: '거동이 불편한 분들을 위해 직접 배송해드립니다.'
    },
    {
      icon: '🔧',
      title: '정기 점검',
      description: '전문가가 정기적으로 점검하여 안전한 상태를 유지합니다.'
    },
    {
      icon: '📞',
      title: '24시간 지원',
      description: '응급상황 시 24시간 전화 지원 서비스를 제공합니다.'
    }
  ];

  const procedures = [
    {
      step: '01',
      title: '온라인 신청',
      description: '홈페이지에서 필요한 복지용품을 선택하고 신청서를 작성합니다.',
      details: ['신분증 확인', '거주지 확인', '대여 사유 기재']
    },
    {
      step: '02',
      title: '서류 검토',
      description: '담당자가 신청 서류를 검토하고 대여 가능 여부를 판단합니다.',
      details: ['신청 자격 확인', '재고 수량 확인', '우선순위 결정']
    },
    {
      step: '03',
      title: '승인 안내',
      description: '승인이 완료되면 문자 또는 전화로 안내해드립니다.',
      details: ['승인 알림', '수령 일정 조율', '주의사항 안내']
    },
    {
      step: '04',
      title: '용품 수령',
      description: '직접 방문하시거나 배송을 통해 복지용품을 수령합니다.',
      details: ['사용법 설명', '점검 확인서 작성', '반납일 안내']
    }
  ];

  const eligibility = [
    {
      category: '일반 대여 자격',
      requirements: [
        '시군구 주민등록상 거주자',
        '만 65세 이상 고령자',
        '장애인 등록증 보유자',
        '국민기초생활보장 수급자'
      ]
    },
    {
      category: '의료용품 대여 자격',
      requirements: [
        '의사 진단서 또는 소견서 보유자',
        '재활치료 처방전 보유자',
        '장기요양등급 인정자',
        '의료진 추천서 보유자'
      ]
    },
    {
      category: '우선 대여 대상',
      requirements: [
        '중증 장애인',
        '독거 고령자',
        '저소득층 가구',
        '응급 상황 발생자'
      ]
    }
  ];

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8">
      <SEOHead 
        title="서비스 소개"
        description="시군구 복지용품 대여 서비스의 자세한 소개, 이용 방법, 혜택을 확인하세요."
        keywords="복지용품 대여, 서비스 소개, 이용 방법, 신청 절차"
        url="/about"
      />
      
      <ServiceSchema 
        name="복지용품 대여 서비스 소개"
        description="시군구 주민을 위한 복지용품 대여 서비스의 상세 정보"
        serviceType="복지용품 대여 안내"
        url="https://welfare-rental.gov.kr/about"
      />
      
      <ResponsiveContainer.Content>
        {/* Hero Section */}
        <ResponsiveContainer.Hero className="text-center mb-16">
          <h1 className="text-display-lg md:text-display-xl font-extrabold text-neutral-800 mb-6">
            복지용품 대여 서비스 소개
          </h1>
          <p className="text-responsive-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            시군구가 제공하는 복지용품 대여 서비스는 거동이 불편한 주민들의 일상생활을 지원하고
            <br />
            더 나은 삶의 질을 제공하기 위해 마련된 공공 복지 서비스입니다.
          </p>
        </ResponsiveContainer.Hero>

        {/* Service Benefits */}
        <section className="mb-20" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="text-display-md font-bold text-center text-neutral-800 mb-12">
            서비스 혜택
          </h2>
          <ResponsiveGrid.Card>
            {benefits.map((benefit, index) => (
              <PremiumCard key={index} variant="default" className="text-center group hover:shadow-xl transition-all duration-300">
                <PremiumCard.Header>
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-800 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </PremiumCard.Header>
              </PremiumCard>
            ))}
          </ResponsiveGrid.Card>
        </section>

        {/* Application Process */}
        <section className="mb-20" aria-labelledby="process-heading">
          <h2 id="process-heading" className="text-display-md font-bold text-center text-neutral-800 mb-12">
            신청 절차
          </h2>
          <div className="max-w-4xl mx-auto">
            {procedures.map((procedure, index) => (
              <div key={index} className="flex items-start gap-6 mb-8 last:mb-0">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {procedure.step}
                  </div>
                </div>
                <div className="flex-1">
                  <PremiumCard variant="default" className="h-full">
                    <PremiumCard.Header>
                      <h3 className="text-xl font-bold text-neutral-800 mb-3">
                        {procedure.title}
                      </h3>
                      <p className="text-neutral-600 mb-4 leading-relaxed">
                        {procedure.description}
                      </p>
                      <ul className="space-y-1">
                        {procedure.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center text-sm text-neutral-500">
                            <span className="w-1.5 h-1.5 bg-secondary-500 rounded-full mr-2"></span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </PremiumCard.Header>
                  </PremiumCard>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility Requirements */}
        <section className="mb-20" aria-labelledby="eligibility-heading">
          <h2 id="eligibility-heading" className="text-display-md font-bold text-center text-neutral-800 mb-12">
            이용 자격
          </h2>
          <ResponsiveGrid.Card>
            {eligibility.map((category, index) => (
              <PremiumCard key={index} variant="outline" className="h-full">
                <PremiumCard.Header>
                  <h3 className="text-lg font-bold text-primary-700 mb-4 text-center">
                    {category.category}
                  </h3>
                  <ul className="space-y-3">
   

                   {category.requirements.map((requirement, reqIndex) => (
                      <li key={reqIndex} className="flex items-start">
                        <span className="w-2 h-2 bg-secondary-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        <span className="text-neutral-600">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </PremiumCard.Header>
              </PremiumCard>
            ))}
          </ResponsiveGrid.Card>
        </section>

        {/* Important Notice */}
        <section className="mb-20">
          <PremiumCard variant="glass" className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <PremiumCard.Header>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold">!</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-amber-800 mb-3">
                    이용 시 주의사항
                  </h3>
                  <ul className="space-y-2 text-amber-700">
                    <li>• 대여 기간을 준수하여 주시기 바랍니다.</li>
                    <li>• 분실, 파손 시에는 즉시 신고해 주세요.</li>
                    <li>• 타인에게 양도하거나 대여하는 것은 금지됩니다.</li>
                    <li>• 사용 중 불편사항이 있으면 언제든 연락해 주세요.</li>
                  </ul>
                </div>
              </div>
            </PremiumCard.Header>
          </PremiumCard>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <PremiumCard variant="default" className="max-w-2xl mx-auto">
            <PremiumCard.Header>
              <h3 className="text-2xl font-bold text-neutral-800 mb-4">
                지금 바로 신청하세요
              </h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                필요한 복지용품을 온라인으로 간편하게 신청할 수 있습니다.
                <br />
                전문 상담원이 친절하게 도와드리겠습니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/">
                  <PremiumButton variant="primary" size="lg" className="w-full sm:w-auto">
                    대여 신청하기
                  </PremiumButton>
                </Link>
                <Link to="/contact">
                  <PremiumButton variant="outline" size="lg" className="w-full sm:w-auto">
                    문의하기
                  </PremiumButton>
                </Link>
              </div>
            </PremiumCard.Header>
          </PremiumCard>
        </section>
      </ResponsiveContainer.Content>
    </main>
  );
};

export default AboutPage;