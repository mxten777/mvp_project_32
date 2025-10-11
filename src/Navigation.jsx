
import React, { useState, memo, useCallback } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "./hooks/useApp";

const Navigation = memo(() => {
  const { state, setTheme } = useApp();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = useCallback(() => setMenuOpen((v) => !v), []);
  const handleMenuClose = useCallback(() => setMenuOpen(false), []);
  
  const handleThemeToggle = useCallback(() => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  }, [state.theme, setTheme]);
  
  const isDark = state.theme === 'dark';

  return (
    <nav 
      className="w-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-b border-white/20 dark:border-zinc-800/50 fixed top-0 left-0 z-50 transition-all duration-300"
      role="navigation"
      aria-label="주요 네비게이션"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative">
        <div className="flex-1 flex items-center">
          <Link 
            to="/" 
            className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent font-extrabold text-2xl sm:text-3xl tracking-tight whitespace-nowrap hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-md" 
            onClick={handleMenuClose}
            aria-label="복지용품 대여 서비스 홈페이지로 이동"
          >
            복지용품 대여
          </Link>
        </div>
        
        {/* 데스크탑 메뉴 */}
        <div className="hidden sm:flex gap-2 items-center ml-8" role="menubar" aria-label="메인 메뉴">
          <Link 
            to="/" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/' 
                ? 'bg-primary-100 text-primary-700 shadow-lg dark:bg-primary-900/30 dark:text-primary-300' 
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            대여목록
          </Link>
          <Link 
            to="/about" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/about' 
                ? 'bg-primary-100 text-primary-700 shadow-lg dark:bg-primary-900/30 dark:text-primary-300' 
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/about' ? 'page' : undefined}
          >
            서비스소개
          </Link>
          <Link 
            to="/faq" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/faq' 
                ? 'bg-primary-100 text-primary-700 shadow-lg dark:bg-primary-900/30 dark:text-primary-300' 
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/faq' ? 'page' : undefined}
          >
            FAQ
          </Link>
          <Link 
            to="/history" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/history' 
                ? 'bg-primary-100 text-primary-700 shadow-lg dark:bg-primary-900/30 dark:text-primary-300' 
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/history' ? 'page' : undefined}
          >
            내 대여내역
          </Link>
          <Link 
            to="/admin" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/admin' 
                ? 'bg-primary-100 text-primary-700 shadow-lg dark:bg-primary-900/30 dark:text-primary-300' 
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/admin' ? 'page' : undefined}
          >
            관리자
          </Link>
          <Link 
            to="/dashboard" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname.startsWith('/dashboard') 
                ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 shadow-lg dark:bg-gradient-to-r dark:from-purple-900/30 dark:to-blue-900/30 dark:text-purple-300' 
                : 'text-neutral-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname.startsWith('/dashboard') ? 'page' : undefined}
          >
            🏆 대시보드
          </Link>
          <Link 
            to="/external-systems" 
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              pathname === '/external-systems' 
                ? 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 shadow-lg dark:bg-gradient-to-r dark:from-blue-900/30 dark:to-indigo-900/30 dark:text-blue-300' 
                : 'text-neutral-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 dark:text-neutral-300 dark:hover:bg-zinc-800'
            }`}
            role="menuitem"
            aria-current={pathname === '/external-systems' ? 'page' : undefined}
          >
            🔗 외부연동
          </Link>
          
          {/* Premium Dark Mode Toggle */}
          <button
            className="ml-4 p-3 rounded-xl transition-all duration-300 text-lg focus:outline-none focus:ring-4 focus:ring-primary-500/20 bg-gradient-to-r from-primary-50 to-secondary-50 hover:from-primary-100 hover:to-secondary-100 dark:from-zinc-800 dark:to-zinc-700 dark:hover:from-zinc-700 dark:hover:to-zinc-600 shadow-lg hover:shadow-xl"
            aria-label="다크모드 토글"
            onClick={handleThemeToggle}
            title={isDark ? '라이트 모드' : '다크 모드'}
          >
            {isDark ? '🌙' : '☀️'}
          </button>
        </div>
        {/* 모바일 햄버거 버튼 */}
        <button
          className="sm:hidden flex items-center px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-haspopup="true"
          onClick={handleMenuToggle}
        >
          <svg 
            className="w-7 h-7 text-primary-700 dark:text-primary-300" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        
        {/* 모바일 메뉴 드롭다운 + 다크모드 토글 */}
        {menuOpen && (
          <div 
            id="mobile-menu"
            className="absolute top-12 right-2 w-44 bg-white dark:bg-zinc-900 border border-primary-100 dark:border-zinc-700 rounded-xl shadow-lg flex flex-col py-2 z-50 animate-fadeIn"
            role="menu"
            aria-label="모바일 메뉴"
          >
            <Link 
              to="/" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/' 
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100' 
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/' ? 'page' : undefined}
            >
              대여목록
            </Link>
            <Link 
              to="/about" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/about' 
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100' 
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/about' ? 'page' : undefined}
            >
              서비스소개
            </Link>
            <Link 
              to="/faq" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/faq' 
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100' 
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/faq' ? 'page' : undefined}
            >
              FAQ
            </Link>
            <Link 
              to="/history" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/history' 
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100' 
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/history' ? 'page' : undefined}
            >
              내 대여내역
            </Link>
            <Link 
              to="/admin" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/admin' 
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-100' 
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/admin' ? 'page' : undefined}
            >
              관리자
            </Link>
            <Link 
              to="/dashboard" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname.startsWith('/dashboard') 
                  ? 'bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 dark:bg-gradient-to-r dark:from-purple-900 dark:to-blue-900 dark:text-purple-300' 
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname.startsWith('/dashboard') ? 'page' : undefined}
            >
              🏆 대시보드
            </Link>
            <Link 
              to="/external-systems" 
              className={`px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset ${
                pathname === '/external-systems' 
                  ? 'bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-700 dark:bg-gradient-to-r dark:from-blue-900 dark:to-indigo-900 dark:text-blue-300' 
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 dark:text-gray-200 dark:hover:bg-zinc-800'
              }`} 
              onClick={handleMenuClose}
              role="menuitem"
              aria-current={pathname === '/external-systems' ? 'page' : undefined}
            >
              🔗 외부연동
            </Link>
            <div className="border-t border-gray-200 dark:border-zinc-700 mt-2 pt-2">
              <button
                className="w-full mt-2 px-2 py-1 rounded transition-colors duration-200 text-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-inset dark:bg-zinc-800 dark:text-yellow-300 bg-primary-50 text-primary-700 hover:bg-primary-100 dark:hover:bg-zinc-700"
                aria-label={`다크모드 ${isDark ? '비활성화' : '활성화'}`}
                onClick={handleThemeToggle}
                role="menuitem"
              >
                <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span>
                <span className="ml-2 text-sm">
                  {isDark ? '다크 모드' : '라이트 모드'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
});

Navigation.displayName = 'Navigation';

export default Navigation;