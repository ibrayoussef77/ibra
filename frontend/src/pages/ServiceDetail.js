import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, CheckCircle2, Code, Brain, Cloud, Shield, TrendingUp, BarChart3, Package } from 'lucide-react';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  const service = t.servicesList.find(s => s.id === serviceId);

  const serviceIcons = {
    'software-development': Code,
    'ai-automation': Brain,
    'cloud-infrastructure': Cloud,
    'cybersecurity': Shield,
    'digital-transformation': TrendingUp,
    'data-analytics': BarChart3,
    'platform-solutions': Package
  };

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {isRTL ? 'الخدمة غير موجودة' : 'Service Not Found'}
          </h1>
          <Link to="/services">
            <Button variant="outline">
              <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              {isRTL ? 'العودة إلى الخدمات' : 'Back to Services'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = serviceIcons[service.id] || Code;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4">
          <Link to="/services" className="inline-flex items-center gap-2 text-white hover:text-purple-100 mb-8 transition-colors">
            <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            <span>{isRTL ? 'العودة إلى الخدمات' : 'Back to Services'}</span>
          </Link>
          
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              <Icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{service.title}</h1>
              <p className="text-xl text-purple-100">{service.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Description */}
            <Card className="p-8 md:p-12 border-purple-100 mb-8" style={{ backgroundColor: '#eeedf4' }}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'نظرة عامة' : 'Overview'}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">{service.longDesc}</p>
            </Card>

            {/* Features */}
            <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'المميزات الرئيسية' : 'Key Features'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* CTA */}
            <div className="mt-12 text-center">
              <Link to="/contact">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                  {isRTL ? 'اتصل بنا اليوم' : 'Contact Us Today'}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
