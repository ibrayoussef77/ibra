import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { ArrowRight, Code, Cloud, Shield, TrendingUp, Users, Lightbulb, Mail, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import TypewriterText from '../components/TypewriterText';

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';
  const [showSlogan, setShowSlogan] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [showMotivation, setShowMotivation] = useState(false);

  const features = [
    { icon: Code, title: isRTL ? 'تطوير متقدم' : 'Advanced Development' },
    { icon: Cloud, title: isRTL ? 'حلول سحابية' : 'Cloud Solutions' },
    { icon: Shield, title: isRTL ? 'أمان عالي' : 'High Security' },
    { icon: TrendingUp, title: isRTL ? 'نمو مستدام' : 'Sustainable Growth' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  React.useEffect(() => {
    setShowSlogan(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 25%, #0f3460 50%, #533483 75%, #5423c2 100%)'
      }}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Subtle gradient orbs */}
          <div className="absolute w-96 h-96 rounded-full opacity-10" style={{
            background: 'radial-gradient(circle, #bbadd4 0%, transparent 70%)',
            top: '10%',
            left: '5%',
            animation: 'float 20s ease-in-out infinite'
          }}></div>
          <div className="absolute w-64 h-64 rounded-full opacity-10" style={{
            background: 'radial-gradient(circle, #d5cde4 0%, transparent 70%)',
            bottom: '15%',
            right: '10%',
            animation: 'float 15s ease-in-out infinite reverse'
          }}></div>
          
          {/* Tech Network Visualization */}
          <svg className="absolute inset-0 w-full h-full opacity-15" style={{ animation: 'pulse 10s ease-in-out infinite' }}>
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bbadd4" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#d5cde4" stopOpacity="0.3" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            {/* Network nodes */}
            <circle cx="15%" cy="30%" r="4" fill="#bbadd4" opacity="0.6">
              <animate attributeName="opacity" values="0.4;0.8;0.4" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="30%" cy="50%" r="6" fill="#bbadd4" opacity="0.8">
              <animate attributeName="r" values="6;8;6" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="45%" cy="35%" r="4" fill="#d5cde4" opacity="0.6">
              <animate attributeName="opacity" values="0.4;0.8;0.4" dur="5s" repeatCount="indefinite" />
            </circle>
            <circle cx="60%" cy="55%" r="5" fill="#d5cde4" opacity="0.7">
              <animate attributeName="r" values="5;7;5" dur="4s" repeatCount="indefinite" />
            </circle>
            <circle cx="75%" cy="40%" r="4" fill="#eeedf4" opacity="0.6">
              <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="85%" cy="60%" r="4" fill="#eeedf4" opacity="0.5">
              <animate attributeName="opacity" values="0.3;0.7;0.3" dur="5s" repeatCount="indefinite" />
            </circle>
            
            {/* Connection lines */}
            <line x1="15%" y1="30%" x2="30%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="3s" repeatCount="indefinite" />
            </line>
            <line x1="30%" y1="50%" x2="45%" y2="35%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="3.5s" repeatCount="indefinite" />
            </line>
            <line x1="30%" y1="50%" x2="60%" y2="55%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="4s" repeatCount="indefinite" />
            </line>
            <line x1="45%" y1="35%" x2="60%" y2="55%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="3.8s" repeatCount="indefinite" />
            </line>
            <line x1="60%" y1="55%" x2="75%" y2="40%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="4.2s" repeatCount="indefinite" />
            </line>
            <line x1="75%" y1="40%" x2="85%" y2="60%" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="4,4" filter="url(#glow)">
              <animate attributeName="stroke-dashoffset" from="0" to="8" dur="3.6s" repeatCount="indefinite" />
            </line>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Company Name */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight" style={{ fontFamily: "'Inter', 'Cairo', sans-serif" }}>
              CoreSY Hub
            </h1>
            
            {/* Slogan with Typewriter */}
            {showSlogan && (
              <div className="text-2xl md:text-4xl font-semibold mb-6" style={{ color: '#d5cde4' }}>
                <TypewriterText 
                  text={isRTL ? 'حيث الأفكار تتحول إلى واقع' : 'Where ideas take shape'}
                  delay={40}
                  onComplete={() => setShowDescription(true)}
                />
              </div>
            )}
            
            {/* Description with Typewriter */}
            {showDescription && (
              <div className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8">
                <TypewriterText 
                  text={isRTL 
                    ? 'نجمع بين الإبداع والتكنولوجيا لصياغة حلول رقمية ذكية تبسط الحياة اليومية وتمكّن نمو الأعمال في سوريا وخارجها.'
                    : 'We combine creativity and technology to craft intelligent digital solutions that simplify daily life and empower business growth in Syria and beyond.'}
                  delay={25}
                  showCursor={false}
                  onComplete={() => setShowButtons(true)}
                />
              </div>
            )}

            {/* Motivational Text - Above Buttons */}
            {showButtons && (
              <div className="pb-6 animate-fade-in">
                <p className="text-xl md:text-2xl font-semibold text-white/90">
                  {isRTL ? 'هل أنت جاهز للتحول الرقمي؟' : 'Are you ready for digital transformation?'}
                </p>
              </div>
            )}

            {/* CTA Buttons */}
            {showButtons && (
              <div className="flex flex-wrap gap-4 justify-center animate-fade-in" style={{ animationDelay: '300ms' }}>
                <Link to="/contact">
                  <Button 
                    size="lg" 
                    className="text-white px-8 hover:scale-105 transition-transform"
                    style={{ backgroundColor: '#bbadd4' }}
                  >
                    <Mail className="w-5 h-5" />
                    {isRTL ? 'تواصل معنا' : 'Contact Us'}
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('services-section')}
                  variant="outline"
                  className="border-2 text-white hover:bg-white/10 px-8 hover:scale-105 transition-transform"
                  style={{ borderColor: '#d5cde4' }}
                >
                  <Zap className="w-5 h-5" />
                  {isRTL ? 'اكتشف خدماتنا' : 'Explore Our Services'}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services-section" className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#5423c2' }}>{t.services.title}</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">{t.services.intro}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 max-w-7xl mx-auto">
            {t.servicesList.map((service, index) => (
              <Link key={service.id} to={`/services/${service.id}`}>
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white" style={{ borderColor: '#d5cde4' }}>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#5423c2' }}>{service.title}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="flex items-center gap-2 font-medium text-sm" style={{ color: '#bbadd4' }}>
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/services">
              <Button size="lg" className="text-white hover:opacity-90" style={{ backgroundColor: '#bbadd4' }}>
                {t.services.title}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact-section" className="py-20" style={{ background: 'linear-gradient(135deg, #5423c2 0%, #533483 50%, #bbadd4 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <Users className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {isRTL ? 'هل أنت جاهز للتحول الرقمي؟' : 'Ready for Digital Transformation?'}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {isRTL ? 'انضم إلى مئات الشركات التي اختارت CoreSY Hub لتحقيق نجاحها الرقمي' : 'Join hundreds of companies that chose CoreSY Hub for their digital success'}
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white hover:bg-gray-100" style={{ color: '#5423c2' }}>
              {t.nav.contact}
              <Mail className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;