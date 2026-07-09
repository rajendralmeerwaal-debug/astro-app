import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Sparkles, Gem, BookOpen, Flame, 
  ChevronDown, ArrowRight, Home, Briefcase, CheckCircle
} from 'lucide-react';
import { ActiveViewType, LanguageType } from '../types';

interface ServicesRibbonProps {
  language: LanguageType;
  isDark: boolean;
  onViewChange: (view: ActiveViewType) => void;
}

interface ServiceItem {
  id: string;
  titleEn: string;
  titleHi: string;
  icon: React.ReactNode;
  imageUrl: string;
  featuresEn: string[];
  featuresHi: string[];
  subServicesEn: string[];
  subServicesHi: string[];
  targetView: ActiveViewType;
  ctaEn: string;
  ctaHi: string;
}

export default function ServicesRibbon({ language, isDark, onViewChange }: ServicesRibbonProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const services: ServiceItem[] = [
    {
      id: 'kundli_matching',
      titleEn: 'Kundli Matching',
      titleHi: 'कुंडली मिलान',
      icon: <Compass className="w-3.5 h-3.5 text-rose-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        '36 Gunas Ashtakoota matching',
        'Manglik dosha compatibility check',
        'Detailed emotional & wealth harmony'
      ],
      featuresHi: [
        '३६ गुण अष्टकूट मिलान विश्लेषण',
        'सटीक मांगलिक दोष अनुकूलता जांच',
        'विस्तृत भावनात्मक एवं आर्थिक सामंजस्य'
      ],
      subServicesEn: [
        'Ashtakoota 36 Guna Score',
        'Manglik Dosha Remedies',
        'Nadi & Bhakoot Dosha Cut',
        'In-laws Relationship Harmony'
      ],
      subServicesHi: [
        'अष्टकूट ३६ गुण मिलान गणना',
        'मंगल दोष परिहार एवं वैदिक उपाय',
        'नाड़ी और भकूट दोष शांति निवारण',
        'ससुराल एवं पारिवारिक तालमेल रिपोर्ट'
      ],
      targetView: 'kundli',
      ctaEn: 'Match Birth Charts',
      ctaHi: 'कुंडली मिलान करें'
    },
    {
      id: 'vastu_shastra',
      titleEn: 'Vastu Shastra',
      titleHi: 'वास्तु शास्त्र',
      icon: <Home className="w-3.5 h-3.5 text-emerald-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        'Directional energy audit for home',
        'Business office wealth placement',
        'No-demolition Vastu remedies'
      ],
      featuresHi: [
        'घर के लिए दिशात्मक ऊर्जा ऑडिट',
        'व्यापारिक प्रतिष्ठान एवं तिजोरी स्थापना',
        'बिना तोड़-फोड़ के सरल वास्तु उपाय'
      ],
      subServicesEn: [
        'Residential Home Layout Audit',
        'Commercial Office Energy Vastu',
        'Main Door & Kitchen Positioning',
        'Elemental Color & Metal Remediation'
      ],
      subServicesHi: [
        'आवासीय गृह एवं भूखंड वास्तु नक्शा',
        'व्यापारिक कार्यालय एवं शोरूम एनर्जी ऑडिट',
        'मुख्य द्वार, रसोईघर एवं ईशान कोण शोधन',
        'बिना तोड़-फोड़ रंग एवं धातु वास्तु उपाय'
      ],
      targetView: 'appointment',
      ctaEn: 'Book Vastu Consult',
      ctaHi: 'वास्तु परामर्श लें'
    },
    {
      id: 'gemstones',
      titleEn: 'Remedial Gemstones',
      titleHi: 'सिद्ध रत्न उपाय',
      icon: <Gem className="w-3.5 h-3.5 text-amber-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        'Pure unheated Ceylon Yellow Sapphires',
        'Certified Colombian Emeralds (Panna)',
        'Energized with Vedic planetary mantras'
      ],
      featuresHi: [
        'शुद्ध प्राकृतिक बिना गर्म किया पुखराज',
        'प्रमाणित उच्च गुणवत्ता कोलंबियन पन्ना',
        'वैदिक ग्रहों के बीज मंत्रों द्वारा सिद्ध'
      ],
      subServicesEn: [
        'Ceylon Yellow Sapphire (Pukhraj)',
        'Colombian Emerald (Panna)',
        'Burmese Natural Ruby (Manikya)',
        'Vedic Energization & Pran-Pratishtha'
      ],
      subServicesHi: [
        'सिल्लोन प्राकृतिक पीला पुखराज',
        'प्रमाणित शुद्ध कोलंबियन पन्ना',
        'बर्मी प्राकृतिक गहरे लाल रंग का माणिक्य',
        'ग्रह-शांति वैदिक अभिमंत्रण सेवा'
      ],
      targetView: 'marketplace',
      ctaEn: 'Explore Gemstones',
      ctaHi: 'सिद्ध रत्न देखें'
    },
    {
      id: 'rudraksha',
      titleEn: 'Rudraksha Kavach',
      titleHi: 'रुद्राक्ष कवच',
      icon: <BookOpen className="w-3.5 h-3.5 text-orange-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        '100% Authentic Nepali Mukhi beads',
        'Shiva-Parvati sanctified protection',
        'Clears business and career obstacles'
      ],
      featuresHi: [
        '१००% असली नेपाल मूल के मुखी दाने',
        'शिव-पार्वती प्राण-प्रतिष्ठित सुरक्षा चक्र',
        'व्यापार और नौकरी के कष्टों का निवारण'
      ],
      subServicesEn: [
        '1-Mukhi Surya Tejas Kavach',
        'Gauri-Shankar Marriage Shield',
        '5-Mukhi Shiv Chanting Beads',
        'Nepali Siddha Mala (1 to 14 Mukhi)'
      ],
      subServicesHi: [
        'एक-मुखी नेपाली सूर्य तेज कवच',
        'गौरी-शंकर सुखद दांपत्य कवच',
        'पंच-मुखी सिद्ध शिव मंत्र जाप माला',
        'नेपाली महासिद्ध माला (१ से १४ मुखी)'
      ],
      targetView: 'marketplace',
      ctaEn: 'Buy Rudraksha',
      ctaHi: 'रुद्राक्ष कवच लें'
    },
    {
      id: 'career_wealth',
      titleEn: 'Career & Wealth',
      titleHi: 'व्यापार एवं धन वृद्धि',
      icon: <Briefcase className="w-3.5 h-3.5 text-cyan-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        'Business yoga activation periods',
        'Financial transit planetary forecast',
        'Wealth-enhancing yantras & timing'
      ],
      featuresHi: [
        'व्यापार वृद्धि राजयोग सक्रियता काल',
        'वित्तीय गोचर ग्रह-दशा भविष्यफल',
        'लक्ष्मी समृद्धि यंत्र एवं शुभ मुहूर्त'
      ],
      subServicesEn: [
        'Rajyoga Timing & Rise Forecast',
        'Jupiter-Venus Wealth Transits',
        'Business Name Numerology Correction',
        'Siddha Lakshmi Yantra Activation'
      ],
      subServicesHi: [
        'राजयोग उदय एवं भाग्योदय काल चक्र',
        'देवगुरु-शुक्र अनुकूल गोचर वित्तीय रिपोर्ट',
        'व्यापारिक संस्थान नाम अंकज्योतिष सुधार',
        'प्राण प्रतिष्ठित महालक्ष्मी श्री यंत्र'
      ],
      targetView: 'appointment',
      ctaEn: 'Consult Acharya',
      ctaHi: 'आचार्य संपर्क करें'
    },
    {
      id: 'pujas',
      titleEn: 'Divine Pujas',
      titleHi: 'विशेष शांति यज्ञ',
      icon: <Flame className="w-3.5 h-3.5 text-red-400" />,
      imageUrl: 'https://images.unsplash.com/photo-1545128485-c400e7702796?w=400&auto=format&fit=crop&q=80',
      featuresEn: [
        'Grah Shanti & Rahu-Ketu Nivaran',
        'Satyanarayan Katha & Pitra Shanti',
        'Performed by certified temple priests'
      ],
      featuresHi: [
        'ग्रह शांति एवं राहु-केतु दोष निवारण',
        'सत्यनारायण महापूजा एवं पितृ शांति',
        'काशी के विद्वान ब्राह्मणों द्वारा यज्ञ'
      ],
      subServicesEn: [
        'Rahu-Ketu Transit Peace Homam',
        'Maha Mrityunjaya Health Shield',
        'Sri Satyanarayan Vrat Katha',
        'Narayana Bali Pitra Dosha Shanti'
      ],
      subServicesHi: [
        'राहु-केतु महादशा शांति यज्ञ हवन',
        'महामृत्युंजय दीर्घायु रक्षा कवच',
        'श्री सत्यनारायण महाव्रत कथा',
        'नारायण बलि एवं पितृ दोष मोक्ष निवारण'
      ],
      targetView: 'appointment',
      ctaEn: 'Book Holy Havan',
      ctaHi: 'शांति यज्ञ बुक करें'
    }
  ];

  return (
    <div 
      id="services-ribbon-container" 
      className={`w-full text-xxs transition-colors duration-300 relative border-b ${
        isDark 
          ? 'bg-[#120E0A] border-amber-950/40 text-amber-100/90' 
          : 'bg-[#FAF6F0] border-amber-950/10 text-amber-950/90'
      }`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Ribbon Header List (Wraps on mobile to show all 6 options clearly) */}
        <div 
          id="services-ribbon-scroll" 
          className="flex flex-wrap md:flex-nowrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 py-3 select-none font-mono font-bold tracking-wider uppercase"
        >
          {services.map((svc) => (
            <div
              key={svc.id}
              id={`ribbon-item-${svc.id}`}
              onMouseEnter={() => setActiveDropdown(svc.id)}
              onClick={() => setActiveDropdown(activeDropdown === svc.id ? null : svc.id)}
              className="flex items-center gap-1.5 cursor-pointer hover:text-amber-500 transition-colors py-1 shrink-0 relative group"
            >
              {/* Picture/Icon element before service name */}
              <div className="w-5 h-5 rounded-lg overflow-hidden border border-amber-500/20 shrink-0 bg-black/10 flex items-center justify-center">
                <img 
                  src={svc.imageUrl} 
                  alt={svc.titleEn} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[9px] sm:text-[10px] md:text-xxs">
                {language === 'hi' ? svc.titleHi : svc.titleEn}
              </span>
              <ChevronDown className="w-3 h-3 text-amber-500/40 group-hover:text-amber-500 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Dropdown Panel */}
      <AnimatePresence>
        {activeDropdown && (() => {
          const svc = services.find(s => s.id === activeDropdown);
          if (!svc) return null;

          return (
            <motion.div
              id="services-ribbon-dropdown"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className={`absolute left-0 right-0 z-50 border-b shadow-2xl max-h-[80vh] overflow-y-auto transition-colors duration-300 ${
                isDark 
                  ? 'bg-[#18130E] border-amber-950/70 text-slate-200' 
                  : 'bg-white border-amber-950/15 text-amber-950 shadow-amber-900/10'
              }`}
            >
              <div className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start">
                
                {/* 1. Left Side: Illustrative Visual (col-span-3) */}
                <div className="md:col-span-3 h-36 rounded-2xl overflow-hidden relative shadow-md border border-amber-500/20">
                  <img 
                    src={svc.imageUrl} 
                    alt={svc.titleEn} 
                    className="w-full h-full object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                    <div className="p-1 bg-amber-600 rounded-lg text-white">
                      {svc.icon}
                    </div>
                    <span className="text-[11px] font-bold text-white font-serif uppercase tracking-widest">
                      {language === 'hi' ? svc.titleHi : svc.titleEn}
                    </span>
                  </div>
                </div>

                {/* 2. Mid Side: Key Features Bullet List (col-span-4) */}
                <div className="md:col-span-4 space-y-3">
                  <h5 className="text-[10px] md:text-[11px] font-mono tracking-widest font-extrabold uppercase text-amber-600 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    {language === 'hi' ? 'विशेष सेवाएं एवं प्रभाव' : 'Key Divine Highlights'}
                  </h5>
                  <ul className="space-y-2">
                    {(language === 'hi' ? svc.featuresHi : svc.featuresEn).map((f, i) => (
                      <li key={i} className="text-xxs md:text-xs flex items-start gap-2 font-light leading-relaxed">
                        <span className="text-amber-500 mt-1">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Right Side: Multi-options Selection Sub-services (col-span-5) */}
                <div className="md:col-span-5 space-y-4">
                  <div className="space-y-2">
                    <h5 className="text-[10px] md:text-[11px] font-mono tracking-widest font-extrabold uppercase text-amber-600">
                      {language === 'hi' ? 'उपलब्ध विशेष वैदिक विकल्प' : 'Available Vedic Sub-options'}
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(language === 'hi' ? svc.subServicesHi : svc.subServicesEn).map((subSvc, i) => (
                        <div 
                          key={i} 
                          onClick={() => {
                            onViewChange(svc.targetView);
                            setActiveDropdown(null);
                          }}
                          className={`p-2 rounded-xl border text-[10px] md:text-xxs flex items-center gap-1.5 cursor-pointer transition-all duration-200 ${
                            isDark 
                              ? 'bg-slate-950/40 hover:bg-amber-950/20 border-amber-950/30 hover:border-amber-500/40 text-amber-100/90' 
                              : 'bg-amber-50/50 hover:bg-amber-50 border-amber-950/5 hover:border-amber-600/30 text-amber-950/90'
                          }`}
                        >
                          <CheckCircle className="w-3 h-3 text-amber-500 shrink-0" />
                          <span className="font-medium truncate">{subSvc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button placed inside the Right Column for cleaner visual balance */}
                  <div className="flex justify-start">
                    <button
                      id={`btn-ribbon-cta-${svc.id}`}
                      type="button"
                      onClick={() => {
                        onViewChange(svc.targetView);
                        setActiveDropdown(null);
                      }}
                      className="w-full px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-amber-600/10 flex items-center justify-center gap-2 cursor-pointer hover:translate-x-1"
                    >
                      <span>{language === 'hi' ? svc.ctaHi : svc.ctaEn}</span>
                      <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
