import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/services', label: t.nav.services },
    { path: '/about', label: t.nav.about },
    { path: '/about#faq', label: t.about.faqTitle },
    { path: '/contact', label: t.nav.contact }
  ];

  // Syrian Flag SVG
  const SyrianFlag = () => (
    <svg className="w-5 h-4" viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg">
      <rect width="900" height="600" fill="#ce1126"/>
      <rect width="900" height="400" fill="#fff"/>
      <rect width="900" height="200" fill="#000"/>
      <g fill="#007a3d">
        <polygon points="200,300 250,200 300,300 250,250"/>
        <polygon points="600,300 650,200 700,300 650,250"/>
      </g>
    </svg>
  );

  // USA Flag SVG
  const USAFlag = () => (
    <svg className="w-5 h-4" viewBox="0 0 7410 3900" xmlns="http://www.w3.org/2000/svg">
      <rect width="7410" height="3900" fill="#b22234"/>
      <path d="M0,450H7410m0,600H0m0,600H7410m0,600H0m0,600H7410m0,600H0" stroke="#fff" strokeWidth="300"/>
      <rect width="2964" height="2100" fill="#3c3b6e"/>
    </svg>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b shadow-sm" style={{ borderBottomColor: '#d5cde4' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Left */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold group">
            <svg className="w-9 h-9" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 10C33.43 10 20 23.43 20 40c0 8.5 3.5 16.17 9.17 21.67v8.33c0 2.76 2.24 5 5 5h31.66c2.76 0 5-2.24 5-5v-8.33C76.5 56.17 80 48.5 80 40c0-16.57-13.43-30-30-30zm0 10c11.05 0 20 8.95 20 20s-8.95 20-20 20-20-8.95-20-20 8.95-20 20-20zM40 50c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm20 0c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" fill="#5423c2"/>
            </svg>
            <span style={{ color: '#5423c2' }} className="group-hover:opacity-80 transition-opacity hidden sm:inline">
              CoreSY Hub
            </span>
          </Link>

          {/* Center Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.path || 
                               (link.path.includes('#') && location.pathname === '/about' && location.hash === link.path.split('#')[1]);
              return (
                <React.Fragment key={link.path}>
                  <Link
                    to={link.path}
                    className={`px-4 py-2 text-sm font-medium transition-all rounded-lg ${
                      isActive
                        ? 'text-white'
                        : 'text-gray-700 hover:bg-purple-50'
                    }`}
                    style={isActive ? { backgroundColor: '#5423c2' } : {}}
                  >
                    {link.label}
                  </Link>
                  {index < navLinks.length - 1 && (
                    <span className="text-gray-300">|</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right Side - Language Switcher & Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:bg-purple-50 border"
              style={{ borderColor: '#d5cde4', backgroundColor: '#f5f6f8' }}
            >
              {language === 'ar' ? (
                <>
                  <USAFlag />
                  <span className="text-sm font-medium" style={{ color: '#5423c2' }}>EN</span>
                </>
              ) : (
                <>
                  <SyrianFlag />
                  <span className="text-sm font-medium" style={{ color: '#5423c2' }}>عربي</span>
                </>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: '#5423c2' }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t" style={{ borderTopColor: '#d5cde4', backgroundColor: '#f5f6f8' }}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-3 px-4 text-sm font-medium transition-colors rounded-lg mx-2 my-1 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-700 hover:bg-purple-50'
                  }`}
                  style={isActive ? { backgroundColor: '#5423c2' } : {}}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;