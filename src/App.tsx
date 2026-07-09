import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Compass, ShieldCheck, Heart, Star, Users, PhoneCall, 
  Map, BookOpen, Sun, ChevronRight, HelpCircle, FileText
} from 'lucide-react';

import { 
  LanguageType, ThemeType, ActiveViewType, BirthDetails, 
  AstroProduct, CartItem, ActiveBooking 
} from './types';
import { 
  calculateVedicPanchang, generatePlanetaryCoordinates, getVimshottariDashas, 
  PanchangInfo, PlanetCoordinate, DashaInfo 
} from './utils/astrology';

// Component Imports
import IntroScreen from './components/IntroScreen';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import KundliForm from './components/KundliForm';
import KundliReport from './components/KundliReport';
import Marketplace from './components/Marketplace';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Appointments from './components/Appointments';
import Chatbot from './components/Chatbot';

// Mock list of highly polished divine Astro products
const INITIAL_PRODUCTS: AstroProduct[] = [
  {
    id: 'nepal_1mukhi_rudraksha',
    nameEn: '1-Mukhi Nepal Rudraksha (Sertified)',
    nameHi: 'एक-मुखी नेपाली रुद्राक्ष (सिद्ध एवं प्रमाणित)',
    descriptionEn: 'Ultra-rare half-moon shaped single face Rudraksha sourced directly from Nepal hills. Energized with Surya mantras for focus, charisma, and eliminating career blockages.',
    descriptionHi: 'नेपाल की पहाड़ियों से सीधे प्राप्त अत्यंत दुर्लभ अर्धचंद्राकार एक मुखी रुद्राक्ष। एकाग्रता, मान-प्रतिष्ठा और करियर की बाधाओं को दूर करने के लिए सूर्य मंत्रों से अभिमंत्रित।',
    category: 'rudraksha',
    priceINR: 3500,
    rating: 4.9,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=80',
    benefitsEn: ['Balances Surya (Sun) planet energies', 'Increases willpower, leadership and clarity', 'Certified 100% genuine Nepal origin bead'],
    benefitsHi: ['सूर्य ग्रह की ऊर्जा को संतुलित करता है', 'इच्छाशक्ति, नेतृत्व क्षमता और स्पष्टता बढ़ाता है', '१००% असली नेपाली रुद्राक्ष होने का प्रमाण-पत्र'],
    specificationEn: { 'Origin': 'Nepal', 'Deity': 'Lord Shiva', 'Ruling Planet': 'Sun (Surya)' },
    specificationHi: { 'उत्पत्ति': 'नेपाल', 'देवता': 'भगवान शिव', 'शासक ग्रह': 'सूर्य' }
  },
  {
    id: 'ceylon_yellow_sapphire_5',
    nameEn: 'Ceylon Natural Yellow Sapphire (Pukhraj) - 5.25 Carat',
    nameHi: 'सिल्लोन प्राकृतिक पीला पुखराज रत्न - ५.२५ रत्ती',
    descriptionEn: 'Premium unheated Ceylon Yellow Sapphire with bright golden hue. Energized for Devguru Brihaspati (Jupiter) to trigger wisdom, extreme financial success, and marital harmony.',
    descriptionHi: 'चमकदार सुनहरी आभा वाला प्रीमियम अनुपचारित सिल्लोन पीला पुखराज। ज्ञान, अपार वित्तीय सफलता और सुखी दांपत्य जीवन के लिए देवगुरु बृहस्पति के मंत्रों से अभिमंत्रित।',
    category: 'gemstone',
    priceINR: 15500,
    rating: 4.8,
    reviewCount: 93,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop&q=80',
    benefitsEn: ['Enhances business wealth, luck and assets', 'Promotes healthy intellect and higher wisdom', 'Sourced from legendary Ceylon (Sri Lanka) mines'],
    benefitsHi: ['व्यापार में वृद्धि, भाग्य और संपत्ति को बढ़ावा देता है', 'स्वस्थ बुद्धि और उच्च ज्ञान को प्रेरित करता है', 'प्रसिद्ध सिल्लोन (श्रीलंका) की खदानों से प्राप्त'],
    specificationEn: { 'Carat Weight': '5.25 ratti / 4.8 Carat', 'Shape': 'Oval Cut', 'Ruling Planet': 'Jupiter (Brihaspati)' },
    specificationHi: { 'वजन': '५.२५ रत्ती / ४.८ कैरेट', 'आकार': 'ओवल कट', 'शासक ग्रह': 'बृहस्पति' }
  },
  {
    id: 'colombian_emerald_panna_45',
    nameEn: 'Natural Colombian Emerald (Panna) - 4.5 Carat',
    nameHi: 'प्राकृतिक कोलंबियन पन्ना रत्न - ४.५ रत्ती',
    descriptionEn: 'Lustrous vivid green emerald certified from Colombian mines. Abundant planetary healing values for Budh (Mercury) to boost intelligence, commerce calculations, and speech eloquence.',
    descriptionHi: 'कोलंबियाई खदानों से प्रमाणित चमकदार गहरे हरे रंग का पन्ना रत्न। बुद्धि, व्यापारिक गणना और वक्तृत्व क्षमता को बढ़ाने के लिए बुध ग्रह के शुभ मंत्रों से सिद्ध।',
    category: 'gemstone',
    priceINR: 12500,
    rating: 4.9,
    reviewCount: 108,
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&auto=format&fit=crop&q=80',
    benefitsEn: ['Magnifies calculations, stock market and trade success', 'Heals throat chakra, respiratory and nervous systems', 'Unheated and untreated premium green luster'],
    benefitsHi: ['गणितीय बुद्धि, शेयर बाजार और व्यापारिक सफलता को बढ़ाता है', 'गले के चक्र, श्वसन और तंत्रिका तंत्र को लाभ पहुंचाता है', 'प्रीमियम हरे रंग की प्राकृतिक आभा, बिना किसी केमिकल ट्रीटमेंट के'],
    specificationEn: { 'Origin': 'Colombia', 'Color': 'Vivid Forest Green', 'Ruling Planet': 'Mercury (Budh)' },
    specificationHi: { 'उत्पत्ति': 'कोलंबिया', 'रंग': 'गहरा वन हरा', 'शासक ग्रह': 'बुध' }
  },
  {
    id: 'sphatik_mala_108',
    nameEn: 'Authentic Sphatik (Quartz Crystal) Mala - 108 Beads',
    nameHi: 'प्रामाणिक स्फटिक (क्वार्ट्ज क्रिस्टल) माला - १०८ मनके',
    descriptionEn: '108 cooling quartz crystal beads strung together for meditation and mantra chanting. Purifies household energy, balances Shukra (Venus) and Chandra (Moon), and cools aggressive temperatures.',
    descriptionHi: 'ध्यान और मंत्र जाप के लिए एक साथ पिरोए गए १०८ शीतलन क्वार्ट्ज क्रिस्टल मनके। घर की नकारात्मक ऊर्जा को शुद्ध करता है, शुक्र और चंद्र को संतुलित करता है, और क्रोध को शांत करता है।',
    category: 'accessory',
    priceINR: 1250,
    rating: 4.7,
    reviewCount: 245,
    image: 'https://images.unsplash.com/photo-1596942509397-23522744e71d?w=400&auto=format&fit=crop&q=80',
    benefitsEn: ['Enhances concentration during spiritual sadhanas', 'Cools hot temperaments and high blood pressure', 'Brings peace, tranquility and artistic inspiration'],
    benefitsHi: ['आध्यात्मिक साधना के दौरान एकाग्रता को बढ़ाता है', 'क्रोधित स्वभाव और मानसिक तनाव को शांत करता है', 'जीवन में शांति, कलात्मक प्रेरणा और सुख लाता है'],
    specificationEn: { 'Beads Count': '108 + 1 Sumeru', 'Material': '100% Pure Himalayan Sphatik', 'Thread': 'Sacred Red Cotton' },
    specificationHi: { 'मनकों की संख्या': '१०८ + १ सुमेरु', 'सामग्री': '१००% शुद्ध हिमालयी स्फटिक', 'धागा': 'लाल सूती सूत' }
  }
];

