
import { useState, useEffect, Suspense, lazy } from 'react';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import Toast from './components/Toast';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import Modal from './components/Modal';
import PremiumButton from './components/PremiumButton';
import PremiumCard from './components/PremiumCard';
import PremiumInput from './components/PremiumInput';
import PremiumModal from './components/PremiumModal';
import PremiumBadge from './components/PremiumBadge';
import ResponsiveGrid from './components/ResponsiveGrid';
import ResponsiveContainer from './components/ResponsiveContainer';
import GlobalToastContainer from './components/GlobalToastContainer';
import GlobalLoading from './components/GlobalLoading';
import PremiumSkeleton from './components/PremiumSkeleton';
import { Routes, Route, Link } from 'react-router-dom';
import Navigation from './Navigation';
import { SEOHead, WebsiteSchema, ServiceSchema } from './components/SEO';
import { LiveRegion, AccessibleFormField, FocusTrap } from './components/Accessibility';
import { A11yAudit, A11yGuide } from './components/A11yTools';
import Footer from './components/Footer';
import ChatbotFloatingButton from './components/AI/ChatbotFloatingButton';
import { RealTimeToastContainer } from './components/RealTime/RealTimeNotifications';
import PWAInstallButton from './components/PWA/PWAInstallButton';

// Lazy load heavy components
const RentalHistory = lazy(() => import('./RentalHistory'));
const AdminPage = lazy(() => import('./AdminPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const FAQPage = lazy(() => import('./pages/FAQPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AIRecommendationPage = lazy(() => import('./pages/AIRecommendationPage'));
const RealTimeDashboard = lazy(() => import('./pages/RealTimeDashboard'));
const AdvancedAnalyticsPage = lazy(() => import('./pages/AdvancedAnalyticsPage'));
const ExternalSystemsPage = lazy(() => import('./pages/ExternalSystemsPage'));


import { getPopularItems } from './data/rentalItems';

function MainPage({ onAddRental }) {
  const items = getPopularItems(9); // 인기 아이템 9개만 표시
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', period: '' });
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', icon: null });
  const openModal = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
    setForm({ name: '', phone: '', period: '' });
    setSubmitted(false);
  };
  const closeModal = () => {
    setModalOpen(false);
    setSelectedItem(null);
  };
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // 신청 내역 상위로 전달
    if (selectedItem) {
      onAddRental({
        id: Date.now(),
        item: selectedItem.name,
        name: form.name,
        date: new Date().toISOString().slice(0, 10),
        period: form.period,
        status: '승인 대기',
      });
      setToast({ open: true, message: '신청이 완료되었습니다!', icon: '✅' });
    }
  };
  return (
    <main id="main-content" className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-8" role="main" aria-label="메인 콘텐츠">
      <SEOHead 
        title="복지용품 대여 서비스"
        description="시군구 주민을 위한 복지용품과 공유 물품을 쉽고 빠르게 대여하세요. 휠체어, 보행보조기 등 복지용품을 온라인으로 신청할 수 있습니다."
        keywords="복지용품, 대여 서비스, 공공 서비스, 휠체어 대여, 보행보조기, 시군구, 복지"
        url="/"
      />
      
      <ServiceSchema 
        name="복지용품 대여 서비스"
        description="시군구 주민을 위한 복지용품과 공유 물품 대여 서비스"
        serviceType="복지용품 대여"
        url="https://welfare-rental.gov.kr"
        availableChannel={{
          "@type": "ServiceChannel",
          "serviceUrl": "https://welfare-rental.gov.kr",
          "serviceName": "온라인 대여 신청"
        }}
      />
      
      <LiveRegion aria-live="polite" aria-atomic="true">
        {toast.open && `알림: ${toast.message}`}
      </LiveRegion>
      
      <ResponsiveContainer.Content>
        {/* Hero Section */}
        <ResponsiveContainer.Hero className="animate-slide-in-up" role="banner">
          <PremiumCard variant="glass" className="p-8 md:p-12 lg:p-16">
            <h1 className="text-display-lg md:text-display-xl lg:text-display-2xl font-extrabold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-6 leading-tight">
              복지용품·공유 물품
              <br />
              <span className="text-display-md md:text-display-lg lg:text-display-xl">대여 서비스</span>
            </h1>
            <p className="text-responsive-lg md:text-responsive-xl text-neutral-600 font-medium leading-relaxed max-w-4xl mx-auto mb-6">
              시군구 주민을 위한 복지/공유 물품을 쉽고 빠르게 대여하세요.
              <br />
              <span className="text-responsive-base text-neutral-500">신뢰할 수 있는 공공 서비스로 더 나은 일상을 만들어가세요.</span>
            </p>
            
            {/* PWA 설치 버튼 */}
            <div className="flex justify-center mb-8">
              <PWAInstallButton />
            </div>
            
            {/* 주요 기능 버튼들 */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <Link 
                to="/ai-recommendation" 
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                🤖 AI 맞춤 추천
              </Link>
              <Link 
                to="/analytics" 
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-2xl font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                📊 고급 분석
              </Link>
              <Link 
                to="/realtime" 
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-4 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                ⚡ 실시간 모니터링
              </Link>
              <Link 
                to="/dashboard" 
                className="bg-white text-gray-700 px-6 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 shadow-lg border border-gray-200"
              >
                🏠 대시보드
              </Link>
            </div>
          </PremiumCard>
        </ResponsiveContainer.Hero>

        {/* Products Grid */}
        <section aria-labelledby="products-heading">
          <h2 id="products-heading" className="text-display-sm font-bold text-center text-neutral-800 mb-12">
            대여 가능 물품 목록
          </h2>
          
          <ResponsiveGrid.Product role="list" aria-label="대여 가능 물품 목록">
            {items.map((item, index) => (
              <PremiumCard 
                key={item.id} 
                variant="default" 
                className={`animate-slide-in-up group ${!item.available ? 'opacity-75' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
                role="listitem"
                aria-labelledby={`item-title-${item.id}`}
                aria-describedby={`item-desc-${item.id} item-status-${item.id}`}
              >
                <PremiumCard.Header>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 id={`item-title-${item.id}`} className="text-xl font-bold text-neutral-800 group-hover:text-primary-600 transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-xs text-primary-600 font-medium">{item.categoryName}</span>
                    </div>
                    <PremiumBadge 
                      variant={item.available ? 'success' : 'neutral'}
                      size="sm"
                      id={`item-status-${item.id}`}
                      aria-label={`상태: ${item.available ? '대여 가능' : '대여 중'}`}
                    >
                      {item.available ? '대여 가능' : '대여 중'}
                    </PremiumBadge>
                  </div>
                  <p id={`item-desc-${item.id}`} className="text-neutral-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="text-sm text-neutral-500 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">권장 대여기간:</span>
                      <span>{item.rentalPeriod?.recommended || 7}일</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">인기도:</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < item.popularity ? 'text-yellow-400' : 'text-gray-300'}>
                            ⭐
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </PremiumCard.Header>
                
                <PremiumCard.Footer>
                  <PremiumButton
                    variant={item.available ? 'primary' : 'outline'}
                    size="md"
                    className="w-full"
                    disabled={!item.available}
                    onClick={() => openModal(item)}
                    aria-describedby={`item-desc-${item.id}`}
                    aria-label={`${item.name} ${item.available ? '대여 신청하기' : '대여 불가능'}`}
                  >
                    {item.available ? '대여 신청하기' : '대여 불가'}
                  </PremiumButton>
                </PremiumCard.Footer>
              </PremiumCard>
            ))}
          </ResponsiveGrid.Product>
        </section>

        {/* Service Information */}
        <section className="mb-20" aria-labelledby="service-info-heading">
          <h2 id="service-info-heading" className="text-display-sm font-bold text-center text-neutral-800 mb-12">
            서비스 안내
          </h2>
          
          <ResponsiveGrid.Card>
            <PremiumCard variant="glass" className="text-center group hover:shadow-xl transition-all duration-300">
              <PremiumCard.Header>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  🆓
                </div>
                <h3 className="text-xl font-bold text-neutral-800 mb-4">
                  무료 대여 서비스
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  시군구 주민이라면 누구나 무료로 복지용품을 대여받을 수 있습니다.
                </p>
              </PremiumCard.Header>
            </PremiumCard>

            <PremiumCard variant="glass" className="text-center group hover:shadow-xl transition-all duration-300">
              <PremiumCard.Header>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  🚚
                </div>
                <h3 className="text-xl font-bold text-neutral-800 mb-4">
                  배송 서비스
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  거동이 불편한 분들을 위해 직접 배송 서비스를 제공합니다.
                </p>
              </PremiumCard.Header>
            </PremiumCard>

            <PremiumCard variant="glass" className="text-center group hover:shadow-xl transition-all duration-300">
              <PremiumCard.Header>
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  🔧
                </div>
                <h3 className="text-xl font-bold text-neutral-800 mb-4">
                  정기 점검
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  전문가가 정기적으로 점검하여 안전한 상태를 유지합니다.
                </p>
              </PremiumCard.Header>
            </PremiumCard>
          </ResponsiveGrid.Card>
        </section>

        {/* Quick Links */}
        <section className="mb-20" aria-labelledby="quick-links-heading">
          <h2 id="quick-links-heading" className="text-display-sm font-bold text-center text-neutral-800 mb-12">
            바로가기
          </h2>
          
          <ResponsiveGrid.Card>
            <Link to="/about" className="block group">
              <PremiumCard variant="outline" className="h-full text-center group-hover:shadow-xl group-hover:border-primary-300 transition-all duration-300">
                <PremiumCard.Header>
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    ℹ️
                  </div>
                  <h3 className="text-lg font-bold text-neutral-800 group-hover:text-primary-600 mb-2 transition-colors">
                    서비스 소개
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    대여 서비스에 대한 자세한 안내
                  </p>
                </PremiumCard.Header>
              </PremiumCard>
            </Link>

            <Link to="/faq" className="block group">
              <PremiumCard variant="outline" className="h-full text-center group-hover:shadow-xl group-hover:border-primary-300 transition-all duration-300">
                <PremiumCard.Header>
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    ❓
                  </div>
                  <h3 className="text-lg font-bold text-neutral-800 group-hover:text-primary-600 mb-2 transition-colors">
                    자주 묻는 질문
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    궁금한 점들을 빠르게 해결
                  </p>
                </PremiumCard.Header>
              </PremiumCard>
            </Link>

            <Link to="/history" className="block group">
              <PremiumCard variant="outline" className="h-full text-center group-hover:shadow-xl group-hover:border-primary-300 transition-all duration-300">
                <PremiumCard.Header>
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    📋
                  </div>
                  <h3 className="text-lg font-bold text-neutral-800 group-hover:text-primary-600 mb-2 transition-colors">
                    내 대여내역
                  </h3>
                  <p className="text-neutral-600 text-sm">
                    대여 현황과 이력 확인
                  </p>
                </PremiumCard.Header>
              </PremiumCard>
            </Link>
          </ResponsiveGrid.Card>
        </section>

        {/* Contact Information */}
        <section className="mb-20">
          <PremiumCard variant="glass" className="bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
            <PremiumCard.Header>
              <div className="text-center">
                <h3 className="text-xl font-bold text-neutral-800 mb-6">
                  문의 및 상담
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl mb-3">📞</div>
                    <h4 className="font-semibold text-neutral-800 mb-2">전화 상담</h4>
                    <p className="text-primary-700 font-bold text-lg">1588-0000</p>
                    <p className="text-sm text-neutral-600 mt-1">평일 09:00-18:00</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-3">🕐</div>
                    <h4 className="font-semibold text-neutral-800 mb-2">운영 시간</h4>
                    <p className="text-neutral-700">평일 09:00-18:00</p>
                    <p className="text-sm text-neutral-600 mt-1">토요일 09:00-13:00</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl mb-3">🚨</div>
                    <h4 className="font-semibold text-neutral-800 mb-2">응급 상황</h4>
                    <p className="text-red-600 font-bold text-lg">119</p>
                    <p className="text-sm text-neutral-600 mt-1">24시간 지원</p>
                  </div>
                </div>
              </div>
            </PremiumCard.Header>
          </PremiumCard>
        </section>
      </ResponsiveContainer.Content>
      
      {/* Toast Notification */}
      <Toast open={toast.open} message={toast.message} icon={toast.icon} onClose={() => setToast({ ...toast, open: false })} />
      
      {/* Premium Modal */}
      <PremiumModal 
        isOpen={modalOpen} 
        onClose={closeModal}
        title={selectedItem ? `${selectedItem.name} 대여 신청` : '대여 신청'}
        size="md"
        variant="default"
        role="dialog"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <FocusTrap enabled={modalOpen}>
          {submitted ? (
            <div className="text-center py-12" role="status" aria-live="polite">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6" aria-hidden="true">
                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 id="modal-title" className="text-2xl font-bold text-neutral-800 mb-4">신청이 완료되었습니다!</h3>
              <p id="modal-description" className="text-neutral-600 mb-8">담당자가 검토 후 연락드리겠습니다.</p>
              <PremiumButton 
                onClick={closeModal} 
                variant="primary" 
                size="lg"
                aria-label="확인하고 모달 닫기"
              >
                확인
              </PremiumButton>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit} noValidate>
              <div className="bg-primary-50 rounded-xl p-4 mb-6" role="note" aria-labelledby="selected-item-title">
                <h4 id="selected-item-title" className="font-semibold text-primary-800 mb-2">{selectedItem?.name}</h4>
                <p className="text-primary-600 text-sm">{selectedItem?.desc}</p>
              </div>
              
              <AccessibleFormField
                label="이름"
                required
                hint="대여 신청자의 실명을 입력해주세요"
              >
                <PremiumInput 
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  placeholder="실명을 입력해주세요"
                  autoComplete="name"
                />
              </AccessibleFormField>
              
              <AccessibleFormField
                label="연락처"
                required
                hint="연락 가능한 전화번호를 입력해주세요"
              >
                <PremiumInput 
                  name="phone" 
                  value={form.phone} 
                  onChange={handleChange} 
                  placeholder="010-0000-0000"
                  type="tel"
                  autoComplete="tel"
                />
              </AccessibleFormField>
              
              <AccessibleFormField
                label="대여 기간"
                required
                hint="1일부터 30일까지 선택 가능합니다"
              >
                <PremiumInput 
                  name="period" 
                  type="number" 
                  min="1" 
                  max="30" 
                  value={form.period} 
                  onChange={handleChange} 
                  placeholder="대여할 일수를 입력하세요"
                />
              </AccessibleFormField>
              
              <div className="flex space-x-4 pt-6" role="group" aria-label="대여 신청 버튼 그룹">
                <PremiumButton 
                  type="button" 
                  variant="outline" 
                  size="lg" 
                  className="flex-1"
                  onClick={closeModal}
                  aria-label="대여 신청 취소하고 모달 닫기"
                >
                  취소
                </PremiumButton>
                <PremiumButton 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className="flex-1"
                  aria-label="대여 신청서 제출하기"
                >
                  신청하기
                </PremiumButton>
              </div>
            </form>
          )}
        </FocusTrap>
      </PremiumModal>
  </main>
  );
// End of MainPage
}

function App() {
  const [rentals, setRentals] = useState([]);
  const [logs, setLogs] = useState([]);
  // Firestore: logs 실시간 구독
  useEffect(() => {
    const q = query(collection(db, 'logs'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLogs(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });
    return unsubscribe;
  }, []);

  // Firestore에서 대여 내역 실시간 구독
  useEffect(() => {
    const q = query(collection(db, 'rentals'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setRentals(snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });
    return unsubscribe;
  }, []);

  // Firestore에 대여 신청 추가 + 로그 기록
  const handleAddRental = async (rental) => {
    const docRef = await addDoc(collection(db, 'rentals'), rental);
    await addDoc(collection(db, 'logs'), {
      rentalId: docRef.id,
      action: '신청',
      detail: rental,
      date: serverTimestamp(),
    });
  };


  // Firestore: 상태 변경/수정/삭제 + 로그 기록
  const handleUpdateStatus = async (id, statusOrObj) => {
    const rentalRef = doc(db, 'rentals', id);
    let logAction = '', logDetail = {}, notifMsg = '', notifType = '';
    if (statusOrObj === "__DELETE__") {
      // 삭제 전 기존 데이터 조회
      const old = rentals.find(r => r.id === id);
      await deleteDoc(rentalRef);
      logAction = '삭제';
      logDetail = old;
      notifType = 'delete';
      notifMsg = `[${old?.item}] 대여 신청이 삭제되었습니다.`;
    } else if (typeof statusOrObj === 'object' && statusOrObj !== null) {
      await updateDoc(rentalRef, statusOrObj);
      logAction = '수정';
      logDetail = { ...rentals.find(r => r.id === id), ...statusOrObj };
      notifType = 'edit';
      notifMsg = `[${logDetail.item}] 대여 정보가 수정되었습니다.`;
    } else {
      await updateDoc(rentalRef, { status: statusOrObj });
      logAction = '상태 변경';
      logDetail = { ...rentals.find(r => r.id === id), status: statusOrObj };
      notifType = 'status';
      notifMsg = `[${logDetail.item}] 대여 상태가 "${statusOrObj}"로 변경되었습니다.`;
    }
    // 로그 기록
    await addDoc(collection(db, 'logs'), {
      rentalId: id,
      action: logAction,
      detail: logDetail,
      date: serverTimestamp(),
    });
    // 관리자 전체에게 알림 전송 (admins 컬렉션의 모든 이메일)
    const adminsSnap = await getDocs(collection(db, 'admins'));
    const adminEmails = adminsSnap.docs.map(doc => doc.id);
    await Promise.all(adminEmails.map(email => addDoc(collection(db, 'notifications'), {
      to: email,
      type: notifType,
      message: notifMsg,
      date: serverTimestamp(),
    })));
  };

  return (
    <>
      <WebsiteSchema 
        name="복지용품 대여 서비스"
        url="https://welfare-rental.gov.kr"
        description="시군구 주민을 위한 복지용품과 공유 물품 대여 서비스"
      />
      
      <Navigation />
      <div className="pt-16">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center" role="status" aria-label="페이지 로딩 중">
            <PremiumSkeleton.Card className="max-w-2xl w-full mx-4" />
            <span className="sr-only">페이지를 불러오는 중입니다...</span>
          </div>
        }>
          <Routes>
            <Route path="/" element={<MainPage onAddRental={handleAddRental} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/history" element={<RentalHistory rentals={rentals} />} />
            <Route path="/admin" element={<AdminPage rentals={rentals} logs={logs} onUpdateStatus={handleUpdateStatus} />} />
            <Route path="/dashboard/*" element={<DashboardPage />} />
            <Route path="/ai-recommendation" element={<AIRecommendationPage />} />
            <Route path="/realtime" element={<RealTimeDashboard />} />
            <Route path="/analytics" element={<AdvancedAnalyticsPage />} />
            <Route path="/external-systems" element={<ExternalSystemsPage />} />
          </Routes>
        </Suspense>
      </div>
      
      {/* Global Components */}
      <GlobalToastContainer />
      <GlobalLoading />
      
      {/* Real-time Components */}
      <RealTimeToastContainer />
      
      {/* AI Chatbot */}
      <ChatbotFloatingButton />
      
      {/* Footer */}
      <Footer />
      
      {/* Development Tools */}
      <A11yAudit />
      <A11yGuide />
    </>
  );
}

export default App;
