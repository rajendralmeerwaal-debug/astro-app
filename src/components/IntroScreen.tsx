import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Palette, Moon, Sparkles, Compass, Sun } from 'lucide-react';
import { LanguageType, ThemeType } from '../types';

interface IntroScreenProps {
  onSelect: (lang: LanguageType, theme: ThemeType) => void;
  isDark?: boolean;
}

export default function IntroScreen({ onSelect }: IntroScreenProps) {
  const [lang, setLang] = useState<LanguageType>('hi');
  const [theme, setTheme] = useState<ThemeType>('cosmic');

  const isIntroDark = theme === 'cosmic' || theme === 'vedicDark';

  return (
    <div 
      id="intro-screen-container" 
      className={`fixed inset-0 flex items-center justify-center p-4 overflow-y-auto transition-all duration-500 z-50`}
      style={{ 
        background: isIntroDark 
          ? "radial-gradient(circle at 50% 50%, #0c1424 0%, #03070d 100%)" 
          : "radial-gradient(circle at 50% 50%, #FDFBF7 0%, #FAF6F0 100%)"
      }}
    >
      {/* Animated background stars */}
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent opacity-80 pointer-events-none`} />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800c_1px,transparent_1px),linear-gradient(to_bottom,#8080800c_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <motion.div 
        id="intro-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`w-full max-w-2xl backdrop-blur-xl border rounded-3xl p-8 md:p-12 shadow-2xl relative z-10 transition-all duration-300 ${
          isIntroDark 
            ? 'bg-slate-900/70 border-white/10 text-white shadow-black/40' 
            : 'bg-white/70 border-amber-950/10 text-[#24221F] shadow-amber-900/5'
        }`}
      >
        <div className="text-center mb-8 relative">
          <div className="flex justify-center mb-4">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className={`p-3 border-2 rounded-full shadow-md transition-all ${
                isIntroDark ? 'border-amber-500 bg-slate-900' : 'border-amber-600 bg-white/80'
              }`}
            >
              <Compass className={`w-12 h-12 animate-pulse ${isIntroDark ? 'text-amber-400' : 'text-amber-600'}`} />
            </motion.div>
          </div>
          <h1 className={`text-2xl md:text-3xl font-serif font-light tracking-widest uppercase transition-colors duration-300`}>
            Shr Hari Priya <span className={`font-bold ${isIntroDark ? 'text-amber-400' : 'text-amber-600'}`}>Astrology</span>
          </h1>
          <p className={`text-[10px] md:text-xs uppercase tracking-[0.2em] mt-2 font-mono transition-colors duration-300 ${
            isIntroDark ? 'text-amber-400/60' : 'text-amber-950/50'
          }`}>
            {lang === 'hi' ? 'ज्योतिष एवं अध्यात्म केंद्र • Digital Vedic Portal' : 'Jyotish & Spiritual Centre • Digital Vedic Portal'}
          </p>
        </div>

        {/* Step 1: Language Choice */}
        <div className="mb-8" id="language-selection">
          <label className={`block text-xs font-bold tracking-[0.2em] uppercase font-mono mb-4 text-center transition-colors ${
            isIntroDark ? 'text-slate-400' : 'text-amber-950/60'
          }`}>
            {lang === 'hi' ? '१. अपनी भाषा का चयन करें' : '1. Select Your Language'}
          </label>
          <div className="grid grid-cols-2 gap-4">
            <button
              id="lang-btn-hi"
              type="button"
              onClick={() => setLang('hi')}
              className={`flex items-center justify-center gap-3 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                lang === 'hi'
                  ? (isIntroDark 
                      ? 'bg-amber-500/10 border-amber-500 shadow-md text-amber-400 scale-[1.02]' 
                      : 'bg-amber-600/10 border-amber-500 shadow-md text-amber-950 scale-[1.02]')
                  : (isIntroDark 
                      ? 'bg-slate-950/40 border-white/10 text-slate-300 hover:bg-slate-900/60 hover:text-white' 
                      : 'bg-white/40 border-amber-950/10 text-amber-950/60 hover:bg-white/80 hover:text-amber-950')
              }`}
            >
              <Globe className={`w-5 h-5 ${isIntroDark ? 'text-amber-400' : 'text-amber-600'}`} />
              <div className="text-left">
                <p className="font-bold text-base">हिन्दी</p>
                <p className={`text-xxs ${isIntroDark ? 'text-slate-400' : 'text-amber-950/40'}`}>Vedic Sanskriti</p>
              </div>
            </button>
            <button
              id="lang-btn-en"
              type="button"
              onClick={() => setLang('en')}
              className={`flex items-center justify-center gap-3 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                lang === 'en'
                  ? (isIntroDark 
                      ? 'bg-amber-500/10 border-amber-500 shadow-md text-amber-400 scale-[1.02]' 
                      : 'bg-amber-600/10 border-amber-500 shadow-md text-amber-950 scale-[1.02]')
                  : (isIntroDark 
                      ? 'bg-slate-950/40 border-white/10 text-slate-300 hover:bg-slate-900/60 hover:text-white' 
                      : 'bg-white/40 border-amber-950/10 text-amber-950/60 hover:bg-white/80 hover:text-amber-950')
              }`}
            >
              <Globe className={`w-5 h-5 ${isIntroDark ? 'text-amber-400' : 'text-amber-600'}`} />
              <div className="text-left">
                <p className="font-bold text-base">English</p>
                <p className={`text-xxs ${isIntroDark ? 'text-slate-400' : 'text-amber-950/40'}`}>Global Interface</p>
              </div>
            </button>
          </div>
        </div>

        {/* Step 2: Theme Choice */}
        <div className="mb-10" id="theme-selection">
          <label className={`block text-xs font-bold tracking-[0.2em] uppercase font-mono mb-4 text-center transition-colors ${
            isIntroDark ? 'text-slate-400' : 'text-amber-950/60'
          }`}>
            {lang === 'hi' ? '२. ब्रह्मांडीय थीम चुनें' : '2. Choose Cosmic Theme'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              id="theme-btn-cosmic"
              type="button"
              onClick={() => setTheme('cosmic')}
              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                theme === 'cosmic'
                  ? (isIntroDark 
                      ? 'bg-amber-500/10 border-amber-500 shadow-md text-amber-400 scale-[1.02]' 
                      : 'bg-amber-600/10 border-amber-500 shadow-md text-amber-950 scale-[1.02]')
                  : (isIntroDark 
                      ? 'bg-slate-950/40 border-white/10 text-slate-400 hover:bg-slate-900/60 hover:text-slate-200' 
                      : 'bg-white/40 border-amber-950/10 text-amber-950/60 hover:bg-white/80 hover:text-amber-950')
              }`}
            >
              <Sparkles className={`w-6 h-6 ${theme === 'cosmic' ? 'text-amber-400' : (isIntroDark ? 'text-slate-500' : 'text-amber-950/40')}`} />
              <p className="font-bold text-sm">Cosmic Space</p>
              <span className={`text-xxs ${isIntroDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Dark Theme</span>
            </button>

            <button
              id="theme-btn-divine"
              type="button"
              onClick={() => setTheme('divine')}
              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                theme === 'divine'
                  ? (isIntroDark 
                      ? 'bg-amber-500/10 border-amber-500 shadow-md text-amber-400 scale-[1.02]' 
                      : 'bg-amber-600/10 border-amber-500 shadow-md text-amber-950 scale-[1.02]')
                  : (isIntroDark 
                      ? 'bg-slate-950/40 border-white/10 text-slate-400 hover:bg-slate-900/60 hover:text-slate-200' 
                      : 'bg-white/40 border-amber-950/10 text-amber-950/60 hover:bg-white/80 hover:text-amber-950')
              }`}
            >
              <Sun className={`w-6 h-6 ${theme === 'divine' ? 'text-amber-600' : (isIntroDark ? 'text-slate-500' : 'text-amber-950/40')}`} />
              <p className="font-bold text-sm">Divine Gold</p>
              <span className={`text-xxs ${isIntroDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Light Theme</span>
            </button>

            <button
              id="theme-btn-vedicDark"
              type="button"
              onClick={() => setTheme('vedicDark')}
              className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                theme === 'vedicDark'
                  ? (isIntroDark 
                      ? 'bg-amber-500/10 border-amber-500 shadow-md text-amber-400 scale-[1.02]' 
                      : 'bg-amber-600/10 border-amber-500 shadow-md text-amber-950 scale-[1.02]')
                  : (isIntroDark 
                      ? 'bg-slate-950/40 border-white/10 text-slate-400 hover:bg-slate-900/60 hover:text-slate-200' 
                      : 'bg-white/40 border-amber-950/10 text-amber-950/60 hover:bg-white/80 hover:text-amber-950')
              }`}
            >
              <Moon className={`w-6 h-6 ${theme === 'vedicDark' ? 'text-amber-400' : (isIntroDark ? 'text-slate-500' : 'text-amber-950/40')}`} />
              <p className="font-bold text-sm">Vedic Mystic</p>
              <span className={`text-xxs ${isIntroDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Dark Theme</span>
            </button>
          </div>
        </div>

        {/* Confirm Trigger */}
        <motion.button
          id="intro-enter-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(lang, theme)}
          className={`w-full py-4 bg-amber-600 text-white font-bold text-sm uppercase tracking-[0.3em] hover:bg-amber-700 transition-all cursor-pointer shadow-lg rounded-xl`}
        >
          {lang === 'hi' ? 'ब्रह्मांडीय द्वार खोलें' : 'Enter Celestial Portal'}
        </motion.button>
      </motion.div>
    </div>
  );
}
