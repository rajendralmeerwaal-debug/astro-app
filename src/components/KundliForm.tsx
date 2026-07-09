import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Clock, MapPin, User, FileText, ChevronRight, Compass } from 'lucide-react';
import { BirthDetails, LanguageType } from '../types';

interface KundliFormProps {
  language: LanguageType;
  onSubmit: (details: BirthDetails, reportType: 'brief' | 'full') => void;
  isLoading: boolean;
  isDark?: boolean;
}

export default function KundliForm({ language, onSubmit, isLoading, isDark }: KundliFormProps) {
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [dob, setDob] = useState('1995-07-07');
  const [tob, setTob] = useState('08:30');
  const [pob, setPob] = useState('New Delhi, India');
  const [reportType, setReportType] = useState<'brief' | 'full'>('full');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({ name, gender, dob, tob, pob }, reportType);
  };

  return (
    <div id="kundli-form-container" className="w-full max-w-xl mx-auto bg-white/70 backdrop-blur-xl border border-amber-950/10 rounded-3xl p-6 sm:p-8 shadow-md relative">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Compass className="w-48 h-48 animate-spin-slow text-amber-950" />
      </div>

      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-800 text-xs font-mono uppercase tracking-[0.2em] mb-2">
          <Sparkles className="w-3 h-3 animate-pulse" />
          {language === 'hi' ? 'चैतन्य खगोलीय गणना' : 'Astral Realtime Automation'}
        </div>
        <h2 className="text-2xl font-serif font-light uppercase tracking-widest text-amber-950">
          {language === 'hi' ? 'निशुल्क वैदिक जन्मपत्री' : 'Free Automated Kundli'}
        </h2>
        <p className="text-xs text-amber-950/60 mt-1 max-w-sm mx-auto font-light">
          {language === 'hi' 
            ? 'अपनी जन्म तिथि और समय दर्ज करें। हमारी स्वचालित प्रणाली आपके लिए ५ या ६० पृष्ठों की विस्तृत जन्मपत्री तुरंत तैयार करेगी।' 
            : 'Enter birth coordinate values. Our system automates precise Vedic math to render 5 or 60 pages in real-time.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 relative z-10" id="birth-calculator-form">
        {/* Name Input */}
        <div>
          <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
            {language === 'hi' ? 'पूरा नाम' : 'Full Name'}
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-amber-950/40">
              <User className="w-4.5 h-4.5" />
            </span>
            <input
              id="input-birth-name"
              type="text"
              required
              placeholder={language === 'hi' ? 'अपना नाम दर्ज करें' : 'e.g., Rajendra Kumar'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/50 border border-amber-950/10 focus:border-amber-600 rounded-2xl text-amber-950 placeholder-amber-950/30 text-sm focus:outline-none transition-all duration-300 font-light"
            />
          </div>
        </div>

        {/* Gender & Report Type Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
              {language === 'hi' ? 'लिंग' : 'Gender'}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['male', 'female', 'other'] as const).map((g) => (
                <button
                  key={g}
                  id={`gender-btn-${g}`}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2 px-1 rounded-xl text-xs font-bold capitalize transition-all border cursor-pointer ${
                    gender === g
                      ? 'bg-amber-600/10 border-amber-500 text-amber-800'
                      : 'bg-white/40 border-amber-950/10 text-amber-950/50 hover:bg-white hover:text-amber-950'
                  }`}
                >
                  {language === 'hi' 
                    ? g === 'male' ? 'पुरुष' : g === 'female' ? 'स्त्री' : 'अन्य'
                    : g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
              {language === 'hi' ? 'पत्रिका संस्करण' : 'Kundli Blueprint'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="report-type-brief"
                type="button"
                onClick={() => setReportType('brief')}
                className={`py-2 rounded-xl text-xs font-bold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                  reportType === 'brief'
                    ? 'bg-amber-600/10 border-amber-500 text-amber-800'
                    : 'bg-white/40 border-amber-950/10 text-amber-950/50 hover:bg-white hover:text-amber-950'
                }`}
              >
                <span>5 {language === 'hi' ? 'पृष्ठ' : 'Pages'}</span>
                <span className="text-[9px] text-amber-950/40 tracking-normal capitalize font-light">{language === 'hi' ? 'संक्षिप्त' : 'Brief'}</span>
              </button>
              <button
                id="report-type-full"
                type="button"
                onClick={() => setReportType('full')}
                className={`py-2 rounded-xl text-xs font-bold transition-all border flex flex-col items-center justify-center cursor-pointer ${
                  reportType === 'full'
                    ? 'bg-amber-600/10 border-amber-500 text-amber-800'
                    : 'bg-white/40 border-amber-950/10 text-amber-950/50 hover:bg-white hover:text-amber-950'
                }`}
              >
                <span>60 {language === 'hi' ? 'पृष्ठ' : 'Pages'}</span>
                <span className="text-[9px] text-amber-950/40 tracking-normal capitalize font-light">{language === 'hi' ? 'विस्तृत पूर्ण' : 'Full Detailed'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
            {language === 'hi' ? 'जन्म तिथि' : 'Date of Birth'}
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-amber-950/40">
              <Calendar className="w-4.5 h-4.5" />
            </span>
            <input
              id="input-birth-dob"
              type="date"
              required
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/50 border border-amber-950/10 focus:border-amber-600 rounded-2xl text-amber-950 text-sm focus:outline-none transition-all duration-300 font-light"
            />
          </div>
        </div>

        {/* Time & Place of Birth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
              {language === 'hi' ? 'जन्म समय' : 'Time of Birth'}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-amber-950/40">
                <Clock className="w-4.5 h-4.5" />
              </span>
              <input
                id="input-birth-tob"
                type="time"
                required
                value={tob}
                onChange={(e) => setTob(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-amber-950/10 focus:border-amber-600 rounded-2xl text-amber-950 text-sm focus:outline-none transition-all duration-300 font-light"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-amber-950/50 uppercase tracking-widest mb-1.5 font-mono">
              {language === 'hi' ? 'जन्म स्थान' : 'Place of Birth'}
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-amber-950/40">
                <MapPin className="w-4.5 h-4.5" />
              </span>
              <input
                id="input-birth-pob"
                type="text"
                required
                placeholder={language === 'hi' ? 'शहर / राज्य' : 'e.g., Mumbai, MH'}
                value={pob}
                onChange={(e) => setPob(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-amber-950/10 focus:border-amber-600 rounded-2xl text-amber-950 placeholder-amber-950/30 text-sm focus:outline-none transition-all duration-300 font-light"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <motion.button
          id="btn-generate-kundli"
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full mt-2 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xl disabled:opacity-50"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{language === 'hi' ? 'खगोलीय संरेखण जोड़ रहे हैं...' : 'Aligning Galaxies...'}</span>
            </div>
          ) : (
            <>
              <FileText className="w-4 h-4" />
              <span>
                {language === 'hi' 
                  ? `${reportType === 'full' ? '६० पृष्ठ' : '५ पृष्ठ'} कुण्डली संकलित करें` 
                  : `Compile ${reportType === 'full' ? '60-Page' : '5-Page'} Kundli`}
              </span>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
}
