import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/ui/card';
import { AlertTriangle } from 'lucide-react';

const Disclaimer = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  const content = {
    ar: {
      title: 'إخلاء المسؤولية',
      items: [
        'المعلومات المقدمة على هذا الموقع هي لأغراض إعلامية عامة فقط.',
        'بينما نسعى للحفاظ على دقة وحداثة المعلومات، لا نقدم أي ضمانات أو تعهدات من أي نوع، صريحة أو ضمنية، حول اكتمال أو دقة أو موثوقية أو ملاءمة أو توفر الموقع أو المعلومات أو المنتجات أو الخدمات أو الرسومات ذات الصلة الواردة في الموقع لأي غرض.',
        'أي اعتماد تضعه على هذه المعلومات يكون على مسؤوليتك الخاصة تمامًا.',
        'CoreSY Hub لن تكون مسؤولة عن أي خسارة أو ضرر بما في ذلك، على سبيل المثال لا الحصر، الخسارة غير المباشرة أو التبعية، أو أي خسارة أو ضرر ينشأ عن فقدان البيانات أو الأرباح الناشئة عن أو فيما يتعلق باستخدام هذا الموقع.',
        'من خلال هذا الموقع، يمكنك الوصول إلى مواقع أخرى ليست تحت سيطرة CoreSY Hub. ليس لدينا أي سيطرة على طبيعة ومحتوى وتوفر تلك المواقع.',
        'قد يتم تحديث أو تغيير محتوى هذا الموقع في أي وقت دون إشعار مسبق.'
      ]
    },
    en: {
      title: 'Disclaimer',
      items: [
        'The information provided on this website is for general informational purposes only.',
        'While we strive to keep the information accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website for any purpose.',
        'Any reliance you place on such information is strictly at your own risk.',
        'CoreSY Hub will not be liable for any loss or damage including, without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.',
        'Through this website, you may be able to access other websites which are not under the control of CoreSY Hub. We have no control over the nature, content, and availability of those sites.',
        'The content of this website may be updated or changed at any time without prior notice.'
      ]
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <AlertTriangle className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.title}</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
              <div className="space-y-6">
                {t.items.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-purple-600 font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Disclaimer;