export default function App() {
  const [language, setLanguage] = useState<LanguageType>('hi');
  const [theme, setTheme] = useState<ThemeType>('cosmic');
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<ActiveViewType>('dashboard');

  // Dynamic products state with localStorage persistence
  const [products, setProducts] = useState<AstroProduct[]>(() => {
    const saved = localStorage.getItem('sri_hari_priya_products');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved products", e);
      }
    }
    return INITIAL_PRODUCTS;
  });

  // Persist products list on changes
  useEffect(() => {
    localStorage.setItem('sri_hari_priya_products', JSON.stringify(products));
  }, [products]);

  // Kundli Report Data
  const [birthDetails, setBirthDetails] = useState<BirthDetails | null>(null);
  const [panchang, setPanchang] = useState<PanchangInfo | null>(null);
  const [planets, setPlanets] = useState<PlanetCoordinate[] | null>(null);
  const [dashas, setDashas] = useState<DashaInfo[] | null>(null);
  const [reportType, setReportType] = useState<'brief' | 'full' | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isLoadingKundli, setIsLoadingKundli] = useState<boolean>(false);

  // Cart & Appointments
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activeBookings, setActiveBookings] = useState<ActiveBooking[]>([]);
  const [checkoutBookingFee, setCheckoutBookingFee] = useState<number | null>(null);
  const [pendingAppointmentData, setPendingAppointmentData] = useState<{
    serviceTypeEn: string;
    serviceTypeHi: string;
    date: string;
    timeSlot: string;
    price: number;
  } | null>(null);

  const isDark = theme === 'cosmic' || theme === 'vedicDark';

  // Apply theme dynamically to document body
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-cosmic', 'theme-divine', 'theme-vedicDark', 'dark');
    
    if (theme === 'cosmic') {
      root.className = 'theme-cosmic dark';
    } else if (theme === 'divine') {
      root.className = 'theme-divine'; // Divine Gold is Light Mode!
    } else if (theme === 'vedicDark') {
      root.className = 'theme-vedicDark dark';
    }
  }, [theme]);

  // Handle initial language/theme preferences from intro screen
  const handleIntroSubmit = (selectedLang: LanguageType, selectedTheme: ThemeType) => {
    setLanguage(selectedLang);
    setTheme(selectedTheme);
    setIsIntroComplete(true);
  };

  // Generate Kundli Calculations and fetch AI Analysis
  const handleKundliSubmit = async (details: BirthDetails, type: 'brief' | 'full') => {
    setIsLoadingKundli(true);
    setBirthDetails(details);
    setReportType(type);
    
    // 1. Calculate deterministic Panchang & Planetary positions
    const computedPanchang = calculateVedicPanchang(details, language);
    const computedPlanets = generatePlanetaryCoordinates(details, language);
    const computedDashas = getVimshottariDashas(details, language);

    setPanchang(computedPanchang);
    setPlanets(computedPlanets);
    setDashas(computedDashas);

    // Navigate to report view so they see the placeholder loader
    setActiveView('kundli');
    setAiAnalysis(null);

    // 2. Fetch Deep AI analysis from our secure express API route
    try {
      const res = await fetch('/api/kundli-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          details,
          panchang: computedPanchang,
          planets: computedPlanets,
          language
        })
      });

      if (!res.ok) throw new Error("API failed");
      const data = await res.json();
      setAiAnalysis(data.analysis);
    } catch (err) {
      console.error(err);
      // Fallback response if offline/API fails
      const fallback = language === 'hi'
        ? "ग्रहों का संरेखण उत्तम है। वृष लग्न और चंद्रमा के चतुर्थ भाव में रहने से आगामी वर्ष अत्यंत लाभकारी सिद्ध होगा। व्यवसाय में नए मार्ग खुलेंगे और परिवार में शांति स्थापित होगी।"
        : "The dynamic alignment of transit planets is highly auspicious. The presence of Jupiter in key quadrants promises mental expansion and rich career breakthroughs over the next 18 months.";
      setAiAnalysis(fallback);
    } finally {
      setIsLoadingKundli(false);
    }
  };

  // Cart operations
  const handleAddToCart = (product: AstroProduct) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  // Book Appointment Trigger -> Redirects to payment checkout
  const handleBookAppointment = (slotData: { 
    serviceTypeEn: string; 
    serviceTypeHi: string; 
    date: string; 
    timeSlot: string; 
    price: number; 
  }) => {
    setPendingAppointmentData(slotData);
    setCheckoutBookingFee(slotData.price);
    setActiveView('checkout');
  };

  // Successful payment completion handler
  const handlePaymentSuccess = () => {
    if (checkoutBookingFee && pendingAppointmentData) {
      // Create new live booking item
      const newBooking: ActiveBooking = {
        id: 'BKG-' + Math.floor(100000 + Math.random() * 900000),
        serviceTypeEn: pendingAppointmentData.serviceTypeEn,
        serviceTypeHi: pendingAppointmentData.serviceTypeHi,
        date: pendingAppointmentData.date,
        timeSlot: pendingAppointmentData.timeSlot,
        meetLink: 'meet.google.com/shpa-astro-cons',
        bookingTime: new Date(),
        pricePaid: checkoutBookingFee
      };
      setActiveBookings(prev => [newBooking, ...prev]);
    } else {
      // If regular product checkout, clear cart
      setCart([]);
    }

    // Reset pending states and return home
    setCheckoutBookingFee(null);
    setPendingAppointmentData(null);
    setActiveView('dashboard');
  };

  // Order physical gold bound kundli book from the report view
  const handleOrderPhysicalBook = (product: AstroProduct) => {
    handleAddToCart(product);
  };

  return (
    <div className={`min-h-screen bg-transparent transition-colors duration-300 selection:bg-amber-500/20 selection:text-amber-950 overflow-x-hidden pb-16 font-sans ${isDark ? 'text-slate-200' : 'text-[#24221F]'}`}>
      
      {/* 1. Intro Selection Screen (Modal overlay) */}
      {!isIntroComplete && (
        <IntroScreen onSelect={handleIntroSubmit} isDark={isDark} />
      )}

      {/* Persistent Web Content once intro selection is complete */}
      {isIntroComplete && (
        <div className="relative">
          
          {/* Header persistent navigation */}
          <div className="print:hidden">
            <Header
              language={language}
              theme={theme}
              isDark={isDark}
              cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
              activeView={activeView}
              onLanguageChange={setLanguage}
              onThemeChange={setTheme}
              onCartToggle={() => setIsCartOpen(true)}
              onViewChange={setActiveView}
              onReset={() => {
                setIsIntroComplete(false);
                setBirthDetails(null);
                setAiAnalysis(null);
              }}
            />
          </div>

          {/* Main Content Area framed with layout sizing */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-36 relative z-10 min-h-[70vh]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                
                {/* Active View Router */}
                {activeView === 'dashboard' && (
                  <Dashboard language={language} onNavigate={setActiveView} isDark={isDark} />
                )}

                {activeView === 'kundli' && (
                  <div className="space-y-10">
                    {/* Render Kundli Input Form if no details submitted, otherwise show compiled Kundli Report */}
                    {!birthDetails ? (
                      <KundliForm
                        language={language}
                        onSubmit={handleKundliSubmit}
                        isLoading={isLoadingKundli}
                        isDark={isDark}
                      />
                    ) : (
                      <div className="space-y-6">
                        {/* Option to recalculate/go back */}
                        <div className={`flex justify-between items-center p-4 rounded-2xl border transition-all print:hidden ${isDark ? 'bg-slate-900/40 border-white/10 text-slate-300' : 'bg-white border-amber-950/10 text-amber-950 shadow-xs'}`}>
                          <div className="text-xs">
                            {language === 'hi' ? 'दिखा रहा है:' : 'Showing report for:'} <span className="font-bold text-amber-500">{birthDetails.name}</span> ({birthDetails.dob})
                          </div>
                          <button
                            id="btn-recalculate-kundli"
                            type="button"
                            onClick={() => {
                              setBirthDetails(null);
                              setAiAnalysis(null);
                            }}
                            className={`px-4 py-2 border rounded-xl text-xxs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${isDark ? 'bg-slate-950 hover:bg-slate-900 border-white/10 text-slate-300 hover:text-white' : 'bg-[#FAF6F0] hover:bg-black/5 border-amber-950/10 text-amber-950 hover:text-amber-900'}`}
                          >
                            {language === 'hi' ? 'नई कुंडली बनाएं' : 'Recalculate Kundli'}
                          </button>
                        </div>

                        {/* Generated Report Viewer */}
                        {panchang && planets && dashas && reportType && (
                          <KundliReport
                            language={language}
                            details={birthDetails}
                            panchang={panchang}
                            planets={planets}
                            dashas={dashas}
                            reportType={reportType}
                            aiAnalysis={aiAnalysis || undefined}
                            onOrderPhysicalBook={handleOrderPhysicalBook}
                            isDark={isDark}
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeView === 'marketplace' && (
                  <Marketplace
                    language={language}
                    products={products}
                    onAddToCart={handleAddToCart}
                    isDark={isDark}
                    onProductsChange={setProducts}
                  />
                )}

                {activeView === 'appointment' && (
                  <Appointments
                    language={language}
                    activeBookings={activeBookings}
                    onBookSlot={handleBookAppointment}
                    isDark={isDark}
                  />
                )}

                {activeView === 'checkout' && (
                  <Checkout
                    language={language}
                    cartItems={cart}
                    bookingFee={checkoutBookingFee || undefined}
                    onSuccess={handlePaymentSuccess}
                    onCancel={() => {
                      setCheckoutBookingFee(null);
                      setPendingAppointmentData(null);
                      setActiveView(checkoutBookingFee ? 'appointment' : 'marketplace');
                    }}
                    isDark={isDark}
                  />
                )}

              </motion.div>
            </AnimatePresence>
          </main>

          {/* Persistent AI Chatbot widget floating on bottom-right corner */}
          <div className="print:hidden">
            <Chatbot language={language} isDark={isDark} />
          </div>

          {/* Slide-out Cart panel overlay */}
          <Cart
            language={language}
            isOpen={isCartOpen}
            cartItems={cart}
            onClose={() => setIsCartOpen(false)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => {
              setIsCartOpen(false);
              setActiveView('checkout');
            }}
            isDark={isDark}
          />

          {/* Universal Divine Footer */}
          <footer className={`mt-20 border-t py-10 relative transition-colors duration-300 print:hidden ${isDark ? 'border-white/10 bg-slate-950/60 text-slate-400' : 'border-amber-950/10 bg-[#FAF6F0] text-amber-950/70'}`}>
            <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-mono uppercase tracking-widest">
                  {language === 'hi' 
                    ? '© २०२६ श्री हरिप्रिया ज्योतिष केंद्र • सर्वाधिकार सुरक्षित' 
                    : '© 2026 SHR HARI PRIYA ASTROLOGY CENTRE • ALL RIGHTS RESERVED'}
                </p>
                <p className="text-[10px] font-sans text-amber-600/80 font-bold tracking-wider">
                  Developed & Designed by AarvikTechLabs
                </p>
              </div>
              <div className="flex justify-center gap-6 text-[10px] font-mono">
                <a href="#terms" className={`hover:text-amber-500 transition-colors ${isDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Terms of Divine Service</a>
                <a href="#privacy" className={`hover:text-amber-500 transition-colors ${isDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Privacy Sockets</a>
                <a href="#contact" className={`hover:text-amber-500 transition-colors ${isDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Temple Contact</a>
              </div>
            </div>
          </footer>

        </div>
      )}

    </div>
  );
}
