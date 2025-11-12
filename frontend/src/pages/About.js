import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Target, Eye, Compass, Sparkles } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.about.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.about.companyDesc}</p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-gray-50 to-purple-50/30 border-purple-100">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{t.about.companyTitle}</h2>
                <p className="text-lg text-gray-700 leading-relaxed">{t.about.companyDesc}</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <Card className="p-8 bg-white border-purple-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-7 h-7 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t.about.visionTitle}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{t.about.vision}</p>
            </Card>

            {/* Mission */}
            <Card className="p-8 bg-white border-purple-100 hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
                  <Target className="w-7 h-7 text-purple-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{t.about.missionTitle}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{t.about.mission}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Compass className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{t.about.valuesTitle}</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.values.map((value, index) => (
              <Card key={index} className="p-6 bg-gradient-to-br from-white to-purple-50/20 border-purple-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-bold text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t.about.faqTitle}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {isRTL ? 'إجابات شاملة على الأسئلة الأكثر شيوعاً حول خدماتنا وعملياتنا' : 'Comprehensive answers to the most common questions about our services and processes'}
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto space-y-12">
            {t.faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                {/* Category Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-1 h-8 rounded-full" style={{ backgroundColor: '#5423c2' }}></div>
                    <h3 className="text-2xl font-bold" style={{ color: '#5423c2' }}>
                      {category.category}
                    </h3>
                  </div>
                  <div className="h-px bg-gradient-to-r from-purple-200 to-transparent"></div>
                </div>
                
                {/* Questions in Category */}
                <Accordion type="single" collapsible className="space-y-3">
                  {category.questions.map((item, qIndex) => (
                    <AccordionItem 
                      key={`${categoryIndex}-${qIndex}`} 
                      value={`item-${categoryIndex}-${qIndex}`} 
                      className="bg-white border border-purple-100 rounded-lg px-6 hover:border-purple-300 transition-colors"
                      style={{ backgroundColor: '#f5f6f8' }}
                    >
                      <AccordionTrigger className="text-base md:text-lg font-semibold text-gray-900 hover:no-underline">
                        <span className="flex items-start gap-3 text-left">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mt-1" style={{ backgroundColor: '#5423c2' }}>
                            {qIndex + 1}
                          </span>
                          <span className="hover:text-purple-600 transition-colors">{item.q}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 leading-relaxed pt-2 pb-4" style={{ marginLeft: isRTL ? '0' : '36px', marginRight: isRTL ? '36px' : '0' }}>
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;