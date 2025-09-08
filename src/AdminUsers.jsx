import React, { useState } from "react";

/**
 * 관리자용 사용자 관리/목록 컴포넌트 (임시 데이터 기반)
 * @param {object} props
 * @param {Array} props.rentals - 대여 내역 배열
 */
export default function AdminUsers({ rentals = [] }) {
  // 사용자별 그룹핑
  const users = {};
  rentals.forEach(r => {
    if (!r.name) return;
    if (!users[r.name]) users[r.name] = { name: r.name, phone: r.phone, rentals: [] };
    users[r.name].rentals.push(r);
  });
  const userList = Object.values(users);
  const [selected, setSelected] = useState(null);

  return (
    <section className="mb-6 w-full sm:max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2">사용자 관리</h2>
      <div className="bg-white dark:bg-zinc-800 rounded-xl p-4 border border-blue-50 dark:border-zinc-700">
        {userList.length === 0 ? (
          <div className="text-gray-400 text-center py-8">신청 내역이 있는 사용자가 없습니다.</div>
        ) : (
          <div className="flex flex-col gap-2">
            {userList.map(u => (
              <button
                key={u.name}
                className={`text-left px-3 py-2 rounded-lg border border-blue-100 dark:border-zinc-700 hover:bg-blue-50 dark:hover:bg-zinc-700 transition font-semibold ${selected === u.name ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
                onClick={() => setSelected(selected === u.name ? null : u.name)}
                aria-expanded={selected === u.name}
                aria-controls={`user-detail-${u.name}`}
              >
                <span className="text-blue-700 dark:text-blue-200">{u.name}</span>
                <span className="ml-2 text-xs text-gray-500">({u.phone || '-'})</span>
                <span className="ml-2 text-xs text-gray-400">{u.rentals.length}건</span>
              </button>
            ))}
          </div>
        )}
        {selected && (
          <div id={`user-detail-${selected}`} className="mt-4 bg-gray-50 dark:bg-zinc-900 rounded-lg p-3 border border-blue-50 dark:border-zinc-800">
            <div className="font-bold mb-2">{selected}님의 대여 이력</div>
            <ul className="text-xs space-y-1">
              {users[selected].rentals.map(r => (
                <li key={r.id} className="flex flex-col gap-0.5">
                  <span className="font-semibold">{r.item} <span className="text-gray-500">({r.date})</span></span>
                  <span className="text-gray-600 dark:text-gray-300">상태: {r.status}, 기간: {r.period}일</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
