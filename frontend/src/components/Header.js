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
    { path: '/faq', label: t.about.faqTitle },
    { path: '/coresy-platform', label: language === 'ar' ? 'منصة CoreSY' : 'CoreSY Platform' },
    { path: '/contact', label: t.nav.contact }
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b shadow-sm" style={{ backgroundColor: 'rgba(238, 237, 244, 0.95)', borderBottomColor: '#d5cde4' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 md:py-4">
          {/* Logo - Left */}
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo-new.png" 
              alt="CoreSY Hub Logo" 
              className="h-20 md:h-24 w-auto group-hover:opacity-90 transition-all duration-300 object-contain"
              style={{ maxWidth: '250px' }}
            />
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
              className="px-4 py-2 rounded-lg transition-all hover:bg-purple-50 border"
              style={{ borderColor: '#d5cde4', backgroundColor: '#f5f6f8' }}
            >
              <span className="text-sm font-medium" style={{ color: '#5423c2' }}>
                {language === 'ar' ? 'English' : 'Arabic'}
              </span>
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