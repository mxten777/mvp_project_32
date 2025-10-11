import React, { useState } from 'react';
import PremiumCard from '../components/PremiumCard';
import PremiumBadge from '../components/PremiumBadge';
import ResponsiveContainer from '../components/ResponsiveContainer';
import { SEOHead } from '../components/SEO';

const NoticesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const notices = [
    {
      id: 1,
      title: '복지용품 대여 서비스 이용 시간 변경 안내',
      content: '2024년 12월 8일부터 복지용품 대여 서비스 운영 시간이 변경됩니다. 평일 09:00~18:00, 토요일 09:00~13:00로 운영되며, 일요일과 공휴일은 휴무입니다.',
      category: 'service',
      categoryName: '서비스',
      date: '2024-12-07',
      author: '복지정책과',
      views: 1247,
      important: true,
      pinned: true
    },
    {
      id: 2,
      title: '전동 휠체어 신규 도입 안내',
      content: '최신형 전동 휠체어 10대를 신규 도입하였습니다. 기존 대기자분들께 순차적으로 연락드릴 예정입니다. 신청 시 의사 소견서가 필요합니다.',
      category: 'equipment',
      categoryName: '용품',
      date: '2024-12-05',
      author: '복지정책과',
      views: 892,
      important: true,
      pinned: true
    },
    {
      id: 3,
      title: '연말연시 휴무 안내',
      content: '2024년 12월 30일(월)부터 2025년 1월 2일(목)까지 연말연시 휴무입니다. 응급상황 시에는 당직실(☎ 1588-0000)로 연락주시기 바랍니다.',
      category: 'notice',
      categoryName: '공지',
      date: '2024-12-03',
      author: '행정지원과',
      views: 634,
      important: true,
      pinned: false
    },
    {
      id: 4,
      title: '목욕 의자 정기 점검 실시',
      content: '12월 10일(화)부터 12월 20일(금)까지 목욕 의자에 대한 정기 점검을 실시합니다. 사전에 연락드려 일정을 조율하겠습니다.',
      category: 'maintenance',
      categoryName: '점검',
      date: '2024-12-01',
      author: '시설관리과',
      views: 423,
      important: false,
      pinned: false
    },
    {
      id: 5,
      title: '혈압 측정기 사용법 교육 안내',
      content: '매월 둘째 주 목요일 14시에 혈압 측정기 사용법 교육을 실시합니다. 참여를 원하시는 분은 사전 신청해주세요.',
      category: 'education',
      categoryName: '교육',
      date: '2024-11-28',
      author: '보건소',
      views: 567,
      important: false,
      pinned: false
    },
    {
      id: 6,
      title: '대여 기간 연장 신청 온라인 서비스 오픈',
      content: '이제 홈페이지에서 대여 기간 연장 신청이 가능합니다. 로그인 후 "내 대여내역"에서 연장 신청 버튼을 클릭해주세요.',
      category: 'service',
      categoryName: '서비스',
      date: '2024-11-25',
      author: 'IT운영팀',
      views: 782,
      important: false,
      pinned: false
    },
    {
      id: 7,
      title: '신규 안전용품 도입 안내',
      content: '미끄럼 방지 매트, 침대 낙상 방지대 등 안전용품을 신규 도입하였습니다. 필요하신 분은 언제든 신청하시기 바랍니다.',
      category: 'equipment',
      categoryName: '용품',
      date: '2024-11-20',
      author: '복지정책과',
      views: 698,
      important: false,
      pinned: false
    },
    {
      id: 8,
      title: '이용자 만족도 조사 실시',
      content: '서비스 품질 향상을 위해 이용자 만족도 조사를 실시합니다. 설문 참여자에게는 소정의 기념품을 드립니다.',
      category: 'survey',
      categoryName: '설문',
      date: '2024-11-15',
      author: '기획조정실',
      views: 445,
      important: false,
      pinned: false
    }
  ];

  const categories = [
    { value: 'all', name: '전체', count: notices.length },
    { value: 'service', name: '서비스', count: notices.filter(n => n.category === 'service').length },
    { value: 'equipment', name: '용품', count: notices.filter(n => n.category === 'equipment').length },
    { value: 'notice', name: '공지', count: notices.filter(n => n.category === 'notice').length },
    { value: 'maintenance', name: '점검', count: notices.filter(n => n.category === 'maintenance').length },
    { value: 'education', name: '교육', count: notices.filter(n => n.category === 'education').length },
    { value: 'survey', name: '설문', count: notices.filter(n => n.category === 'survey').length }
  ];

  const filteredNotices = selectedCategory === 'all' 
    ? notices 
    : notices.filter(notice => notice.category === selectedCategory);

  // 중요 공지사항을 상단에, 그 다음 일반 공지사항을 날짜순으로 정렬
  const sortedNotices = [...filteredNotices].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    if (a.important && !b.important) return -1;
    if (!a.important && b.important) return 1;
    return new Date(b.date) - new Date(a.date);
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const [expandedNotice, setExpandedNotice] = useState(null);

  const toggleNotice = (id) => {
    setExpandedNotice(expandedNotice === id ? null : id);
  };

  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8">
      <SEOHead 
        title="공지사항"
        description="복지용품 대여 서비스의 최신 공지사항과 업데이트 소식을 확인하세요."
        keywords="공지사항, 서비스 안내, 업데이트, 복지용품, 대여 서비스"
        url="/notices"
      />
      
      <ResponsiveContainer.Content>
        {/* Header */}
        <ResponsiveContainer.Hero className="text-center mb-12">
          <h1 className="text-display-lg md:text-display-xl font-extrabold text-neutral-800 mb-6">
            공지사항
          </h1>
          <p className="text-responsive-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            복지용품 대여 서비스의 최신 소식과 중요한 안내사항을 확인하세요.
          </p>
        </ResponsiveContainer.Hero>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-8">
          <PremiumCard variant="default" className="p-6">
            <h2 className="text-lg font-semibold text-neutral-800 mb-4">카테고리</h2>
            <div className="flex flex-wrap gap-3">
              {categories.map(category => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    selectedCategory === category.value
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </PremiumCard>
        </div>

        {/* Notices List */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {sortedNotices.map((notice) => (
              <PremiumCard 
                key={notice.id} 
                variant={notice.important ? "default" : "outline"}
                className={`transition-all duration-300 hover:shadow-lg ${
                  notice.pinned ? 'ring-2 ring-primary-200' : ''
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      {notice.pinned && (
                        <PremiumBadge variant="warning" size="sm">
                          📌 고정
                        </PremiumBadge>
                      )}
                      {notice.important && (
                        <PremiumBadge variant="danger" size="sm">
                          🔥 중요
                        </PremiumBadge>
                      )}
                      <PremiumBadge variant="neutral" size="sm">
                        {notice.categoryName}
                      </PremiumBadge>
                    </div>
                    <div className="text-sm text-neutral-500 text-right">
                      <div>{formatDate(notice.date)}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <span>👁️</span>
                        <span>{notice.views.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleNotice(notice.id)}
                    className="w-full text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset rounded-lg p-2 -m-2"
                    aria-expanded={expandedNotice === notice.id}
                  >
                    <h3 className={`font-bold mb-2 transition-colors hover:text-primary-600 ${
                      notice.important ? 'text-lg text-neutral-800' : 'text-lg text-neutral-700'
                    }`}>
                      {notice.title}
                    </h3>
                    
                    {expandedNotice !== notice.id && (
                      <p className="text-neutral-600 text-sm line-clamp-2">
                        {notice.content}
                      </p>
                    )}
                  </button>

                  {expandedNotice === notice.id && (
                    <div className="mt-4 pt-4 border-t border-neutral-200 animate-fadeIn">
                      <p className="text-neutral-700 leading-relaxed mb-4">
                        {notice.content}
                      </p>
                      <div className="flex items-center justify-between text-sm text-neutral-500">
                        <span>작성자: {notice.author}</span>
                        <button
                          onClick={() => toggleNotice(notice.id)}
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          접기 ↑
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </PremiumCard>
            ))}
          </div>

          {filteredNotices.length === 0 && (
            <PremiumCard variant="outline" className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-neutral-800 mb-2">
                등록된 공지사항이 없습니다
              </h3>
              <p className="text-neutral-600">
                선택한 카테고리에 공지사항이 없습니다.
              </p>
            </PremiumCard>
          )}
        </div>

        {/* Subscription CTA */}
        <div className="max-w-2xl mx-auto mt-16">
          <PremiumCard variant="glass" className="bg-gradient-to-r from-secondary-50 to-primary-50 text-center">
            <PremiumCard.Header>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">
                공지사항 알림 받기
              </h3>
              <p className="text-neutral-600 mb-6">
                중요한 공지사항과 서비스 업데이트를 문자나 이메일로 받아보세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors">
                  📱 문자 알림 신청
                </button>
                <button className="border border-primary-600 text-primary-600 px-6 py-3 rounded-xl font-medium hover:bg-primary-50 transition-colors">
                  ✉️ 이메일 알림 신청
                </button>
              </div>
            </PremiumCard.Header>
          </PremiumCard>
        </div>
      </ResponsiveContainer.Content>
    </main>
  );
};

export default NoticesPage;