import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations/translations';
import { Card } from '../components/ui/card';
import { Heart, Sparkles, Calendar, Coffee, Truck } from 'lucide-react';

const Platform = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const appIcons = {
    'care': Heart,
    'beauty': Sparkles,
    'act': Calendar,
    'pass': Coffee,
    'go': Truck
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.platform.title}</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">{t.platform.subtitle}</p>
        </div>
      </section>

      {/* Apps Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.platformApps.map((app) => {
              const Icon = appIcons[app.id] || Sparkles;
              return (
                <Card key={app.id} className="p-8 border-purple-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2" style={{ backgroundColor: '#eeedf4' }}>
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mb-6 overflow-hidden">
                    {app.id === 'go' ? (
                      <img 
                        src="/coresy-go-icon.png" 
                        alt="CoreSY Go Icon" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Icon className="w-10 h-10 text-purple-600" />
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{app.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{app.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Platform;
