import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Mail, Truck, Coffee, Heart, Sparkles, Calendar } from 'lucide-react';

const CoreSYPlatform = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Innovation Icon
  const InnovationIcon = () => (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2 13H10v-1h4v1zm0-2h-4v-.92c0-.31-.15-.6-.4-.78C8.46 10.47 7 9.77 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 .77-1.46 1.47-2.6 2.3-.25.18-.4.47-.4.78v.92z" fill="#5423c2"/>
    </svg>
  );

  // Map Icon
  const MapIcon = () => (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#5423c2"/>
    </svg>
  );

  // Business Icon
  const BusinessIcon = () => (
    <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" fill="#5423c2"/>
    </svg>
  );

  const content = {
    ar: {
      title: 'منصة CoreSY',
      intro: 'منصة CoreSY هي أول منصة شاملة ومجانية في سوريا، تجمع بين تطبيقات متخصصة متعددة لخدمة الأفراد والشركات. تهدف المنصة إلى تبسيط العمليات اليومية، وتعزيز تجربة المستخدم، وربط مختلف الخدمات الرقمية بسلاسة. من خلال الاستفادة من أحدث تقنيات الذكاء الاصطناعي والحلول الرقمية، توفر منصة CoreSY بيئة متكاملة تتيح للمستخدمين الوصول إلى الخدمات بسرعة وأمان وكفاءة، مع خيارات الدفع النقدي والإلكتروني. كما تسعى لتحديث نمط الحياة في سوريا، وجعل الخدمات اليومية أذكى وأسهل، مع التحديث المستمر للتطبيقات لمواكبة أحدث التطورات التقنية.',
      coverageTitle: 'أين تعمل المنصة',
      coverage: 'تستعد منصة CoreSY للانطلاق في سبع محافظات سورية: دمشق، حمص، حماة، اللاذقية، طرطوس، حلب، وإدلب. تهدف المنصة إلى تقديم خدمات رقمية متكاملة للأفراد والشركات، وستتوسع لتغطية جميع أنحاء البلاد مستقبلاً.',
      appsTitle: 'تطبيقاتنا',
      apps: [
        {
          name: 'CoreSY Go',
          desc: 'خدمة التوصيل للأفراد والشركات، مع ضمان تنفيذ الطلبات بسرعة وكفاءة مع خيارات الدفع النقدي والإلكتروني.',
          icon: Truck
        },
        {
          name: 'CoreSY Pass',
          desc: 'إدارة المطاعم والمقاهي والبارات، بما في ذلك الحجوزات والطلبات ومراقبة الأعمال، مع خيارات الدفع النقدي والإلكتروني.',
          icon: Coffee
        },
        {
          name: 'CoreSY Care',
          desc: 'حلول الرعاية الصحية والعافية، بما في ذلك تتبع المواعيد والخدمات الصحية الرقمية، مع خيارات الدفع النقدي والإلكتروني.',
          icon: Heart
        },
        {
          name: 'CoreSY Beauty',
          desc: 'إدارة صالونات التجميل وخدمات العناية الشخصية، مع الحجز وإدارة العملاء، ودعم المدفوعات النقدية والإلكترونية.',
          icon: Sparkles
        },
        {
          name: 'CoreSY Act',
          desc: 'إدارة الفعاليات والأنشطة، بما في ذلك التنظيم وتتبع الحضور وتحليل النتائج، مع خيارات الدفع النقدي والإلكتروني عند الاقتضاء.',
          icon: Calendar
        }
      ],
      appsNote: 'جميع التطبيقات مترابطة ضمن منصة واحدة، مما يوفر تجربة متكاملة وآمنة مع تحديثات مستمرة لضمان أفضل أداء وابتكار.',
      ctaTitle: 'هل أنت صاحب عمل جاهز للاستفادة من منصة CoreSY؟',
      cta: 'سجل الآن للحصول على تجربة رقمية متكاملة. للتسجيل أو الاستفسارات، يرجى النقر على "تواصل معنا" للتواصل مباشرة مع فريقنا.',
      ctaButton: 'تواصل معنا'
    },
    en: {
      title: 'CoreSY Platform',
      intro: 'CoreSY Platform is the first comprehensive and free platform in Syria, combining multiple specialized applications to serve both individuals and businesses. The platform aims to simplify daily operations, enhance user experience, and seamlessly connect different digital services. By leveraging the latest AI technologies and digital solutions, CoreSY Platform provides an integrated environment that allows users to access services quickly, securely, and efficiently, with options for cash and electronic payments. It also seeks to modernize the lifestyle in Syria, making daily services smarter and easier, while continuously updating applications to match the latest technological developments.',
      coverageTitle: 'Where the Platform Operates',
      coverage: 'CoreSY Platform is preparing to launch in seven Syrian governorates: Damascus, Homs, Hama, Latakia, Tartus, Aleppo, and Idlib. The platform aims to provide integrated digital services for individuals and businesses, and will expand to cover the entire country in the future.',
      appsTitle: 'Our Applications',
      apps: [
        {
          name: 'CoreSY Go',
          desc: 'Delivery service for individuals and businesses, ensuring fast and efficient order fulfillment with cash and electronic payment options.',
          icon: Truck
        },
        {
          name: 'CoreSY Pass',
          desc: 'Management of restaurants, cafes, and bars, including reservations, orders, and business monitoring, with cash and electronic payment options.',
          icon: Coffee
        },
        {
          name: 'CoreSY Care',
          desc: 'Healthcare and wellness solutions, including appointment tracking and digital health services, with cash and electronic payment options.',
          icon: Heart
        },
        {
          name: 'CoreSY Beauty',
          desc: 'Management of beauty salons and personal care services, with booking and customer management, supporting cash and electronic payments.',
          icon: Sparkles
        },
        {
          name: 'CoreSY Act',
          desc: 'Event and activity management, including organization, attendance tracking, and results analysis, with cash and electronic payment options where applicable.',
          icon: Calendar
        }
      ],
      appsNote: 'All applications are connected within a single platform, providing an integrated and secure experience with continuous updates to ensure top performance and innovation.',
      ctaTitle: 'Are you a business ready to benefit from CoreSY Platform?',
      cta: 'Register now for a fully integrated digital experience. For registration or inquiries, please click on "Contact Us" to be connected directly with our team.',
      ctaButton: 'Contact Us'
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            {isRTL ? 'المنصة الشاملة الأولى في سوريا' : 'The First Comprehensive Platform in Syria'}
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#f5f6f8' }}>
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                <InnovationIcon />
              </div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">{t.intro}</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Coverage Area */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                  <MapIcon />
                </div>
                <h2 className="text-3xl font-bold" style={{ color: '#5423c2' }}>{t.coverageTitle}</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">{t.coverage}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: '#5423c2' }}>
              {t.appsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
            {t.apps.map((app, index) => {
              const Icon = app.icon;
              return (
                <Card key={index} className="p-6 border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1" style={{ backgroundColor: '#f5f6f8' }}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden" style={{ backgroundColor: '#d5cde4' }}>
                      {app.name === 'CoreSY Go' ? (
                        <img 
                          src="/coresy-go-icon.png" 
                          alt="CoreSY Go Icon" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Icon className="w-7 h-7" style={{ color: '#5423c2' }} />
                      )}
                    </div>
                    <h3 className="text-xl font-bold" style={{ color: '#5423c2' }}>{app.name}</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{app.desc}</p>
                </Card>
              );
            })}
          </div>

          <Card className="p-6 max-w-5xl mx-auto border-purple-200" style={{ backgroundColor: '#eeedf4' }}>
            <p className="text-center text-gray-700 leading-relaxed font-medium">{t.appsNote}</p>
          </Card>
        </div>
      </section>

      {/* Business CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <BusinessIcon />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.ctaTitle}</h2>
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">{t.cta}</p>
            <Link to="/contact">
              <Button size="lg" className="hover:opacity-90" style={{ backgroundColor: '#eeedf4', color: '#5423c2' }}>
                {t.ctaButton}
                <Mail className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoreSYPlatform;
