import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Mail, Send } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { toast } = useToast();
  const isRTL = language === 'ar';
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    service: '',
    otherService: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const services = {
    ar: [
      { value: 'software-development', label: 'تطوير البرمجيات' },
      { value: 'ai-automation', label: 'الذكاء الاصطناعي والأتمتة' },
      { value: 'cloud-infrastructure', label: 'البنية السحابية' },
      { value: 'cybersecurity', label: 'الأمن السيبراني' },
      { value: 'digital-transformation', label: 'استشارات التحول الرقمي' },
      { value: 'data-analytics', label: 'تحليل البيانات والذكاء التجاري' },
      { value: 'platforms', label: 'المنصات' },
      { value: 'other', label: 'أخرى' }
    ],
    en: [
      { value: 'software-development', label: 'Software Development' },
      { value: 'ai-automation', label: 'AI & Automation' },
      { value: 'cloud-infrastructure', label: 'Cloud Infrastructure' },
      { value: 'cybersecurity', label: 'Cybersecurity' },
      { value: 'digital-transformation', label: 'Digital Transformation Consulting' },
      { value: 'data-analytics', label: 'Data Analytics & Business Intelligence' },
      { value: 'platforms', label: 'Platforms' },
      { value: 'other', label: 'Other' }
    ]
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleServiceChange = (value) => {
    setFormData({
      ...formData,
      service: value,
      otherService: value === 'other' ? formData.otherService : ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Mock submission - will be replaced with actual email sending in backend
    setTimeout(() => {
      toast({
        title: language === 'ar' ? 'تم الإرسال بنجاح' : 'Sent Successfully',
        description: language === 'ar' ? 'سنتواصل معك قريباً' : 'We will contact you soon'
      });
      setFormData({ name: '', email: '', subject: '', service: '', otherService: '', message: '' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.contact.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="p-8 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.name} <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full"
                    style={{ backgroundColor: '#f5f6f8' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.email} <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full"
                    style={{ backgroundColor: '#f5f6f8' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.subject}
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full"
                    style={{ backgroundColor: '#f5f6f8' }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {isRTL ? 'الخدمة' : 'Service'} <span className="text-red-500">*</span>
                  </label>
                  <Select value={formData.service} onValueChange={handleServiceChange} required>
                    <SelectTrigger className="w-full" style={{ backgroundColor: '#f5f6f8' }}>
                      <SelectValue placeholder={isRTL ? 'اختر الخدمة' : 'Select a service'} />
                    </SelectTrigger>
                    <SelectContent>
                      {services[language].map((service) => (
                        <SelectItem key={service.value} value={service.value}>
                          {service.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formData.service === 'other' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isRTL ? 'يرجى التحديد' : 'Please specify'} <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      name="otherService"
                      value={formData.otherService}
                      onChange={handleChange}
                      required
                      className="w-full"
                      style={{ backgroundColor: '#f5f6f8' }}
                      placeholder={isRTL ? 'اكتب الخدمة المطلوبة' : 'Enter the service you need'}
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.message} <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full"
                    style={{ backgroundColor: '#f5f6f8' }}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full text-white"
                  style={{ backgroundColor: '#5423c2' }}
                >
                  {loading ? (language === 'ar' ? 'جاري الإرسال...' : 'Sending...') : t.contact.send}
                  <Send className="w-5 h-5" />
                </Button>
              </form>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-8 border-purple-100" style={{ backgroundColor: '#eeedf4' }}>
                <h2 className="text-2xl font-bold mb-6" style={{ color: '#5423c2' }}>
                  {t.contact.info}
                </h2>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#d5cde4' }}>
                    <Mail className="w-6 h-6" style={{ color: '#5423c2' }} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </h3>
                    <a 
                      href="mailto:info@coresyhub.com" 
                      className="text-gray-600 hover:text-purple-600 transition-colors block"
                    >
                      info@coresyhub.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-purple-600 to-blue-600">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {language === 'ar' ? 'هل لديك مشروع؟' : 'Have a Project?'}
                </h3>
                <p className="text-purple-100 leading-relaxed">
                  {language === 'ar' 
                    ? 'نحن متحمسون للعمل معك. شاركنا تفاصيل مشروعك وسنتواصل معك قريباً لمناقشة كيف يمكننا مساعدتك.'
                    : 'We are excited to work with you. Share your project details and we will contact you soon to discuss how we can help you.'
                  }
                </p>
              </Card>

              <Card className="p-6 border-purple-200" style={{ backgroundColor: '#eeedf4' }}>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {isRTL 
                    ? 'نحن نحترم خصوصيتك. جميع المعلومات المقدمة ستبقى سرية وتستخدم فقط للرد على استفساراتك.'
                    : 'We respect your privacy. All information provided will remain confidential and used only to respond to your inquiries.'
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

export default Contact;
