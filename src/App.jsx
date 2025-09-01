
import { useState } from 'react';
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
        date: new Date().toISOString().slice(0, 10),
        period: form.period,
        status: '승인 대기',
      });
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 flex flex-col items-center py-4 sm:py-8">
      <header className="mb-8 w-full sm:max-w-xl flex flex-col items-center px-2 sm:px-0">
        <div className="w-full bg-white/80 border border-blue-100 rounded-2xl shadow-md px-4 py-6 flex flex-col items-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-blue-700 mb-3 tracking-tight drop-shadow text-center leading-tight whitespace-pre-line">
            복지용품·공유 물품{`\n`}대여 서비스
          </h1>
          <p className="text-gray-600 text-center text-base sm:text-lg font-medium leading-snug max-w-xl">
            시군구 주민을 위한 복지/공유 물품을 쉽고 빠르게 대여하세요.
          </p>
        </div>
      </header>
      <main className="w-full sm:max-w-md bg-white rounded-2xl shadow-xl p-3 sm:p-6 border border-blue-100 mx-2 sm:mx-0">
        <h2 className="text-lg sm:text-xl font-semibold mb-4">대여 가능 물품 목록</h2>
        <ul className="divide-y divide-blue-50">
          {items.map(item => (
            <li key={item.id} className="flex flex-col gap-1 py-3 px-1 sm:py-4 sm:px-2 hover:bg-blue-50 rounded-lg transition">
              <span className="font-bold text-base sm:text-lg flex items-center gap-2">
                {item.name}
                {item.available ? <span className="inline-block w-2 h-2 bg-green-400 rounded-full" /> : <span className="inline-block w-2 h-2 bg-red-300 rounded-full" />}
              </span>
              <span className="text-gray-500 text-sm">{item.desc}</span>
              <span className={item.available ? 'text-green-600 font-semibold' : 'text-red-400 font-semibold'}>
                {item.available ? '대여 가능' : '대여 불가'}
              </span>
              <button
                className={`mt-2 px-3 py-2 sm:px-4 rounded-lg shadow font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm sm:text-base ${item.available ? 'bg-blue-600 hover:bg-blue-700 active:scale-95' : 'bg-gray-300 cursor-not-allowed'}`}
                disabled={!item.available}
                onClick={() => openModal(item)}
              >
                대여 신청
              </button>
            </li>
          ))}
        </ul>
      </main>
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 px-2">
          <div className="bg-white rounded-2xl shadow-2xl p-3 sm:p-6 w-full max-w-sm relative border border-blue-100 animate-fadeIn">
            <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl" onClick={closeModal}>&times;</button>
            <h3 className="text-base sm:text-lg font-bold mb-2">{selectedItem?.name} 대여 신청</h3>
            {submitted ? (
              <div className="text-center py-8">
                <p className="text-green-600 font-semibold mb-2">신청이 완료되었습니다!</p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700" onClick={closeModal}>닫기</button>
              </div>
            ) : (
              <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <label className="flex flex-col text-sm font-semibold">
                  이름
                  <input name="name" value={form.name} onChange={handleChange} required className="border-2 border-blue-100 rounded-lg px-2 py-1 mt-1 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition text-sm sm:text-base" />
                </label>
                <label className="flex flex-col text-sm font-semibold">
                  연락처
                  <input name="phone" value={form.phone} onChange={handleChange} required className="border-2 border-blue-100 rounded-lg px-2 py-1 mt-1 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition text-sm sm:text-base" placeholder="010-0000-0000" />
                </label>
                <label className="flex flex-col text-sm font-semibold">
                  대여 기간(일)
                  <input name="period" type="number" min="1" max="30" value={form.period} onChange={handleChange} required className="border-2 border-blue-100 rounded-lg px-2 py-1 mt-1 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition text-sm sm:text-base" />
                </label>
                <button type="submit" className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 active:scale-95 transition text-sm sm:text-base">신청하기</button>
              </form>
            )}
          </div>
        </div>
      )}
      <footer className="mt-8 text-gray-400 text-xs">© 2025 시군구 복지용품 대여 서비스</footer>
    </div>
  );
}

function App() {
  const [rentals, setRentals] = useState([]);
  const handleAddRental = (rental) => {
    setRentals((prev) => [rental, ...prev]);
  };
  const handleUpdateStatus = (id, status) => {
    setRentals((prev) => prev.map(r => r.id === id ? { ...r, status } : r));
  };
  return (
    <>
      <Navigation />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<MainPage onAddRental={handleAddRental} />} />
          <Route path="/history" element={<RentalHistory rentals={rentals} />} />
          <Route path="/admin" element={<AdminPage rentals={rentals} onUpdateStatus={handleUpdateStatus} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
