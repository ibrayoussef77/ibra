import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { ArrowRight, Sparkles, Code, Cloud, Shield, TrendingUp, Users, Lightbulb } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  const features = [
    { icon: Code, title: isRTL ? 'تطوير متقدم' : 'Advanced Development' },
    { icon: Cloud, title: isRTL ? 'حلول سحابية' : 'Cloud Solutions' },
    { icon: Shield, title: isRTL ? 'أمان عالي' : 'High Security' },
    { icon: TrendingUp, title: isRTL ? 'نمو مستدام' : 'Sustainable Growth' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-white via-purple-50/30 to-blue-50/20 py-20 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Logo with accent image */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center shadow-lg">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_digital-hub-27/artifacts/794whwjy_accent1.png" 
                    alt="CoreSY Hub" 
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-purple-600 animate-pulse" />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              CoreSY Hub
            </h1>
            
            <p className="text-2xl md:text-3xl font-semibold text-purple-600">
              {t.hero.tagline}
            </p>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Link to="/about">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                  {t.nav.about}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8">
                  {t.nav.services}
                </Button>
              </Link>
              <Link to="/platform">
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8">
                  {t.nav.platform}
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 px-8">
                  {t.nav.contact}
                </Button>
              </Link>
            </div>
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
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.services.title}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.services.intro}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {t.servicesList.slice(0, 6).map((service, index) => (
              <Link key={service.id} to={`/services/${service.id}`}>
                <Card className="p-6 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-purple-100 bg-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="flex items-center gap-2 text-purple-600 font-medium text-sm">
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/services">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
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
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <Users className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            {isRTL ? 'هل أنت جاهز للتحول الرقمي؟' : 'Ready for Digital Transformation?'}
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            {isRTL ? 'انضم إلى مئات الشركات التي اختارت CoreSY Hub لتحقيق نجاحها الرقمي' : 'Join hundreds of companies that chose CoreSY Hub for their digital success'}
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-gray-100">
              {t.nav.contact}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;