import React from "react";
import { useNavigate } from 'react-router-dom';
import Card from './components/Card';
import Button from './components/Button';

function RentalHistory({ rentals = [] }) {
  const navigate = useNavigate();
  const statusColor = status => {
    if (status === '승인 대기') return 'bg-yellow-100 text-yellow-700';
    if (status === '승인 완료') return 'bg-green-100 text-green-700';
    if (status === '반려') return 'bg-red-100 text-red-600';
    if (status === '반납 완료') return 'bg-gray-100 text-gray-500';
    return 'bg-gray-50 text-gray-500';
  };
  return (
    <main className="min-h-screen flex flex-col items-center py-4 sm:py-8" aria-label="내 대여내역">
      <header className="mb-6 w-full sm:max-w-md flex flex-col items-center px-2 sm:px-0" role="banner">
        <h1 className="text-xl sm:text-2xl font-extrabold text-blue-700 mb-2 tracking-tight drop-shadow text-center">내 대여 신청 내역</h1>
      </header>
      <Card className="w-full sm:max-w-md mx-2 sm:mx-0">
        {rentals.length === 0 ? (
          <div className="text-gray-400 text-center py-12 text-base sm:text-lg">아직 신청한 대여 내역이 없습니다.<br/>원하는 물품을 신청해보세요!</div>
        ) : (
          <ul className="divide-y divide-blue-50">
            {rentals.map(rental => (
              <li key={rental.id} className="flex flex-col gap-1 py-3 px-1 sm:py-4 sm:px-2 hover:bg-blue-50 rounded-lg transition">
                <span className="font-bold text-base sm:text-lg flex items-center gap-2">
                  {rental.item}
                </span>
                <span className="text-gray-500 text-xs sm:text-sm">신청일: {rental.date}</span>
                <span className="text-gray-500 text-xs sm:text-sm">대여 기간: {rental.period}일</span>
                <Button variant="outline" className={`inline-block px-2 py-1 rounded text-xs font-semibold mt-1 w-fit cursor-default ${statusColor(rental.status)}`}
                  disabled>{rental.status}</Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <footer className="mt-8 text-gray-400 text-xs" role="contentinfo">© 2025 시군구 복지용품 대여 서비스</footer>
    </main>
  );
}

export default RentalHistory;
