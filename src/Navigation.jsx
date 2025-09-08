
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation() {
  // 다크모드 상태 관리
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen((v) => !v);
  const handleMenuClose = () => setMenuOpen(false);

  return (
    <nav className="w-full bg-white dark:bg-zinc-900 shadow fixed top-0 left-0 z-50 transition-colors duration-300">
      <div className="max-w-screen-lg mx-auto flex items-center justify-between px-4 py-2 relative">
        <div className="flex-1 flex items-center">
          <Link to="/" className="text-blue-700 font-extrabold text-2xl sm:text-3xl tracking-tight whitespace-nowrap" onClick={handleMenuClose}>복지용품 대여</Link>
        </div>
        {/* 데스크탑 메뉴 */}
        <div className="hidden sm:flex gap-4 items-center ml-8">
          <Link to="/" className={`px-3 py-1 rounded ${pathname === '/' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`}>대여목록</Link>
          <Link to="/history" className={`px-3 py-1 rounded ${pathname === '/history' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`}>내 대여내역</Link>
          <Link to="/admin" className={`px-3 py-1 rounded ${pathname === '/admin' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-600 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`}>관리자</Link>
          <button
            className="ml-3 px-2 py-1 rounded transition-colors duration-200 text-xl focus:outline-none focus:ring-2 focus:ring-blue-300 dark:bg-zinc-800 dark:text-yellow-300 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:hover:bg-zinc-700"
            aria-label="다크모드 토글"
            onClick={() => setDark(d => !d)}
            title={dark ? '라이트 모드' : '다크 모드'}
          >
            {dark ? '🌙' : '☀️'}
          </button>
        </div>
        {/* 모바일 햄버거 버튼 */}
        <button
          className="sm:hidden flex items-center px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="메뉴 열기"
          onClick={handleMenuToggle}
        >
          <svg className="w-7 h-7 text-blue-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {/* 모바일 메뉴 드롭다운 + 다크모드 토글 */}
        {menuOpen && (
          <div className="absolute top-12 right-2 w-44 bg-white dark:bg-zinc-900 border border-blue-100 rounded-xl shadow-lg flex flex-col py-2 z-50 animate-fadeIn">
            <Link to="/" className={`px-4 py-2 rounded ${pathname === '/' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`} onClick={handleMenuClose}>대여목록</Link>
            <Link to="/history" className={`px-4 py-2 rounded ${pathname === '/history' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`} onClick={handleMenuClose}>내 대여내역</Link>
            <Link to="/admin" className={`px-4 py-2 rounded ${pathname === '/admin' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-100' : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'}`} onClick={handleMenuClose}>관리자</Link>
            <button
              className="mt-2 px-2 py-1 rounded transition-colors duration-200 text-xl focus:outline-none focus:ring-2 focus:ring-blue-300 dark:bg-zinc-800 dark:text-yellow-300 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:hover:bg-zinc-700"
              aria-label="다크모드 토글"
              onClick={() => setDark(d => !d)}
              title={dark ? '라이트 모드' : '다크 모드'}
            >
              {dark ? '🌙' : '☀️'}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;