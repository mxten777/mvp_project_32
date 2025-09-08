import React from "react";

/**
 * 관리자용 대여 통계/차트 컴포넌트 (임시 데이터 기반)
 * @param {object} props
 * @param {Array} props.rentals - 대여 내역 배열
 */
export default function AdminStats({ rentals = [] }) {
  // 상태별 카운트
  const counts = rentals.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    },
    { "승인 대기": 0, "승인 완료": 0, "반려": 0, "반납 완료": 0 }
  );
  // 월별 신청 건수 (YYYY-MM)
  const monthly = {};
  rentals.forEach(r => {
    const ym = (r.date || "").slice(0, 7);
    if (ym) monthly[ym] = (monthly[ym] || 0) + 1;
  });
  const months = Object.keys(monthly).sort();

  return (
    <section className="mb-6 w-full sm:max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2">대여 통계</h2>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <Stat label="신청" value={rentals.length} color="blue" />
        <Stat label="승인" value={counts["승인 완료"]} color="green" />
        <Stat label="반려" value={counts["반려"]} color="red" />
        <Stat label="반납" value={counts["반납 완료"]} color="gray" />
      </div>
      <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 border border-blue-50 dark:border-zinc-700">
        <h3 className="font-semibold mb-2 text-sm">월별 신청 건수</h3>
        <div className="flex items-end gap-2 h-24">
          {months.length === 0 ? (
            <span className="text-gray-400 text-xs">데이터 없음</span>
          ) : (
            months.map(m => (
              <div key={m} className="flex flex-col items-center w-8">
                <div
                  className="bg-blue-400 dark:bg-blue-700 rounded-t h-full transition-all duration-300"
                  style={{ height: `${Math.max(8, monthly[m] * 12)}px`, minHeight: 8 }}
                  aria-label={`${m}월: ${monthly[m]}건`}
                ></div>
                <span className="text-xs mt-1 text-gray-500 dark:text-gray-300">{m.slice(5)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, color }) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100",
    green: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100",
    red: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-100",
    gray: "bg-gray-100 text-gray-500 dark:bg-zinc-700 dark:text-gray-200",
  };
  return (
    <div className={`rounded-lg px-3 py-2 text-center font-semibold text-sm ${colorMap[color]}`}
      aria-label={`${label} 건수: ${value}`}
    >
      <div>{label}</div>
      <div className="text-xl font-extrabold">{value}</div>
    </div>
  );
}
