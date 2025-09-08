
import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, deleteDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import Toast from './components/Toast';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import Modal from './components/Modal';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import RentalHistory from './RentalHistory';
import AdminPage from './AdminPage';
import Navigation from './Navigation';


function MainPage({ onAddRental }) {
  const items = [
    { id: 1, name: '휠체어', desc: '이동이 불편한 분들을 위한 휠체어', available: true },
    { id: 2, name: '유모차', desc: '영유아 동반 가족용 유모차', available: false },
    { id: 3, name: '보조 보행기', desc: '노약자 보행 보조기구', available: true },
  ];
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', period: '' });
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', icon: null });
  const navigate = useNavigate();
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
    <main className="min-h-screen flex flex-col items-center py-4 sm:py-8" aria-label="메인 콘텐츠">
      <header className="mb-8 w-full sm:max-w-xl flex flex-col items-center px-2 sm:px-0" role="banner">
        <div className="w-full bg-white/80 border border-blue-100 rounded-2xl shadow-md px-4 py-6 flex flex-col items-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-blue-700 mb-3 tracking-tight drop-shadow text-center leading-tight whitespace-pre-line">
            복지용품·공유 물품{`\n`}대여 서비스
          </h1>
          <p className="text-gray-600 text-center text-base sm:text-lg font-medium leading-snug max-w-xl">
            시군구 주민을 위한 복지/공유 물품을 쉽고 빠르게 대여하세요.
          </p>
        </div>
      </header>
      <Card className="w-full sm:max-w-md mx-2 sm:mx-0 p-3 sm:p-4">
        <h2 className="text-lg sm:text-xl font-semibold mb-3">대여 가능 물품 목록</h2>
        <ul className="space-y-3">
          {items.map(item => (
            <li key={item.id} className="flex flex-col gap-0.5 py-2 px-1 sm:py-2 sm:px-2 bg-transparent hover:bg-blue-50 dark:hover:bg-zinc-800 rounded-xl transition">
              <span className="font-bold text-base sm:text-lg flex items-center gap-2">
                {item.name}
                {item.available ? <span className="inline-block w-2 h-2 bg-green-400 rounded-full" /> : <span className="inline-block w-2 h-2 bg-red-300 rounded-full" />}
              </span>
              <span className="text-gray-500 text-sm">{item.desc}</span>
              <span className={item.available ? 'text-green-600 font-semibold' : 'text-red-400 font-semibold'}>
                {item.available ? '대여 가능' : '대여 불가'}
              </span>
              <Button
                className="mt-2 text-sm sm:text-base w-full max-w-xs self-center"
                disabled={!item.available}
                onClick={() => openModal(item)}
              >
                대여 신청
              </Button>
            </li>
          ))}
        </ul>
      </Card>
  <Toast open={toast.open} message={toast.message} icon={toast.icon} onClose={() => setToast({ ...toast, open: false })} />
  <Modal open={modalOpen} onClose={closeModal}>
        <div className="px-2 sm:px-4 py-2 sm:py-4 flex flex-col gap-2 sm:gap-4">
          <h3 className="text-lg sm:text-xl font-extrabold text-primary mb-1 sm:mb-2 text-center tracking-tight">
            {selectedItem?.name} <span className="font-normal text-gray-500">대여 신청</span>
          </h3>
          <hr className="my-1 sm:my-2 border-blue-100" />
          {submitted ? (
            <div className="text-center py-8">
              <p className="text-green-600 font-semibold mb-2">신청이 완료되었습니다!</p>
              <Button className="mt-4 w-full sm:w-auto" onClick={closeModal}>닫기</Button>
            </div>
          ) : (
            <form className="flex flex-col gap-4 sm:gap-5" onSubmit={handleSubmit}>
              <Input label="이름" name="name" value={form.name} onChange={handleChange} required inputClassName="h-11 sm:h-12 px-3" />
              <Input label="연락처" name="phone" value={form.phone} onChange={handleChange} required placeholder="010-0000-0000" inputClassName="h-11 sm:h-12 px-3" />
              <Input label="대여 기간(일)" name="period" type="number" min="1" max="30" value={form.period} onChange={handleChange} required inputClassName="h-11 sm:h-12 px-3" />
              <Button type="submit" className="mt-2 h-12 text-base sm:text-lg w-full rounded-xl shadow-lg">신청하기</Button>
            </form>
          )}
        </div>
      </Modal>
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
      <Navigation />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<MainPage onAddRental={handleAddRental} />} />
          <Route path="/history" element={<RentalHistory rentals={rentals} />} />
          <Route path="/admin" element={<AdminPage rentals={rentals} logs={logs} onUpdateStatus={handleUpdateStatus} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
