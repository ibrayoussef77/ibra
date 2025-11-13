import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Users, Mail, Briefcase } from 'lucide-react';

const Careers = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <Users className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.careers.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.careers.subtitle}</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Description */}
            <Card className="p-8 md:p-12 border-purple-100 mb-12" style={{ backgroundColor: '#eeedf4' }}>
              <p className="text-lg text-gray-700 leading-relaxed text-center">
                {t.careers.desc}
              </p>
            </Card>

            {/* CV Submission */}
            <Card className="p-8 md:p-12 bg-gradient-to-br from-purple-600 to-blue-600 text-center">
              <Mail className="w-16 h-16 text-white mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">{t.careers.sendCV}</h2>
              <a 
                href="mailto:careers@coresyhub.com"
                className="inline-block"
              >
                <Button size="lg" variant="secondary" className="text-purple-600 hover:opacity-90" style={{ backgroundColor: '#eeedf4' }}>
                  careers@coresyhub.com
                  <Mail className="w-5 h-5" />
                </Button>
              </a>
            </Card>

            {/* Positions Section */}
            <div className="mt-12 text-center">
              <Card className="p-8 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
                <Briefcase className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-4">{t.careers.positions}</h3>
                <p className="text-gray-600">
                  {language === 'ar' 
                    ? 'سيتم تحديث الوظائف المتاحة قريباً. تابعنا على وسائل التواصل الاجتماعي لمعرفة آخر الفرص الوظيفية.'
                    : 'Available positions will be updated soon. Follow us on social media to learn about the latest job opportunities.'
                  }
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
