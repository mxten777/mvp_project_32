import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

function AdminPage({ rentals = [], onUpdateStatus }) {
  const navigate = useNavigate();
  const [pw, setPw] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const statusColor = status => {
    if (status === '승인 대기') return 'bg-yellow-100 text-yellow-700';
    if (status === '승인 완료') return 'bg-green-100 text-green-700';
    if (status === '반려') return 'bg-red-100 text-red-600';
    if (status === '반납 완료') return 'bg-gray-100 text-gray-500';
    return 'bg-gray-50 text-gray-500';
  };
  const handleAuth = (e) => {
    e.preventDefault();
    if (pw === "1234") {
      setAuthed(true);
      setError("");
    } else {
      setError("비밀번호가 올바르지 않습니다.");
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 flex flex-col items-center py-4 sm:py-8">
      <header className="mb-6 w-full sm:max-w-md flex flex-col items-center px-2 sm:px-0">
        <h1 className="text-xl sm:text-2xl font-extrabold text-blue-700 mb-2 tracking-tight drop-shadow text-center">관리자 모드</h1>
      </header>
      <main className="w-full sm:max-w-md bg-white rounded-2xl shadow-xl p-3 sm:p-6 border border-blue-100 mx-2 sm:mx-0">
        {!authed ? (
          <form className="flex flex-col gap-3 items-center py-12" onSubmit={handleAuth}>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              placeholder="관리자 비밀번호"
              className="border-2 border-blue-100 rounded-lg px-3 py-2 w-40 sm:w-48 text-center focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition text-sm sm:text-base"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 active:scale-95 transition text-sm sm:text-base">확인</button>
            {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
          </form>
        ) : rentals.length === 0 ? (
          <div className="text-gray-400 text-center py-12 text-base sm:text-lg">신청 내역이 없습니다.</div>
        ) : (
          <ul className="divide-y divide-blue-50">
            {rentals.map(rental => (
              <li key={rental.id} className="flex flex-col gap-1 py-3 px-1 sm:py-4 sm:px-2 hover:bg-blue-50 rounded-lg transition">
                <span className="font-bold text-base sm:text-lg flex items-center gap-2">{rental.item}</span>
                <span className="text-gray-500 text-xs sm:text-sm">신청자: {rental.name || '-'}</span>
                <span className="text-gray-500 text-xs sm:text-sm">신청일: {rental.date}</span>
                <span className="text-gray-500 text-xs sm:text-sm">대여 기간: {rental.period}일</span>
                <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-1 w-fit ${statusColor(rental.status)}`}>{rental.status}</span>
                {rental.status === '승인 대기' && (
                  <div className="flex gap-2 mt-2">
                    <button className="px-3 py-1 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 active:scale-95 transition text-xs sm:text-sm" onClick={() => onUpdateStatus(rental.id, '승인 완료')}>승인</button>
                    <button className="px-3 py-1 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 active:scale-95 transition text-xs sm:text-sm" onClick={() => onUpdateStatus(rental.id, '반려')}>반려</button>
                  </div>
                )}
                {rental.status === '승인 완료' && (
                  <div className="flex gap-2 mt-2">
                    <button className="px-3 py-1 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-900 active:scale-95 transition text-xs sm:text-sm" onClick={() => onUpdateStatus(rental.id, '반납 완료')}>반납 완료</button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
      <footer className="mt-8 text-gray-400 text-xs">© 2025 시군구 복지용품 대여 서비스</footer>
    </div>
  );
}

export default AdminPage;

