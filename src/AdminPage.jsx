
import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import Toast from './components/Toast';
import Modal from './components/Modal';
import AdminStats from './AdminStats';
import AdminUsers from './AdminUsers';
import { auth, googleProvider, db } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, onSnapshot, orderBy, doc, getDoc } from 'firebase/firestore';

function AdminPage({ rentals = [], logs = [], onUpdateStatus }) {
  // 탭 상태: stats(통계), users(사용자), list(대여목록)
  const [tab, setTab] = useState('stats');
  const [showLogTab, setShowLogTab] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editPeriod, setEditPeriod] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [detailOpen, setDetailOpen] = useState(false);
  const [detailRental, setDetailRental] = useState(null);
  const [sortKey, setSortKey] = useState("date-desc");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [toast, setToast] = useState({ open: false, message: '', icon: null });
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // super, manager 등
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 알림 실시간 구독
  useEffect(() => {
    if (!user) {
      setNotifications([]);
      return;
    }
    const q = query(
      collection(db, 'notifications'),
      where('to', '==', user.email),
      orderBy('date', 'desc')
    );
    const unsub = onSnapshot(q, (snap) => {
      setNotifications(snap.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    });
    return unsub;
  }, [user]);

  // 로그인 후 관리자 role 불러오기
  useEffect(() => {
    if (!user) {
      setRole(null);
      return;
    }
    const fetchRole = async () => {
      const ref = doc(db, 'admins', user.email);
      const snap = await getDoc(ref);
      if (snap.exists()) setRole(snap.data().role);
      else setRole('manager'); // 기본값(권한없음/manager)
    };
    fetchRole();
  }, [user]);

  // Firebase Auth 상태 구독
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return unsub;
  }, []);

  // 로그인/로그아웃 핸들러
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      setError('로그인 실패: ' + e.message);
    }
  };
  const handleLogout = async () => {
    await signOut(auth);
  };

  // 상태별 색상
  const statusColor = status => {
    if (status === '승인 대기') return 'bg-yellow-100 text-yellow-700';
    if (status === '승인 완료') return 'bg-green-100 text-green-700';
    if (status === '반려') return 'bg-red-100 text-red-600';
    if (status === '반납 완료') return 'bg-gray-100 text-gray-500';
    return 'bg-gray-50 text-gray-500';
  };

  // 관리자 인증
  const handleAuth = (e) => {
    e.preventDefault();
    if (pw === "1234") {
      setAuthed(true);
      setError("");
    } else {
      setError("비밀번호가 올바르지 않습니다.");
    }
  };

  // 상세 모달 열기/닫기
  const openDetail = (rental) => {
    setDetailRental(rental);
    setDetailOpen(true);
    setShowLogTab(false);
    setEditMode(false);
  };
  const closeDetail = () => {
    setDetailOpen(false);
    setDetailRental(null);
    setEditMode(false);
    setShowLogTab(false);
  };

  // 수정/삭제
  const startEdit = () => {
    setEditPeriod(detailRental?.period || "");
    setEditStatus(detailRental?.status || "");
    setEditMode(true);
  };
  const cancelEdit = () => setEditMode(false);
  const saveEdit = () => {
    if (!detailRental) return;
    const update = {};
    if (editStatus && editStatus !== detailRental.status) update.status = editStatus;
    if (editPeriod && editPeriod !== detailRental.period) update.period = editPeriod;
    if (Object.keys(update).length > 0) {
      onUpdateStatus(detailRental.id, update);
      setToast({ open: true, message: "수정 완료", icon: "✏️" });
    }
    setEditMode(false);
    closeDetail();
  };
  const handleDelete = () => {
    if (!detailRental) return;
    if (window.confirm("정말 삭제하시겠습니까?")) {
      onUpdateStatus(detailRental.id, "__DELETE__");
      closeDetail();
      setToast({ open: true, message: "삭제 완료", icon: "🗑️" });
    }
  };

  // 상태 변경시 토스트 피드백
  const handleStatus = (id, status) => {
    onUpdateStatus(id, status);
    let msg = '', icon = '✅';
    if (status === '승인 완료') msg = '승인 처리 완료';
    else if (status === '반려') { msg = '반려 처리 완료'; icon = '🚫'; }
    else if (status === '반납 완료') msg = '반납 처리 완료';
    setToast({ open: true, message: msg, icon });
  };

  // 필터링 및 정렬
  let filteredRentals = rentals.filter(r => {
    const keyword = search.trim().toLowerCase();
    const matchesKeyword =
      !keyword ||
      (r.name && r.name.toLowerCase().includes(keyword)) ||
      (r.item && r.item.toLowerCase().includes(keyword));
    const matchesStatus = !statusFilter || r.status === statusFilter;
    return matchesKeyword && matchesStatus;
  });
  filteredRentals = [...filteredRentals].sort((a, b) => {
    if (sortKey === 'date-desc') return b.id - a.id;
    if (sortKey === 'date-asc') return a.id - b.id;
    if (sortKey === 'status') return (a.status || '').localeCompare(b.status || '');
    return 0;
  });

  return (
    <main className="min-h-screen flex flex-col items-center py-4 sm:py-8 w-full max-w-screen-sm mx-auto px-1 sm:px-0 overflow-x-hidden" aria-label="관리자 페이지">
      <header className="mb-6 w-full sm:max-w-md flex flex-col items-center px-2 sm:px-0" role="banner">
        <div className="w-full flex items-center justify-between mb-2">
          <span className="text-3xl sm:text-4xl font-extrabold text-blue-700 tracking-tight drop-shadow">복지용품 대여</span>
          {/* 기존 네비게이션/메뉴 버튼 등 필요시 여기에 추가 */}
        </div>
  <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-700 mb-2 tracking-tight drop-shadow text-center">관리자 모드</h1>
        <nav className="flex gap-2 mt-2" aria-label="관리자 탭">
          <Button variant={tab==='stats'?'primary':'outline'} onClick={()=>setTab('stats')}>통계</Button>
          <Button variant={tab==='users'?'primary':'outline'} onClick={()=>setTab('users')}>사용자</Button>
          <Button variant={tab==='list'?'primary':'outline'} onClick={()=>setTab('list')}>대여목록</Button>
        </nav>
      </header>

      {tab === 'stats' && <AdminStats rentals={rentals} />}
      {tab === 'users' && <AdminUsers rentals={rentals} />}
      {tab === 'list' && (
  <Card className="w-full max-w-full sm:max-w-md mx-2 sm:mx-0 overflow-x-auto">
          {!user ? (
            <div className="flex flex-col gap-3 items-center py-12">
              <Button onClick={handleLogin} className="w-full sm:w-auto">Google 계정으로 관리자 로그인</Button>
              {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2 mb-4">
                <div className="flex gap-2 items-center justify-between">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100"
                      placeholder="신청자명, 물품명 검색..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      aria-label="대여내역 검색"
                    />
                    <select
                      className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100"
                      value={statusFilter}
                      onChange={e => setStatusFilter(e.target.value)}
                      aria-label="상태별 필터"
                    >
                      <option value="">전체 상태</option>
                      <option value="승인 대기">승인 대기</option>
                      <option value="승인 완료">승인 완료</option>
                      <option value="반려">반려</option>
                      <option value="반납 완료">반납 완료</option>
                    </select>
                    <select
                      className="border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-primary/50 dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100"
                      value={sortKey}
                      onChange={e => setSortKey(e.target.value)}
                      aria-label="정렬 기준"
                    >
                      <option value="date-desc">최신순</option>
                      <option value="date-asc">과거순</option>
                      <option value="status">상태순</option>
                    </select>
                  </div>
                  <div className="flex gap-2 items-center relative">
                    <button
                      className="relative text-xl px-2 py-1 focus:outline-none"
                      aria-label="알림 보기"
                      onClick={() => setNotifOpen(v => !v)}
                    >
                      <span>🔔</span>
                      {notifications.length > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{notifications.length}</span>
                      )}
                    </button>
                    {notifOpen && (
                      <div className="absolute right-0 top-8 w-64 bg-white dark:bg-zinc-900 border border-blue-100 dark:border-zinc-700 rounded-xl shadow-lg z-50 animate-fadeIn">
                        <div className="p-2 font-bold text-sm border-b border-blue-50 dark:border-zinc-800">내 알림</div>
                        <ul className="max-h-60 overflow-y-auto text-xs">
                          {notifications.length === 0 ? (
                            <li className="p-3 text-gray-400 text-center">알림 없음</li>
                          ) : notifications.map(n => (
                            <li key={n.id} className="p-2 border-b border-blue-50 dark:border-zinc-800 last:border-0">
                              <span>{n.message}</span>
                              <span className="block text-gray-400 mt-1">{n.date?.toDate?.().toLocaleString?.() || ''}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <span className="text-xs text-gray-500">{user.email}</span>
                    <Button variant="outline" className="text-xs px-2 py-1" onClick={handleLogout}>로그아웃</Button>
                  </div>
                </div>
              </div>
              {rentals.length === 0 ? (
                <div className="text-gray-400 text-center py-12 text-base sm:text-lg">신청 내역이 없습니다.</div>
              ) : filteredRentals.length === 0 ? (
                <div className="text-gray-400 text-center py-12 text-base sm:text-lg">검색/필터 결과가 없습니다.</div>
              ) : (
                <ul className="divide-y divide-blue-50 dark:divide-zinc-800">
                  {filteredRentals.map(rental => (
                    <li key={rental.id} className="py-3 px-2 flex flex-col gap-1 cursor-pointer hover:bg-blue-50 dark:hover:bg-zinc-800 rounded transition" onClick={() => openDetail(rental)}>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${statusColor(rental.status)}`}>{rental.status}</span>
                        <span className="font-semibold text-sm">{rental.item}</span>
                        <span className="text-xs text-gray-400 ml-auto">{rental.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>신청자: {rental.name || '-'}</span>
                        <span>연락처: {rental.phone || '-'}</span>
                        <span>기간: {rental.period}일</span>
                      </div>
                      {rental.status === '승인 대기' && (
                        <div className="flex gap-2 mt-2">
                          <Button className="text-xs" variant="accent" onClick={e => { e.stopPropagation(); handleStatus(rental.id, '승인 완료'); }}>승인</Button>
                          <Button className="text-xs" variant="primary" onClick={e => { e.stopPropagation(); handleStatus(rental.id, '반려'); }}>반려</Button>
                        </div>
                      )}
                      {rental.status === '승인 완료' && (
                        <div className="flex gap-2 mt-2">
                          <Button className="text-xs" variant="ghost" onClick={e => { e.stopPropagation(); handleStatus(rental.id, '반납 완료'); }}>반납 완료</Button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </Card>
      )}

      {/* 상세정보 모달 */}
  <Modal open={detailOpen} onClose={closeDetail} className="max-w-full w-full sm:max-w-md">
        <div className="px-2 sm:px-4 py-2 sm:py-4 flex flex-col gap-2 sm:gap-4 min-w-[220px]">
          <h3 className="text-lg sm:text-xl font-extrabold text-primary mb-1 sm:mb-2 text-center tracking-tight">대여 상세 정보</h3>
          <hr className="my-1 sm:my-2 border-blue-100 dark:border-zinc-700" />
          {detailRental ? (
            editMode ? (
              <>
                <div className="flex flex-col gap-1 text-sm">
                  <span><b>물품명:</b> {detailRental.item}</span>
                  <span><b>신청자:</b> {detailRental.name || '-'}</span>
                  <span><b>연락처:</b> {detailRental.phone || '-'}</span>
                  <span><b>신청일:</b> {detailRental.date}</span>
                  <label className="mt-2"><b>대여 기간:</b> <input type="number" min="1" max="30" value={editPeriod} onChange={e => setEditPeriod(e.target.value)} className="border rounded px-2 py-1 w-16 ml-1 dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100" /> 일</label>
                  <label className="mt-2"><b>상태:</b> <select value={editStatus} onChange={e => setEditStatus(e.target.value)} className="border rounded px-2 py-1 ml-1 dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100">
                    <option value="승인 대기">승인 대기</option>
                    <option value="승인 완료">승인 완료</option>
                    <option value="반려">반려</option>
                    <option value="반납 완료">반납 완료</option>
                  </select></label>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button className="w-full" variant="primary" onClick={saveEdit}>저장</Button>
                  <Button className="w-full" variant="outline" onClick={cancelEdit}>취소</Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-1 text-sm">
                  <span><b>물품명:</b> {detailRental.item}</span>
                  <span><b>신청자:</b> {detailRental.name || '-'}</span>
                  <span><b>연락처:</b> {detailRental.phone || '-'}</span>
                  <span><b>신청일:</b> {detailRental.date}</span>
                  <span><b>대여 기간:</b> {detailRental.period}일</span>
                  <span><b>상태:</b> {detailRental.status}</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button className="w-full" variant="primary" onClick={startEdit}>수정</Button>
                  {role === 'super' && (
                    <Button className="w-full" variant="outline" onClick={handleDelete}>삭제</Button>
                  )}
                  <Button className="w-full" onClick={() => setShowLogTab(v => !v)}>{showLogTab ? '상세정보' : '이력 보기'}</Button>
                  <Button className="w-full" onClick={closeDetail}>닫기</Button>
                </div>
                {showLogTab && (
                  <div className="mt-4 bg-gray-50 dark:bg-zinc-900 rounded-lg p-2 max-h-40 overflow-y-auto border border-blue-50 dark:border-zinc-800">
                    <div className="font-bold text-xs mb-2 text-blue-700 dark:text-blue-200">변경 이력</div>
                    <ul className="text-xs space-y-1">
                      {logs.filter(l => l.rentalId === detailRental.id).map(l => (
                        <li key={l.id} className="flex flex-col gap-0.5">
                          <span className="font-semibold">[{l.action}] <span className="text-gray-500">{l.date.slice(0,16).replace('T',' ')}</span></span>
                          <span className="text-gray-600 dark:text-gray-300">{JSON.stringify(l.detail)}</span>
                        </li>
                      ))}
                      {logs.filter(l => l.rentalId === detailRental.id).length === 0 && (
                        <li className="text-gray-400">이력 없음</li>
                      )}
                    </ul>
                  </div>
                )}
              </>
            )
          ) : null}
        </div>
      </Modal>

      <Toast open={toast.open} message={toast.message} icon={toast.icon} onClose={() => setToast({ ...toast, open: false })} />
      <footer className="mt-8 text-gray-400 text-xs" role="contentinfo">© 2025 시군구 복지용품 대여 서비스</footer>
    </main>
  );
}

export default AdminPage;


