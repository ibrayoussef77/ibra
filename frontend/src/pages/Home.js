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
          <div className="absolute w-96 h-96 rounded-full opacity-20 animate-pulse" style={{
            background: 'radial-gradient(circle, #bbadd4 0%, transparent 70%)',
            top: '10%',
            left: '5%',
            animation: 'float 20s ease-in-out infinite'
          }}></div>
          <div className="absolute w-64 h-64 rounded-full opacity-20 animate-pulse" style={{
            background: 'radial-gradient(circle, #d5cde4 0%, transparent 70%)',
            bottom: '15%',
            right: '10%',
            animation: 'float 15s ease-in-out infinite reverse'
          }}></div>
          
          {/* Data Flow Animation */}
          <svg className="absolute inset-0 w-full h-full opacity-10" style={{ animation: 'pulse 8s ease-in-out infinite' }}>
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bbadd4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#d5cde4" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {/* Latakia center point */}
            <circle cx="30%" cy="50%" r="8" fill="#bbadd4" opacity="0.8">
              <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite" />
            </circle>
            {/* Syrian cities connections */}
            <line x1="30%" y1="50%" x2="40%" y2="35%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2s" repeatCount="indefinite" />
            </line>
            <line x1="30%" y1="50%" x2="45%" y2="50%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2s" repeatCount="indefinite" />
            </line>
            <line x1="30%" y1="50%" x2="35%" y2="65%" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="5,5">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="2s" repeatCount="indefinite" />
            </line>
            {/* Global connections */}
            <line x1="45%" y1="50%" x2="70%" y2="40%" stroke="url(#lineGradient)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3s" repeatCount="indefinite" />
            </line>
            <line x1="45%" y1="50%" x2="75%" y2="60%" stroke="url(#lineGradient)" strokeWidth="1.5" strokeDasharray="5,5" opacity="0.6">
              <animate attributeName="stroke-dashoffset" from="0" to="10" dur="3s" repeatCount="indefinite" />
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
                  text={isRTL ? 'حيث تتحول الأفكار إلى واقع' : 'Where ideas take shape'}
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
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('contact-section')}
                  className="text-white px-8 hover:scale-105 transition-transform"
                  style={{ backgroundColor: '#bbadd4' }}
                >
                  <Mail className="w-5 h-5" />
                  {isRTL ? 'تواصل معنا' : 'Contact Us'}
                </Button>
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

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-purple-100">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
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

      {/* Platform Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.platform.title}</h2>
            <p className="text-lg text-gray-600">{t.platform.subtitle}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
            {t.platformApps.map((app) => (
              <Card key={app.id} className="p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-purple-100">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{app.name}</h3>
                <p className="text-sm text-gray-600">{app.desc.substring(0, 60)}...</p>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/platform">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                {t.platform.title}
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