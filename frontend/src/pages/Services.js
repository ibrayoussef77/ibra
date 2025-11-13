import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { ArrowRight, Code, Brain, Cloud, Shield, TrendingUp, BarChart3, Package } from 'lucide-react';

const Services = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  const serviceIcons = {
    'software-development': Code,
    'ai-automation': Brain,
    'cloud-infrastructure': Cloud,
    'cybersecurity': Shield,
    'digital-transformation': TrendingUp,
    'data-analytics': BarChart3,
    'platform-solutions': Package
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.services.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.services.intro}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.servicesList.map((service) => {
              const Icon = serviceIcons[service.id] || Code;
              return (
                <Link key={service.id} to={`/services/${service.id}`}>
                  <Card className="p-8 h-full border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group" style={{ backgroundColor: '#eeedf4' }}>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{service.desc}</p>
                    <div className="flex items-center gap-2 text-purple-600 font-medium">
                      <span>{t.services.learnMore}</span>
                      <ArrowRight className={`w-5 h-5 group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
