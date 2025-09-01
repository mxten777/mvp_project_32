
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navigation() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen((v) => !v);
  const handleMenuClose = () => setMenuOpen(false);

  return (
    <nav className="w-full bg-white shadow fixed top-0 left-0 z-50">
      <div className="max-w-md mx-auto flex items-center justify-between px-4 py-2 relative">
        <Link to="/" className="text-blue-700 font-bold text-lg tracking-tight" onClick={handleMenuClose}>복지대여</Link>
        {/* 데스크탑 메뉴 */}
        <div className="hidden sm:flex gap-2">
          <Link to="/" className={`px-3 py-1 rounded ${pathname === '/' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>대여목록</Link>
          <Link to="/history" className={`px-3 py-1 rounded ${pathname === '/history' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>내 대여내역</Link>
          <Link to="/admin" className={`px-3 py-1 rounded ${pathname === '/admin' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}>관리자</Link>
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
        {/* 모바일 메뉴 드롭다운 */}
        {menuOpen && (
          <div className="absolute top-12 right-2 w-40 bg-white border border-blue-100 rounded-xl shadow-lg flex flex-col py-2 z-50 animate-fadeIn">
            <Link to="/" className={`px-4 py-2 rounded ${pathname === '/' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`} onClick={handleMenuClose}>대여목록</Link>
            <Link to="/history" className={`px-4 py-2 rounded ${pathname === '/history' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`} onClick={handleMenuClose}>내 대여내역</Link>
            <Link to="/admin" className={`px-4 py-2 rounded ${pathname === '/admin' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`} onClick={handleMenuClose}>관리자</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navigation;