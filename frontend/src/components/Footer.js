import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Facebook, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  const services = [
    { path: '/services/software-development', label: t.servicesList[0].title },
    { path: '/services/ai-automation', label: t.servicesList[1].title },
    { path: '/services/cloud-infrastructure', label: t.servicesList[2].title },
    { path: '/services/cybersecurity', label: t.servicesList[3].title },
    { path: '/services/digital-transformation', label: t.servicesList[4].title },
    { path: '/services/data-analytics', label: t.servicesList[5].title },
    { path: '/services/platform-solutions', label: t.servicesList[6].title }
  ];

  const companyLinks = [
    { path: '/about', label: t.nav.about },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: t.nav.contact }
  ];

  const socialLinks = [
    { 
      name: 'X', 
      icon: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      url: '#' 
    },
    { name: 'Facebook', icon: Facebook, url: '#' },
    { name: 'LinkedIn', icon: Linkedin, url: '#' },
    { name: 'Instagram', icon: Instagram, url: '#' },
    { 
      name: 'TikTok', 
      icon: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
        </svg>
      ),
      url: '#' 
    }
  ];

  const platformLinks = [
    { path: '/coresy-platform', label: 'CoreSY Go' },
    { path: '/coresy-platform', label: 'CoreSY Pass' },
    { path: '/coresy-platform', label: 'CoreSY Care' },
    { path: '/coresy-platform', label: 'CoreSY Beauty' },
    { path: '/coresy-platform', label: 'CoreSY Act' }
  ];

  const legalLinks = [
    { path: '/privacy', label: t.nav.privacy },
    { path: '/terms', label: t.nav.terms },
    { path: '/disclaimer', label: isRTL ? 'إخلاء المسؤولية' : 'Disclaimer' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/20 border-t border-gray-200">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand - Left Side */}
          <div>
            <Link to="/" className="flex items-center group inline-block">
              <img 
                src="/logo-new.png" 
                alt="CoreSY Hub Logo" 
                className="h-20 md:h-24 w-auto group-hover:opacity-90 transition-all duration-300 object-contain"
                style={{ maxWidth: '250px' }}
              />
            </Link>
          </div>

          {/* Services Column */}
          <div>
            <Link to="/services" className="inline-block mb-4">
              <h3 className="text-lg font-semibold hover:opacity-80 transition-opacity cursor-pointer" style={{ color: '#5423c2' }}>
                {t.services.title}
              </h3>
            </Link>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-sm text-gray-600 hover:text-purple-600 transition-colors block"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CoreSY Platform Column */}
          <div>
            <Link to="/coresy-platform" className="inline-block mb-4">
              <h3 className="text-lg font-semibold hover:opacity-80 transition-opacity cursor-pointer" style={{ color: '#5423c2' }}>
                {isRTL ? 'منصة CoreSY' : 'CoreSY Platform'}
              </h3>
            </Link>
            <ul className="space-y-2">
              {platformLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 hover:text-purple-600 transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: '#5423c2' }}>
              {isRTL ? 'الشركة' : 'Company'}
            </h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-600 hover:text-purple-600 transition-colors block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us - Right Side */}
          <div>
            <h3 className="text-lg font-semibold mb-4" style={{ color: '#5423c2' }}>
              {t.footer.followUs}
            </h3>
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ 
                      backgroundColor: '#d5cde4',
                      color: '#5423c2'
                    }}
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright - Left */}
          <p className="text-sm text-gray-600">
            © 2025 CoreSY Hub. {isRTL ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.
          </p>

          {/* Legal Links - Right */}
          <div className="flex flex-wrap gap-2 text-sm text-gray-600">
            {legalLinks.map((link, index) => (
              <React.Fragment key={link.path}>
                <Link
                  to={link.path}
                  className="hover:text-purple-600 transition-colors"
                >
                  {link.label}
                </Link>
                {index < legalLinks.length - 1 && (
                  <span className="text-gray-400">|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;