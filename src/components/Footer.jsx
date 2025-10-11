import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    service: {
      title: '서비스',
      links: [
        { name: '서비스 소개', to: '/about' },
        { name: '이용 안내', to: '/guide' },
        { name: '자주 묻는 질문', to: '/faq' },
        { name: '공지사항', to: '/notices' }
      ]
    },
    support: {
      title: '고객지원',
      links: [
        { name: '문의하기', to: '/contact' },
        { name: '원격지원', to: '/remote-support' },
        { name: '사용법 안내', to: '/manual' },
        { name: '점검 일정', to: '/maintenance' }
      ]
    },
    policy: {
      title: '정책 및 약관',
      links: [
        { name: '개인정보처리방침', to: '/privacy' },
        { name: '이용약관', to: '/terms' },
        { name: '접근성 정책', to: '/accessibility' },
        { name: '정보공개', to: '/disclosure' }
      ]
    }
  };

  const socialLinks = [
    { name: '홈페이지', icon: '🌐', url: 'https://example.gov.kr' },
    { name: '블로그', icon: '📝', url: 'https://blog.example.gov.kr' },
    { name: '유튜브', icon: '📺', url: 'https://youtube.com/@example' },
    { name: '카카오톡', icon: '💬', url: 'https://pf.kakao.com/example' }
  ];

  return (
    <footer className="bg-neutral-900 text-neutral-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Organization Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white mb-4">
                복지용품 대여 서비스
              </h3>
              <p className="text-neutral-400 leading-relaxed mb-4">
                시군구가 제공하는 복지용품 대여 서비스는 거동이 불편한 주민들의
                일상생활을 지원하고 더 나은 삶의 질을 제공합니다.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-primary-400">📍</span>
                <span>서울특별시 중구 세종대로 110 (시청 2층)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-primary-400">📞</span>
                <span>1588-0000 (평일 09:00-18:00)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-primary-400">📧</span>
                <span>welfare@example.gov.kr</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-primary-400">📠</span>
                <span>02-123-4567</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="text-lg font-semibold text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="text-neutral-400 hover:text-primary-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Links */}
        <div className="border-t border-neutral-800 pt-8 mb-8">
          <h4 className="text-lg font-semibold text-white mb-4">
            관련 사이트
          </h4>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
                aria-label={`${social.name} 새 창에서 열기`}
              >
                <span className="text-lg">{social.icon}</span>
                <span className="text-sm">{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Emergency & Important Numbers */}
        <div className="bg-red-900/20 border border-red-800/30 rounded-xl p-6 mb-8">
          <h4 className="text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
            🚨 응급상황 연락처
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">119</div>
              <div className="text-sm text-red-300">화재·응급의료</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">112</div>
              <div className="text-sm text-red-300">경찰신고</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">1588-0000</div>
              <div className="text-sm text-red-300">복지용품 응급상황</div>
            </div>
          </div>
        </div>

        {/* Accessibility Statement */}
        <div className="bg-primary-900/20 border border-primary-800/30 rounded-xl p-6 mb-8">
          <h4 className="text-lg font-semibold text-primary-400 mb-3">
            ♿ 웹 접근성 준수
          </h4>
          <p className="text-sm text-neutral-400 leading-relaxed">
            이 웹사이트는 웹 접근성 지침(WCAG 2.1 AA)을 준수하여 제작되었습니다.
            모든 사용자가 동등하게 정보에 접근할 수 있도록 최선을 다하고 있습니다.
            접근성 관련 문의사항이 있으시면 <a href="mailto:accessibility@example.gov.kr" className="text-primary-400 underline">accessibility@example.gov.kr</a>로 연락해주세요.
          </p>
        </div>

        {/* Copyright & Legal */}
        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-sm text-neutral-500">
              <p className="mb-2">
                © {currentYear} 시군구청. All rights reserved.
              </p>
              <p>
                이 사이트의 모든 내용은 저작권법에 의해 보호받습니다.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <Link 
                to="/privacy" 
                className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
              >
                개인정보처리방침
              </Link>
              <Link 
                to="/terms" 
                className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
              >
                이용약관
              </Link>
              <Link 
                to="/accessibility" 
                className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900 rounded"
              >
                접근성정책
              </Link>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="border-t border-neutral-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-center">
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="text-green-400">✅</span>
              <span>웹 접근성 인증마크</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="text-blue-400">🛡️</span>
              <span>개인정보보호 우수사이트</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="text-purple-400">🏆</span>
              <span>공공기관 서비스 품질 인증</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;