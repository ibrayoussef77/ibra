import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const FAQ = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.about.faqTitle}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            {isRTL ? 'إجابات شاملة على الأسئلة الأكثر شيوعاً حول خدماتنا وعملياتنا' : 'Comprehensive answers to the most common questions about our services and processes'}
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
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
                      className="border border-purple-100 rounded-lg px-6 hover:border-purple-300 transition-colors"
                      style={{ backgroundColor: '#eeedf4' }}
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

export default FAQ;
