import React from 'react';
import { Compass, ShoppingCart, Globe, Palette, LogOut, Sun, Moon, Sparkles } from 'lucide-react';
import { ActiveViewType, LanguageType, ThemeType } from '../types';
import ServicesRibbon from './ServicesRibbon';

interface HeaderProps {
  language: LanguageType;
  theme: ThemeType;
  isDark: boolean;
  activeView: ActiveViewType;
  cartCount: number;
  onViewChange: (view: ActiveViewType) => void;
  onLanguageChange: (lang: LanguageType) => void;
  onThemeChange: (theme: ThemeType) => void;
  onReset: () => void;
  onCartToggle: () => void;
}

export default function Header({
  language,
  theme,
  isDark,
  activeView,
  cartCount,
  onViewChange,
  onLanguageChange,
  onThemeChange,
  onReset,
  onCartToggle,
}: HeaderProps) {

  const titleText = language === 'hi' ? 'श्री हरिप्रिया एस्ट्रोलॉजी' : 'Shr Hari Priya Astrology';
  const subtitleText = language === 'hi' ? 'भविष्यवेत्ता और वैदिक उपचार' : 'Futuristic Vedic Sanctum';

  const menuItems = [
    { id: 'dashboard', en: 'Cosmic Hub', hi: 'मुख्य गृह' },
    { id: 'kundli', en: 'Free Kundli (D1/D9)', hi: 'निशुल्क कुंडली' },
    { id: 'marketplace', en: 'Astro Market', hi: 'सामग्री बाजार' },
    { id: 'appointment', en: 'Book Consultation', hi: 'आचार्य संपर्क' },
  ];

  return (
    <header id="app-header" className={`sticky top-0 z-40 w-full backdrop-blur-xl border-b transition-all duration-300 ${
      isDark 
        ? 'border-white/10 bg-slate-950/80 text-white shadow-lg shadow-black/10' 
        : 'border-amber-950/10 bg-white/40 text-amber-950 shadow-sm'
    }`}>
      <ServicesRibbon language={language} isDark={isDark} onViewChange={onViewChange} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div id="header-brand" className="flex items-center gap-3 cursor-pointer" onClick={() => onViewChange('dashboard')}>
          <div className={`w-10 h-10 border-2 rounded-full flex items-center justify-center relative transition-all duration-300 ${
            isDark ? 'border-amber-500 bg-slate-900' : 'border-amber-600 bg-[#FAF6F0]'
          }`}>
            <div className={`w-5 h-5 rounded-full animate-pulse flex items-center justify-center ${
              isDark ? 'bg-amber-400' : 'bg-amber-500'
            }`}>
              <Compass className="w-3.5 h-3.5 text-black" />
            </div>
          </div>
          <div>
            <h1 className="text-sm sm:text-base font-serif font-light tracking-widest uppercase transition-all">
              Shr Hari Priya <span className={`font-bold ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>Astrology</span>
            </h1>
            <p className={`text-[8px] font-mono tracking-[0.15em] uppercase transition-all ${
              isDark ? 'text-amber-400/60' : 'text-amber-950/50'
            }`}>
              {subtitleText}
            </p>
          </div>
        </div>

        {/* Mid Navigation - Desktop */}
        <nav id="header-nav-desktop" className="hidden lg:flex items-center gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              type="button"
              onClick={() => onViewChange(item.id as ActiveViewType)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                activeView === item.id
                  ? (isDark 
                      ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400 shadow-sm font-bold'
                      : 'bg-amber-600/10 border border-amber-600/20 text-amber-800 shadow-sm font-bold')
                  : (isDark 
                      ? 'text-slate-300 hover:text-white hover:bg-white/5'
                      : 'text-amber-950/60 hover:text-amber-950 hover:bg-black/5')
              }`}
            >
              {language === 'hi' ? item.hi : item.en}
            </button>
          ))}
        </nav>

        {/* Right Actions & Switches */}
        <div id="header-actions" className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Language Toggle */}
          <button
            id="header-lang-toggle"
            type="button"
            onClick={() => onLanguageChange(language === 'en' ? 'hi' : 'en')}
            className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/5 text-slate-200' : 'border-amber-950/10 hover:bg-black/5 text-amber-950/80'
            }`}
            title={language === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
          >
            <Globe className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            <span className="text-xs font-bold font-mono uppercase">{language === 'en' ? 'HI' : 'EN'}</span>
          </button>

          {/* Quick Sun/Moon Toggle */}
          <button
            id="header-mode-toggle"
            type="button"
            onClick={() => onThemeChange(isDark ? 'divine' : 'cosmic')}
            className={`p-2 rounded-xl border transition-all flex items-center justify-center cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/5 text-amber-400' : 'border-amber-950/10 hover:bg-black/5 text-amber-700'
            }`}
            title={isDark ? (language === 'hi' ? 'लाइट थीम' : 'Light Theme') : (language === 'hi' ? 'डार्क थीम' : 'Dark Theme')}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Quick Theme Cycle */}
          <div className="relative group">
            <button
              id="header-theme-toggle"
              type="button"
              className={`p-2 rounded-xl border transition-all flex items-center gap-1 cursor-pointer ${
                isDark ? 'border-white/10 hover:bg-white/5 text-slate-200' : 'border-amber-950/10 hover:bg-black/5 text-amber-950/80'
              }`}
            >
              <Palette className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            </button>
            {/* Theme Dropdown */}
            <div className={`absolute right-0 top-full mt-2 w-42 rounded-xl shadow-2xl py-1 hidden group-hover:block z-50 border ${
              isDark ? 'bg-slate-900 border-white/10 text-slate-100' : 'bg-white border-amber-950/10 text-amber-950'
            }`}>
              <button
                id="header-theme-cosmic"
                type="button"
                onClick={() => onThemeChange('cosmic')}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center gap-2 ${
                  theme === 'cosmic' ? 'text-amber-500 bg-white/5' : 'opacity-80 hover:bg-white/5'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Cosmic Space (Dark)
              </button>
              <button
                id="header-theme-divine"
                type="button"
                onClick={() => onThemeChange('divine')}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center gap-2 ${
                  theme === 'divine' ? 'text-amber-600 bg-black/5' : 'opacity-80 hover:bg-black/5'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-600" /> Divine Gold (Light)
              </button>
              <button
                id="header-theme-vedicDark"
                type="button"
                onClick={() => onThemeChange('vedicDark')}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center gap-2 ${
                  theme === 'vedicDark' ? 'text-amber-500 bg-white/5' : 'opacity-80 hover:bg-white/5'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-amber-500" /> Vedic Mystic (Dark)
              </button>
            </div>
          </div>

          {/* Cart Indicator */}
          <button
            id="header-cart-btn"
            type="button"
            onClick={onCartToggle}
            className={`p-2 rounded-xl border transition-all relative flex items-center gap-1.5 cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/5 text-slate-200' : 'border-amber-950/10 hover:bg-black/5 text-amber-950/80'
            }`}
          >
            <ShoppingCart className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            {cartCount > 0 && (
              <span id="cart-badge" className="absolute -top-1.5 -right-1.5 bg-amber-600 text-white text-xxs font-extrabold w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reset Configuration */}
          <button
            id="header-reset-btn"
            type="button"
            onClick={onReset}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isDark 
                ? 'border-white/10 hover:bg-white/5 text-white/40 hover:text-red-400' 
                : 'border-amber-950/10 hover:bg-amber-600/10 hover:border-amber-600/30 text-amber-950/40 hover:text-amber-600'
            }`}
            title={language === 'hi' ? 'शुरुआती कॉन्फ़िगरेशन रीसेट करें' : 'Reset configuration'}
          >
            <LogOut className="w-4 h-4" />
          </button>

        </div>
      </div>

      {/* Sub Navigation - Mobile Grid */}
      <div id="header-nav-mobile" className={`lg:hidden border-t grid grid-cols-4 divide-x text-center transition-all duration-300 ${
        isDark 
          ? 'border-white/10 bg-slate-950/95 text-slate-200 divide-white/5' 
          : 'border-amber-950/10 bg-white/90 text-amber-950 divide-amber-950/5'
      }`}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            id={`nav-mobile-${item.id}`}
            type="button"
            onClick={() => onViewChange(item.id as ActiveViewType)}
            className={`py-2.5 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
              activeView === item.id
                ? 'bg-amber-600/10 text-amber-500 font-bold'
                : (isDark ? 'text-slate-400 hover:text-white' : 'text-amber-950/60 hover:text-amber-950')
            }`}
          >
            {language === 'hi' ? item.hi : item.en}
          </button>
        ))}
      </div>
    </header>
  );
}
