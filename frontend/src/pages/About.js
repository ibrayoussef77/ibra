import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { CheckCircle2, Mail } from 'lucide-react';

const About = () => {
  const { language } = useLanguage();
  const isRTL = language === 'ar';

  // Lightbulb Icon
  const LightbulbIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.87-3.13-7-7-7zm2 13H10v-1h4v1zm0-2h-4v-.92c0-.31-.15-.6-.4-.78C8.46 10.47 7 9.77 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 .77-1.46 1.47-2.6 2.3-.25.18-.4.47-.4.78v.92z" fill="#5423c2"/>
    </svg>
  );

  // Target/Vision Icon
  const VisionIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="#5423c2"/>
      <circle cx="12" cy="12" r="5" fill="#5423c2" opacity="0.3"/>
      <circle cx="12" cy="12" r="2" fill="#5423c2"/>
    </svg>
  );

  // Rocket Icon
  const RocketIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5c-2.16 2.16-2.5 5.22-2.5 7.5 0 1.45.49 3.03 1.5 4.5L9 19h6l-2-4.5c1.01-1.47 1.5-3.05 1.5-4.5 0-2.28-.34-5.34-2.5-7.5zM9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1z" fill="#5423c2"/>
      <circle cx="12" cy="8" r="1.5" fill="#fff"/>
    </svg>
  );

  // Award/Star Icon
  const AwardIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z" fill="#5423c2"/>
    </svg>
  );

  const content = {
    ar: {
      title: 'من نحن',
      intro: 'CoreSY Hub هي شركة سورية رائدة تتخذ من اللاذقية مقراً لها، تقدم أحدث تقنيات الذكاء الاصطناعي والخدمات الرقمية المبتكرة لتبسيط حياة الناس وتعزيز كفاءة الشركات والمؤسسات السورية. من خلال حلولنا التقنية، نُمكّن المجتمع السوري من الاستفادة من التحول الرقمي وتحقيق نمط حياة أذكى وأسهل، مع التركيز على الابتكار والجودة في كل ما نقدمه.',
      visionTitle: 'رؤيتنا',
      vision: 'نهدف إلى تحديث الحياة في سوريا من خلال دمج أحدث التقنيات الرقمية والذكاء الاصطناعي، وتسهيل الحياة اليومية وتعزيز أداء الشركات والمؤسسات. نطمح لبناء بيئة تقنية مبتكرة تدعم التحول الرقمي المستدام وتمكّن المجتمع السوري من الاستفادة الكاملة من الفرص الرقمية الحديثة.',
      missionTitle: 'مهمتنا',
      mission: 'تمكين المجتمع السوري والشركات المحلية من الوصول إلى أحدث الحلول التقنية والذكاء الاصطناعي بكفاءة وسهولة، من خلال خدمات مبتكرة تعزز الإنتاجية والتجربة الرقمية والتنافسية في السوق، مع التركيز على الجودة والشفافية.',
      whyUsTitle: 'لماذا نحن؟',
      whyUs: 'في CoreSY Hub، نتميز بتحويل الأفكار إلى حلول رقمية عملية وذكية. نقدم أسعاراً تنافسية باستخدام أحدث التقنيات والخدمات المبتكرة لضمان أفضل النتائج. فريقنا المحترف موزع على عدة قارات، يراقب التحديثات والتطورات في الوقت الفعلي للحفاظ على خدماتنا في الطليعة. نقدم حلولاً مخصصة تناسب كل عميل، مع تجارب سلسة وأداء موثوق ودعم مستمر، مما يجعلنا شركاءك في التحول الرقمي المستدام وتحقيق الكفاءة والإنتاجية.',
      valuesTitle: 'قيمنا',
      values: [
        'الابتكار والتطوير المستمر',
        'النزاهة والشفافية',
        'التركيز على العميل وتجربة المستخدم',
        'الجودة العالية والكفاءة',
        'التعاون والعمل الجماعي'
      ],
      ctaTitle: 'هل تريد التعاون معنا؟',
      cta: 'تواصل معنا اليوم عبر نموذج الاتصال أو البريد الإلكتروني الرسمي info@coresyhub.com لبدء رحلتك نحو التحول الرقمي مع CoreSY Hub.',
      ctaButton: 'تواصل معنا'
    },
    en: {
      title: 'About Us',
      intro: 'CoreSY Hub is a leading Syrian company based in Latakia, introducing cutting-edge AI technologies and innovative digital services to simplify people\'s lives and enhance the efficiency of Syrian companies and institutions. Through our tech solutions, we empower the Syrian community to benefit from digital transformation and achieve a smarter, easier lifestyle, with a focus on innovation and quality in everything we provide.',
      visionTitle: 'Our Vision',
      vision: 'We aim to modernize life in Syria by integrating the latest digital technologies and AI, facilitating daily life and boosting the performance of companies and institutions. We aspire to build an innovative tech environment that supports sustainable digital transformation and enables the Syrian community to fully leverage modern digital opportunities.',
      missionTitle: 'Our Mission',
      mission: 'Empowering the Syrian community and local companies to access the latest tech solutions and AI efficiently and easily, through innovative services that enhance productivity, digital experience, and competitiveness in the market, with a focus on quality and transparency.',
      whyUsTitle: 'Why Us?',
      whyUs: 'At CoreSY Hub, we excel at turning ideas into practical and smart digital solutions. We offer competitive pricing using the latest technologies and innovative services to ensure the best results. Our professional team is distributed across multiple continents, monitoring updates and developments in real-time to keep our services at the forefront. We provide customized solutions tailored to each client, with smooth experiences, reliable performance, and continuous support, making us your partners in sustainable digital transformation and achieving efficiency and productivity.',
      valuesTitle: 'Our Values',
      values: [
        'Innovation and continuous development',
        'Integrity and transparency',
        'Customer focus and user experience',
        'High quality and efficiency',
        'Collaboration and teamwork'
      ],
      ctaTitle: 'Want to collaborate with us?',
      cta: 'Contact us today via our contact form or the official email info@coresyhub.com to start your journey towards digital transformation with CoreSY Hub.',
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
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#f5f6f8' }}>
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                <LightbulbIcon />
              </div>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">{t.intro}</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Vision */}
            <Card className="p-8 border-purple-100 hover:shadow-xl transition-shadow" style={{ backgroundColor: '#eeedf4' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                  <VisionIcon />
                </div>
                <h2 className="text-2xl font-bold" style={{ color: '#5423c2' }}>{t.visionTitle}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{t.vision}</p>
            </Card>

            {/* Mission */}
            <Card className="p-8 border-purple-100 hover:shadow-xl transition-shadow" style={{ backgroundColor: '#eeedf4' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                  <RocketIcon />
                </div>
                <h2 className="text-2xl font-bold" style={{ color: '#5423c2' }}>{t.missionTitle}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">{t.mission}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 md:p-12 border-purple-100" style={{ backgroundColor: '#f5f6f8' }}>
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                  <AwardIcon />
                </div>
                <h2 className="text-3xl font-bold" style={{ color: '#5423c2' }}>{t.whyUsTitle}</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">{t.whyUs}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: '#eeedf4' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: '#5423c2' }}>
              {t.valuesTitle}
            </h2>
            
            <div className="space-y-4">
              {t.values.map((value, index) => (
                <Card key={index} className="p-6 border-purple-100 hover:shadow-lg transition-all duration-300" style={{ backgroundColor: '#eeedf4' }}>
                  <div className="flex items-center gap-4">
                    <CheckCircle2 className="w-7 h-7 flex-shrink-0" style={{ color: '#5423c2' }} />
                    <p className="text-lg text-gray-700">{value}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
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

export default About;