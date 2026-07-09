import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Compass, ShieldCheck, Heart, Star, Users, PhoneCall, 
  Map, BookOpen, Sun, ChevronRight, HelpCircle, FileText
} from 'lucide-react';
import { LanguageType, ActiveViewType } from '../types';

interface DashboardProps {
  language: LanguageType;
  onNavigate: (view: ActiveViewType) => void;
  isDark?: boolean;
}

export default function Dashboard({ language, onNavigate, isDark = false }: DashboardProps) {
  
  const testimonials = [
    {
      name: "Ramesh Sharma",
      loc: "Jaipur, RJ",
      rating: 5,
      txtEn: "Acharya Shastri recommended a Ceylon Yellow Sapphire and the 7-Mukhi Rudraksha. Within 3 months, my career gridlocks resolved and my business doubled!",
      txtHi: "आचार्य जी ने मुझे पुखराज और ७ मुखी रुद्राक्ष धारण करने की सलाह दी। ३ महीने के भीतर मेरे व्यवसाय की सभी बाधाएं दूर हो गईं और मुनाफा दोगुना हो गया!"
    },
    {
      name: "Priyah Patel",
      loc: "Ahmedabad, GJ",
      rating: 5,
      txtEn: "The automated 60-page Kundli report is incredibly detailed and completely accurate! The planetary transit timelines helped me plan my startup perfectly.",
      txtHi: "स्वचालित ६०-पृष्ठीय कुंडली विवरण अत्यंत सटीक और ज्ञानवर्धक है। इसके गोचर भविष्यफलों ने मुझे अपने नए स्टार्टअप की योजना बनाने में बहुत मदद की।"
    }
  ];

  const servicesList = [
    {
      titleEn: "Vedic Vastu Consultancy",
      titleHi: "वैदिक गृह एवं कार्यालय वास्तु",
      descEn: "Scientific orientation and cosmic balancing rules for residential and industrial properties without demolition.",
      descHi: "बिना किसी तोड़-फोड़ के निवास और उद्योगों के लिए खगोलीय ऊर्जा का संतुलन और पूर्ण सुधार विधि।"
    },
    {
      titleEn: "Mahalaxmi Kuber Puja",
      titleHi: "महालक्ष्मी कुबेर धनवर्धक महायज्ञ",
      descEn: "Special remedial pujas conducted on auspicious planetary transits to trigger ultimate abundance and prosperity.",
      descHi: "शुभ ग्रह नक्षत्रों के संरेखण में आयोजित विशेष अनुष्ठान जो धन के नए स्रोतों को जाग्रत करते हैं।"
    },
    {
      titleEn: "Pitra & Rahu Dosha Shanti",
      titleHi: "पितृ एवं राहु-केतु पीड़ा निवारण",
      descEn: "Rituals to pacify ancestral karmic residues and alleviate sudden obstacles in career or relationship spheres.",
      descHi: "पारिवारिक संचित कष्टों का निवारण और करियर व विवाह में आ रही आकस्मिक रुकावटों का पूर्ण शमन।"
    }
  ];

  return (
    <div id="dashboard-view-main" className="space-y-12">
      
      {/* 1. Hero Section */}
      <section id="hero-banner" className={`relative rounded-3xl overflow-hidden border p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center gap-8 shadow-md transition-all duration-300 ${
        isDark ? 'bg-slate-900/60 border-white/10 text-slate-100' : 'bg-white/70 border-amber-950/10 text-amber-950'
      }`}>
        
        {/* Decorative background star circles */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Hero Left Content */}
        <div className="space-y-6 md:w-3/5 text-center md:text-left">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xxs font-mono uppercase tracking-[0.2em] border transition-colors ${
            isDark ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-amber-600/10 border-amber-600/20 text-amber-800'
          }`}>
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            {language === 'hi' ? 'भविष्यमुखी सुधार संस्करण २.०' : 'FUTURISTIC REFORMED PORTAL V2.0'}
          </div>

          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-light tracking-widest uppercase leading-tight transition-colors ${
            isDark ? 'text-slate-100' : 'text-amber-950'
          }`}>
            {language === 'hi' ? (
              <>प्राचीन <span className="font-bold text-amber-600">वैदिक ज्योतिष</span> का नया डिजिटल स्वरूप</>
            ) : (
              <>Ancient <span className="font-bold text-amber-600">Vedic Wisdom</span> Reformed for Future</>
            )}
          </h2>

          <p className={`text-xs sm:text-sm leading-relaxed max-w-lg font-light transition-colors ${
            isDark ? 'text-slate-300' : 'text-amber-950/70'
          }`}>
            {language === 'hi' 
              ? 'श्री हरिप्रिया ज्योतिष एवं अध्यात्म केंद्र में आपका स्वागत है। पराशर गणनाओं और आधुनिक तकनीक का यह अनूठा संगम आपको सटीक जन्मपत्री और सिद्ध उपचार प्रदान करता है।' 
              : 'Welcome to Shr Hari Priya Astrology & Jyotish Kendra. Connect your natal birth details with high-end automated celestial math and explore authentic healing remedies.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start pt-2">
            <button
              id="hero-generate-kundli-btn"
              type="button"
              onClick={() => onNavigate('kundli')}
              className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xl"
            >
              <FileText className="w-4.5 h-4.5" />
              <span>{language === 'hi' ? 'निशुल्क कुंडली बनाएं' : 'Generate Free Kundli'}</span>
            </button>

            <button
              id="hero-book-cons-btn"
              type="button"
              onClick={() => onNavigate('appointment')}
              className={`w-full sm:w-auto px-8 py-4 bg-transparent border font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer rounded-xl ${
                isDark 
                  ? 'border-amber-500/30 text-amber-400 hover:bg-amber-500/10 hover:text-amber-300' 
                  : 'border-amber-600/30 text-amber-700 hover:bg-amber-600/10 hover:text-amber-900'
              }`}
            >
              <PhoneCall className="w-4.5 h-4.5" />
              <span>{language === 'hi' ? 'आचार्य शास्त्री संपर्क' : 'Book Direct Consultation'}</span>
            </button>
          </div>
        </div>

        {/* Hero Right Visual Emblem - Orbiting Navagraha around Om (Tilted Cosmic Orbits same as image!) */}
        <div id="navagraha-orrery-container" className="md:w-2/5 flex justify-center items-center relative py-12 md:py-0 select-none">
          
          {/* Custom CSS Style Injection for the exact elliptical planetary orbits and 3D counter-scales */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes cosmo-orbit-cw {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes cosmo-counter-orbit-cw {
              0% { transform: rotate(0deg) scaleY(2.2) rotate(16deg); }
              100% { transform: rotate(-360deg) scaleY(2.2) rotate(16deg); }
            }
            @keyframes cosmo-star-pulse {
              0%, 100% { opacity: 0.4; transform: scale(0.9) rotate(0deg); }
              50% { opacity: 1; transform: scale(1.1) rotate(4deg); }
            }
            @keyframes cosmo-om-spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes cosmo-om-pulse {
              0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(244,63,94,0.6)); }
              50% { transform: scale(1.1); filter: drop-shadow(0 0 32px rgba(244,63,94,0.9)); }
            }
            .cosmo-om-pulse-glow {
              animation: cosmo-om-pulse 3.5s ease-in-out infinite;
            }
            .cosmo-stage-glow-dark {
              box-shadow: none;
            }
            .cosmo-stage-glow-light {
              box-shadow: none;
            }
          `}} />

          {/* 3D Cosmic Celestial System - Fully Transparent, Blends seamlessly with background, larger sizes */}
          <div className="relative w-80 h-80 sm:w-[480px] sm:h-[480px] md:w-[600px] md:h-[600px] flex items-center justify-center transition-all duration-300 bg-transparent border-0 shadow-none overflow-visible">
            
            {/* Deep Space Starfield & Cosmic Nebulae (same as image background!) */}
            <div className={`absolute inset-0 bg-[size:16px_16px] opacity-45 pointer-events-none rounded-full ${
              isDark 
                ? 'bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.18)_1px,_transparent_1px)]' 
                : 'bg-[radial-gradient(ellipse_at_center,_rgba(120,53,4,0.14)_1px,_transparent_1px)]'
            }`} />
            
            <div className={`absolute top-4 left-4 w-52 h-52 rounded-full blur-[60px] pointer-events-none ${isDark ? 'bg-blue-500/10' : 'bg-amber-500/10'}`} />
            <div className={`absolute bottom-6 right-2 w-64 h-64 rounded-full blur-[80px] pointer-events-none ${isDark ? 'bg-indigo-500/10' : 'bg-orange-500/10'}`} />
            <div className={`absolute top-1/4 right-8 w-40 h-40 rounded-full blur-[50px] pointer-events-none ${isDark ? 'bg-rose-500/5' : 'bg-amber-600/5'}`} />

            {/* Glowing Space Dust Rings in Background (Simulating Milky Way dust lane in image) */}
            <div className={`absolute w-[620px] h-[220px] rounded-full border rotate-[-16deg] scale-y-[0.45] pointer-events-none bg-gradient-to-r from-transparent to-transparent blur-[2px] ${
              isDark ? 'border-slate-700/20 via-indigo-950/25' : 'border-amber-900/10 via-amber-800/15'
            }`} />

            {/* Center Un-skewed Om Symbol (Floats upright in center, styled with exact image gradient & pulsing divine energy) */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              <div className="flex flex-col items-center justify-center cosmo-om-pulse-glow">
                <span className="text-6xl md:text-7xl font-sans font-black bg-gradient-to-b from-[#fcd34d] via-[#f43f5e] to-[#c084fc] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(244,63,94,0.7)] select-none tracking-normal">
                  ॐ
                </span>
              </div>
            </div>

            {/* Golden Shining Flare Star in Bottom Right Corner (exactly same as image!) */}
            <div className="absolute bottom-4 right-4 flex items-center justify-center pointer-events-none z-15 animate-[cosmo-star-pulse_5s_infinite_ease-in-out]">
              {/* Inner glowing core */}
              <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_12px_#ffffff,0_0_24px_#f59e0b]" />
              {/* Horizontal ray */}
              <div className="absolute w-16 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent" />
              {/* Vertical ray */}
              <div className="absolute h-16 w-[1.5px] bg-gradient-to-b from-transparent via-white to-transparent" />
              {/* Diagonal soft glow */}
              <div className="absolute w-10 h-10 bg-amber-500/15 rounded-full blur-[4px]" />
            </div>

            {/* Orbit System Container: Tilted 3D plane same as image angle! */}
            <div 
              className="absolute w-full h-full flex items-center justify-center scale-[0.55] xs:scale-[0.65] sm:scale-[0.8] md:scale-[0.9] lg:scale-100 transition-transform origin-center overflow-visible"
              style={{ transform: 'rotate(-16deg) scaleY(0.45)', transformStyle: 'preserve-3d' }}
            >
              
              {/* ==================== ORBIT 1: Surya (Fiery Sun) ==================== */}
              <div className={`absolute w-[120px] h-[120px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/30 shadow-[0_0_10px_rgba(34,211,238,0.15)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[120px] h-[120px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 18s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 18s linear infinite' }}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-300 shadow-[0_0_28px_rgba(249,115,22,0.9),0_0_12px_rgba(220,38,38,0.9)] border-2 border-amber-300 animate-pulse flex items-center justify-center">
                    <span className="text-[13px] text-white font-black drop-shadow-sm">☀</span>
                  </div>
                  <span className="absolute bottom-15 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    SURYA
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 2: Chandra (Moon / Pearl White-Blue) ==================== */}
              <div className={`absolute w-[170px] h-[170px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/30 shadow-[0_0_10px_rgba(34,211,238,0.15)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[170px] h-[170px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 24s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 24s linear infinite' }}
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-slate-100 via-sky-200 to-indigo-900 shadow-[0_0_16px_rgba(224,242,254,0.75)] border border-sky-200/40 flex items-center justify-center">
                    <span className="text-[11px] text-slate-800 font-bold">☽</span>
                  </div>
                  <span className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    CHANDRA
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 3: Budh (Mercury - Emerald Aqua) ==================== */}
              <div className={`absolute w-[220px] h-[220px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[220px] h-[220px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 30s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 30s linear infinite' }}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-950 shadow-[0_0_15px_rgba(20,184,166,0.65)] border border-teal-300/40 flex items-center justify-center">
                    <span className="text-[10px] text-white font-bold">☿</span>
                  </div>
                  <span className="absolute bottom-11 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    BUDH
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 4: Shukra (Venus - Luminous Yellow) ==================== */}
              <div className={`absolute w-[270px] h-[270px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[270px] h-[270px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 36s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 36s linear infinite' }}
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-yellow-100 via-amber-400 to-orange-600 shadow-[0_0_18px_rgba(245,158,11,0.75)] border border-amber-300/40 flex items-center justify-center">
                    <span className="text-[11px] text-amber-950 font-bold">♀</span>
                  </div>
                  <span className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    SHUKRA
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 5: Mangal (Mars - Crimson Copper) ==================== */}
              <div className={`absolute w-[320px] h-[320px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.15)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[320px] h-[320px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 42s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 42s linear infinite' }}
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-red-500 via-rose-600 to-stone-900 shadow-[0_0_16px_rgba(225,29,72,0.7)] border border-rose-400/40 flex items-center justify-center">
                    <span className="text-[11px] text-white font-bold">♂</span>
                  </div>
                  <span className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    MANGAL
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 6: Guru (Jupiter Majestic Stripes) ==================== */}
              <div className={`absolute w-[375px] h-[375px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/35 shadow-[0_0_15px_rgba(34,211,238,0.18)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[375px] h-[375px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 50s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 50s linear infinite' }}
                >
                  <div className="w-16 h-16 rounded-full bg-[linear-gradient(to_bottom,_#fed7aa_0%,_#ea580c_30%,_#ca8a04_50%,_#f97316_75%,_#451a03_100%)] shadow-[0_0_24px_rgba(249,115,22,0.75)] border-2 border-amber-400/40 flex items-center justify-center">
                    <span className="text-[13px] text-white font-black">♃</span>
                  </div>
                  <span className="absolute bottom-17 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    GURU
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 7: Shani (Saturn with Wide Double Rings) ==================== */}
              <div className={`absolute w-[435px] h-[435px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.2)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[435px] h-[435px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 60s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 60s linear infinite' }}
                >
                  {/* Container for Shani globe and rings */}
                  <div className="relative flex items-center justify-center">
                    {/* Saturn main body */}
                    <div className="w-13 h-13 rounded-full bg-[linear-gradient(to_bottom,_#fde047_0%,_#eab308_45%,_#ca8a04_70%,_#713f12_100%)] shadow-[0_0_20px_rgba(234,179,8,0.65)] border-2 border-yellow-500/30 flex items-center justify-center z-10">
                      <span className="text-[11px] text-yellow-950 font-black">♄</span>
                    </div>
                    {/* Concentric Tilted Saturn Rings (Exactly same as image!) */}
                    <div className="absolute w-26 h-5 border-[2.5px] border-yellow-500/50 rounded-full scale-y-[0.35] rotate-[-12deg] bg-yellow-500/10 shadow-[0_0_12px_rgba(234,179,8,0.5)] z-5" />
                    <div className="absolute w-28 h-6 border-t-2 border-b-2 border-yellow-600/45 rounded-full scale-y-[0.32] rotate-[-12deg] z-12 pointer-events-none" />
                  </div>
                  <span className="absolute bottom-14 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    SHANI
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 8: Rahu (North Node - Shadow Purple) ==================== */}
              <div className={`absolute w-[495px] h-[495px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.2)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[495px] h-[495px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 70s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 70s linear infinite' }}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 via-purple-700 to-slate-950 shadow-[0_0_16px_rgba(109,40,217,0.65)] border border-purple-400/40 flex items-center justify-center">
                    <span className="text-[11px] text-white font-extrabold">☊</span>
                  </div>
                  <span className="absolute bottom-13 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    RAHU
                  </span>
                </div>
              </div>

              {/* ==================== ORBIT 9: Ketu (South Node - Smoky Cratered Charcoal) ==================== */}
              <div className={`absolute w-[555px] h-[555px] rounded-full border pointer-events-none transition-colors duration-300 ${
                isDark ? 'border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.2)]' : 'border-amber-700/20 shadow-[0_0_8px_rgba(180,83,9,0.08)]'
              }`} />
              <div 
                className="absolute w-[555px] h-[555px] pointer-events-none"
                style={{ animation: 'cosmo-orbit-cw 80s linear infinite' }}
              >
                <div 
                  className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer group flex items-center justify-center"
                  style={{ animation: 'cosmo-counter-orbit-cw 80s linear infinite' }}
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-zinc-300 via-stone-500 to-neutral-900 shadow-[0_0_14px_rgba(120,113,108,0.6)] border border-stone-400/40 flex items-center justify-center">
                    <span className="text-[11px] text-stone-200 font-extrabold">☋</span>
                  </div>
                  <span className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase tracking-widest bg-slate-950 border border-amber-500/20 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-30">
                    KETU
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </section>

      {/* 2. Bento Feature Cards */}
      <section id="bento-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Free Automated Kundli */}
        <div className={`border rounded-3xl p-6 flex flex-col justify-between transition-all group shadow-sm ${
          isDark 
            ? 'bg-slate-900/40 border-white/10 hover:border-amber-500/30 hover:bg-slate-900/80' 
            : 'bg-white/70 border-amber-950/10 hover:border-amber-600/30 hover:bg-white/95'
        }`}>
          <div className="space-y-4">
            <div className={`w-12 h-12 border rounded-full flex items-center justify-center transition-all ${
              isDark ? 'border-white/10 bg-slate-950 text-amber-400' : 'border-amber-950/10 bg-[#FAF6F0] text-amber-600'
            }`}>
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-serif font-bold text-lg transition-colors ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                {language === 'hi' ? 'स्वचालित कुण्डली' : 'Automated Vedic Kundli'}
              </h3>
              <p className={`text-xxs mt-1 leading-relaxed font-light transition-colors ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                {language === 'hi'
                  ? '५ और ६० पृष्ठों की विस्तृत और एकदम सटीक ज्योतिष पत्रिका तुरंत प्राप्त करें। कुंडली दोषों और राजयोगों का सूक्ष्म अध्ययन शामिल है।'
                  : 'Automated 5 & 60 page reports including Panchanga charts, Shodashvargas, and planetary degrees calculated in seconds.'}
              </p>
            </div>
          </div>
          <button
            id="bento-kundli-link"
            type="button"
            onClick={() => onNavigate('kundli')}
            className={`mt-6 flex items-center gap-1.5 text-xs font-bold group-hover:gap-3 transition-all uppercase tracking-widest font-mono cursor-pointer ${
              isDark ? 'text-amber-400 hover:text-amber-350' : 'text-amber-600 hover:text-amber-800'
            }`}
          >
            <span>{language === 'hi' ? 'अभी बनाएं' : 'Generate Now'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Sacred Remedial Marketplace */}
        <div className={`border rounded-3xl p-6 flex flex-col justify-between transition-all group shadow-sm ${
          isDark 
            ? 'bg-slate-900/40 border-white/10 hover:border-amber-500/30 hover:bg-slate-900/80' 
            : 'bg-white/70 border-amber-950/10 hover:border-amber-600/30 hover:bg-white/95'
        }`}>
          <div className="space-y-4">
            <div className={`w-12 h-12 border rounded-full flex items-center justify-center transition-all ${
              isDark ? 'border-white/10 bg-slate-950 text-amber-400' : 'border-amber-950/10 bg-[#FAF6F0] text-amber-600'
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-serif font-bold text-lg transition-colors ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                {language === 'hi' ? 'सिद्ध देव सामग्री बाज़ार' : 'Remedial Marketplace'}
              </h3>
              <p className={`text-xxs mt-1 leading-relaxed font-light transition-colors ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                {language === 'hi'
                  ? 'प्राकृतिक रत्न, सिद्ध रुद्राक्ष, स्फटिक माला और पूजन सामग्रियां जिन्हें आचार्य जी द्वारा विशेष वैदिक मंत्रों से सिद्ध किया जाता है।'
                  : 'Order premium certified Ceylon gemstones, Nepal origin Rudrakshas, and printed bound Kundlis directly to your door.'}
              </p>
            </div>
          </div>
          <button
            id="bento-market-link"
            type="button"
            onClick={() => onNavigate('marketplace')}
            className={`mt-6 flex items-center gap-1.5 text-xs font-bold group-hover:gap-3 transition-all uppercase tracking-widest font-mono cursor-pointer ${
              isDark ? 'text-amber-400 hover:text-amber-350' : 'text-amber-600 hover:text-amber-800'
            }`}
          >
            <span>{language === 'hi' ? 'सामग्री बाज़ार देखें' : 'Visit Store'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 1-on-1 Acharya Consultations */}
        <div className={`border rounded-3xl p-6 flex flex-col justify-between transition-all group shadow-sm ${
          isDark 
            ? 'bg-slate-900/40 border-white/10 hover:border-amber-500/30 hover:bg-slate-900/80' 
            : 'bg-white/70 border-amber-950/10 hover:border-amber-600/30 hover:bg-white/95'
        }`}>
          <div className="space-y-4">
            <div className={`w-12 h-12 border rounded-full flex items-center justify-center transition-all ${
              isDark ? 'border-white/10 bg-slate-950 text-amber-400' : 'border-amber-950/10 bg-[#FAF6F0] text-amber-600'
            }`}>
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h3 className={`font-serif font-bold text-lg transition-colors ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                {language === 'hi' ? 'आचार्य शास्त्री जी से संपर्क' : 'Acharya 1-on-1 Sessions'}
              </h3>
              <p className={`text-xxs mt-1 leading-relaxed font-light transition-colors ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                {language === 'hi'
                  ? 'व्यापार, विवाह, संतान और स्वास्थ्य दोषों से मुक्ति के लिए आचार्य शास्त्री जी के साथ डायरेक्ट ऑडियो/वीडियो परामर्श सत्र बुक करें।'
                  : 'Schedule customized face-to-face video consults on Google Meet with Acharya Shastri for reliable spiritual guidance.'}
              </p>
            </div>
          </div>
          <button
            id="bento-appoint-link"
            type="button"
            onClick={() => onNavigate('appointment')}
            className={`mt-6 flex items-center gap-1.5 text-xs font-bold group-hover:gap-3 transition-all uppercase tracking-widest font-mono cursor-pointer ${
              isDark ? 'text-amber-400 hover:text-amber-350' : 'text-amber-600 hover:text-amber-800'
            }`}
          >
            <span>{language === 'hi' ? 'परामर्श स्लॉट बुक करें' : 'Book a Slot'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* 3. Deep Vedic Services */}
      <section id="vedic-services" className="space-y-6">
        <div className="text-center md:text-left space-y-1.5">
          <h3 className={`text-xs uppercase tracking-[0.3em] font-bold transition-colors ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>
            {language === 'hi' ? 'आचार्य जी द्वारा संचालित विशेष अनुष्ठान' : 'Divine Specialized Pujas & Services'}
          </h3>
          <p className={`text-xxs font-light transition-colors ${isDark ? 'text-slate-500' : 'text-amber-950/60'}`}>
            {language === 'hi' ? 'वैदिक ग्रंथों में वर्णित सर्वोच्च और प्रामाणिक पूजन प्रणालियां।' : 'Strictly authorized karmic alignments performed on customized astrological transits.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {servicesList.map((srv, idx) => (
            <div key={idx} className={`p-6 border rounded-2xl space-y-3 transition-all shadow-sm ${
              isDark 
                ? 'bg-slate-900/40 border-white/10 hover:bg-slate-900/80 hover:border-amber-500/20' 
                : 'bg-white/60 border-amber-950/10 hover:bg-white/90 hover:border-amber-600/20'
            }`}>
              <h4 className={`font-serif font-bold text-sm transition-colors ${isDark ? 'text-amber-400' : 'text-amber-700'}`}>
                {language === 'hi' ? srv.titleHi : srv.titleEn}
              </h4>
              <p className={`text-xxs leading-relaxed font-light transition-colors ${isDark ? 'text-slate-300' : 'text-amber-950/70'}`}>
                {language === 'hi' ? srv.descHi : srv.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Customer Testimonials */}
      <section id="testimonials" className={`border rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm transition-colors ${
        isDark ? 'bg-slate-900/40 border-white/10' : 'bg-white/60 border-amber-950/10'
      }`}>
        <div className="flex items-center gap-2 mb-2">
          <Users className="w-5 h-5 text-amber-600" />
          <h3 className={`text-xs uppercase tracking-[0.3em] font-bold transition-colors ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>
            {language === 'hi' ? 'भक्तों और जातक के अनुभव' : 'Karmic Success Testimonials'}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className={`border p-5 rounded-2xl space-y-3 relative transition-colors ${
              isDark ? 'bg-slate-950 border-white/5' : 'bg-[#FAF6F0] border-amber-950/5'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className={`font-serif font-bold text-xs transition-colors ${isDark ? 'text-slate-200' : 'text-amber-950'}`}>{test.name}</h4>
                  <p className={`text-[10px] font-mono transition-colors ${isDark ? 'text-slate-500' : 'text-amber-950/40'}`}>{test.loc}</p>
                </div>
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: test.rating }).map((_, rIdx) => (
                    <Star key={rIdx} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  ))}
                </div>
              </div>
              <p className={`text-xxs leading-relaxed font-light italic transition-colors ${isDark ? 'text-slate-300' : 'text-amber-950/70'}`}>
                "{language === 'hi' ? test.txtHi : test.txtEn}"
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
