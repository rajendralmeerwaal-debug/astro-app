import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, Star, Compass, ShoppingCart, 
  Printer, ChevronLeft, ChevronRight, ShieldCheck
} from 'lucide-react';
import { 
  LanguageType, BirthDetails, AstroProduct 
} from '../types';
import { 
  PanchangInfo, PlanetCoordinate, DashaInfo, 
  buildKundliChartMap, generateAll60Pages 
} from '../utils/astrology';

interface KundliReportProps {
  language: LanguageType;
  details: BirthDetails;
  panchang: PanchangInfo;
  planets: PlanetCoordinate[];
  dashas: DashaInfo[];
  reportType: 'brief' | 'full';
  aiAnalysis?: string;
  onOrderPhysicalBook: (product: AstroProduct) => void;
  isDark?: boolean;
}

export default function KundliReport({
  language,
  details,
  panchang,
  planets,
  dashas,
  reportType,
  aiAnalysis,
  onOrderPhysicalBook,
  isDark
}: KundliReportProps) {
  
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState<'view' | 'ai'>('view');

  const maxPages = reportType === 'full' ? 60 : 5;
  const pagesData = generateAll60Pages(details, panchang, planets, dashas, reportType);
  const activePageObj = pagesData.find(p => p.pageNumber === currentPage) || pagesData[0];

  const chartMap = buildKundliChartMap(planets);

  // SVG Vedic Chart Renderer
  const renderVedicChart = (title: string, planetsList: PlanetCoordinate[]) => {
    const localMap = buildKundliChartMap(planetsList);
    
    // Position coordinates for house text (planets) and house number labels
    // Format: [HouseNum]: { plX, plY, numX, numY }
    const houseCoords: { [key: number]: { plX: number; plY: number; numX: number; numY: number } } = {
      1: { plX: 200, plY: 130, numX: 200, numY: 80 },
      2: { plX: 130, plY: 70, numX: 165, numY: 80 },
      3: { plX: 70, plY: 130, numX: 120, numY: 120 },
      4: { plX: 135, plY: 200, numX: 120, numY: 180 },
      5: { plX: 70, plY: 270, numX: 120, numY: 280 },
      6: { plX: 130, plY: 330, numX: 165, numY: 320 },
      7: { plX: 200, plY: 270, numX: 200, numY: 320 },
      8: { plX: 270, plY: 330, numX: 235, numY: 320 },
      9: { plX: 330, plY: 270, numX: 280, numY: 280 },
      10: { plX: 265, plY: 200, numX: 280, numY: 180 },
      11: { plX: 330, plY: 130, numX: 280, numY: 120 },
      12: { plX: 270, plY: 70, numX: 235, numY: 80 },
    };

    return (
      <div className="flex flex-col items-center bg-white border border-amber-950/15 p-4 rounded-3xl shadow-sm max-w-sm mx-auto">
        <p className="text-xs font-serif font-bold text-amber-800 mb-3 uppercase tracking-widest">{title}</p>
        <svg viewBox="0 0 400 400" className="w-full max-w-[240px] aspect-square text-amber-950">
          {/* Outer Square */}
          <rect x="10" y="10" width="380" height="380" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-20" />
          
          {/* Diagonals */}
          <line x1="10" y1="10" x2="390" y2="390" stroke="currentColor" strokeWidth="1.5" className="opacity-10" />
          <line x1="10" y1="390" x2="390" y2="10" stroke="currentColor" strokeWidth="1.5" className="opacity-10" />
          
          {/* Inner Diamond */}
          <line x1="200" y1="10" x2="390" y2="200" stroke="currentColor" strokeWidth="1.5" className="opacity-20" />
          <line x1="390" y1="200" x2="200" y2="390" stroke="currentColor" strokeWidth="1.5" className="opacity-20" />
          <line x1="200" y1="390" x2="10" y2="200" stroke="currentColor" strokeWidth="1.5" className="opacity-20" />
          <line x1="10" y1="200" x2="200" y2="10" stroke="currentColor" strokeWidth="1.5" className="opacity-20" />

          {/* Render House Labels and Planetary Positions */}
          {Object.entries(houseCoords).map(([houseStr, coord]) => {
            const hNum = parseInt(houseStr);
            const pls = localMap[hNum] || [];
            
            return (
              <g key={hNum}>
                {/* House Number Label */}
                <text x={coord.numX} y={coord.numY} fill="#b45309" fontSize="12" fontWeight="bold" textAnchor="middle" className="opacity-80">
                  {hNum}
                </text>
                
                {/* House Planets list */}
                {pls.length > 0 && (
                  <text x={coord.plX} y={coord.plY} fill="#1c1917" fontSize="11" fontWeight="bold" textAnchor="middle">
                    {pls.map((pl, pIdx) => (
                      <tspan key={pIdx} x={coord.plX} dy={pIdx === 0 ? 0 : 13}>
                        {pl}
                      </tspan>
                    ))}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <p className="text-[9px] text-amber-950/40 mt-3 text-center font-mono uppercase tracking-widest">
          {language === 'hi' ? 'उत्तर भारतीय पद्धति चार्ट' : 'North Indian Grid Standard'}
        </p>
      </div>
    );
  };

  const handlePrint = () => {
    window.print();
  };

  // Mock Astro Product details for the physical printed Kundli book
  const printedKundliBook: AstroProduct = {
    id: 'printed_kundli_gold_v2',
    nameEn: 'Laminated Gold Embossed Kundli Book (60 Pages)',
    nameHi: 'स्वर्ण मुद्रित ६०-पृष्ठीय भव्य जन्मपत्री ग्रन्थ',
    descriptionEn: 'Premium bound leather-finish astrology diary detailing all 60 pages of planetary charts, Shodashvargas, and 5-year forecasts customized with physical gold embossing.',
    descriptionHi: 'चमड़े के आवरण से बंधी शानदार और सुंदर मुद्रित जन्मपत्रिका डायरी, जिसमें सभी ६० पृष्ठों की गणनाएं और ५ वर्षों के विस्तृत भविष्यफल शामिल हैं।',
    category: 'printed_kundli',
    priceINR: 1101,
    rating: 4.9,
    reviewCount: 382,
    image: 'https://images.unsplash.com/photo-1605281317010-fe5ffe798156?w=400&auto=format&fit=crop&q=80',
    benefitsEn: [
      'Gold embossed cover personalized with your name',
      'Handcrafted under direct auspices of Acharya Shastri',
      'Perfect remedial keepsake for permanent energy protection'
    ],
    benefitsHi: [
      'आपके नाम के साथ वैयक्तिकृत स्वर्ण उभरा हुआ आवरण',
      'आचार्य शास्त्री जी के शुभ निर्देशन में सिद्ध',
      'स्थायी सुख-समृद्धि और सुरक्षा के लिए एक दिव्य उपहार'
    ],
    specificationEn: { 'Paper Quality': '120 GSM Royal Ivory', 'Binding': 'Leatherette Hardbound', 'Free Shipping': 'All over India' },
    specificationHi: { 'कागज की गुणवत्ता': '१२० जीएसएम रॉयल आइवरी', 'बाइंडिंग': 'लेदरेट हार्डबाउंड', 'शिपिंग': 'पूरे भारत में निशुल्क' }
  };

  return (
    <>
      {/* Screen Layout - Hidden during printing */}
      <div className="print:hidden">
        <div id="kundli-report-main" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-sans">
          
          {/* Sidebar navigation for pages - Desktop */}
          <div id="report-sidebar" className="hidden lg:block lg:col-span-3 bg-white/70 border border-amber-950/10 rounded-3xl p-5 sticky top-24 max-h-[80vh] overflow-y-auto shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-amber-950 font-bold border-b border-amber-950/10 pb-3">
              <BookOpen className="w-4 h-4 text-amber-700" />
              <span className="text-xs uppercase tracking-widest font-mono">
                {language === 'hi' ? 'विशेष पन्ने' : 'Report Chapters'}
              </span>
            </div>
            <div className="space-y-1.5">
              {pagesData.slice(0, maxPages).map((p) => (
                <button
                  key={p.pageNumber}
                  id={`side-page-btn-${p.pageNumber}`}
                  type="button"
                  onClick={() => setCurrentPage(p.pageNumber)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                    currentPage === p.pageNumber
                      ? 'bg-amber-600/10 text-amber-900 border border-amber-600/20 shadow-xs'
                      : 'text-amber-950/55 hover:text-amber-950 hover:bg-white'
                  }`}
                >
                  <span className="truncate max-w-[150px]">
                    {language === 'hi' ? p.chapterTitleHi : p.chapterTitleEn}
                  </span>
                  <span className="font-mono text-[9px] opacity-40">P. {p.pageNumber}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Report Body */}
          <div id="report-body" className="lg:col-span-9 space-y-6">
            
            {/* Tab Selection */}
            <div className="flex items-center gap-4 border-b border-amber-950/10 pb-1">
              <button
                id="tab-view-kundli"
                type="button"
                onClick={() => setActiveTab('view')}
                className={`pb-3 text-xs uppercase tracking-widest font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'view'
                    ? 'border-amber-600 text-amber-800'
                    : 'border-transparent text-amber-950/50 hover:text-amber-950'
                }`}
              >
                <Compass className="w-4 h-4" />
                {language === 'hi' ? 'वैदिक पंचांग एवं पत्रक' : 'Vedic Panchang & Pages'}
              </button>
              <button
                id="tab-view-ai"
                type="button"
                onClick={() => setActiveTab('ai')}
                className={`pb-3 text-xs uppercase tracking-widest font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'ai'
                    ? 'border-amber-600 text-amber-800'
                    : 'border-transparent text-amber-950/50 hover:text-amber-950'
                }`}
              >
                <Star className="w-4 h-4 text-amber-600" />
                {language === 'hi' ? 'आचार्य एआई व्याख्या' : 'Acharya AI Commentary'}
              </button>
            </div>

            {activeTab === 'view' ? (
              <div className="space-y-6">
                
                {/* Book Simulation Reader */}
                <div id="book-simulation-reader" className="bg-white/80 backdrop-blur-md border border-amber-950/10 rounded-3xl shadow-md p-6 sm:p-8 relative">
                  <div className="flex items-center justify-between border-b border-amber-950/10 pb-4 mb-6 text-amber-950/40 text-xs font-mono">
                    <div className="flex items-center gap-1.5 uppercase font-bold text-amber-950/80">
                      <Compass className="w-4 h-4 text-amber-600 animate-spin-slow" />
                      {language === 'hi' ? activePageObj.chapterTitleHi : activePageObj.chapterTitleEn}
                    </div>
                    <div>{language === 'hi' ? `पृष्ठ ${currentPage} / ${maxPages}` : `Page ${currentPage} of ${maxPages}`}</div>
                  </div>

                  {/* Dynamic Page Content Renderer */}
                  <div id="active-report-page-content" className="max-w-none text-amber-950/80 min-h-[300px] mb-8">
                    
                    {/* Draw D-1 or D-9 chart inside respective pages */}
                    {((reportType === 'brief' && currentPage === 4) || (reportType === 'full' && currentPage === 4)) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-6">
                        {renderVedicChart(language === 'hi' ? 'लग्न कुण्डली (D-1)' : 'Lagna Chart (D-1)', planets)}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-amber-800 uppercase font-mono tracking-widest">{language === 'hi' ? 'चार्ट समीक्षा' : 'Grid Interpretations'}</h4>
                          <p className="text-xs text-amber-950/70 leading-relaxed font-light">
                            {language === 'hi' 
                              ? 'प्रथम भाव (लग्न) में स्थित ग्रह जातक के संपूर्ण जीवन की नींव हैं। इस चार्ट में ग्रह स्थितियां मजबूत इच्छाशक्ति और जीवन में सतत समृद्धि के योग बनाती हैं।' 
                              : 'The D-1 Lagna Chart dictates your physical manifestation. Having favorable planets in key quadrants (Kendra) indicates high protective celestial grids.'}
                          </p>
                        </div>
                      </div>
                    )}

                    {reportType === 'full' && currentPage === 5 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-6">
                        {renderVedicChart(language === 'hi' ? 'नवांश कुण्डली (D-9)' : 'Navamsha Chart (D-9)', planets.slice().reverse())}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-amber-800 uppercase font-mono tracking-widest">{language === 'hi' ? 'आत्मिक समीक्षा' : 'Soul Alignment Analysis'}</h4>
                          <p className="text-xs text-amber-950/70 leading-relaxed font-light">
                            {language === 'hi' 
                              ? 'नवांश कुंडली (D-9) आपके वैवाहिक जीवन, भाग्य की तीव्रता और आध्यात्मिक परिपक्वता को दर्शाती है।' 
                              : 'The Navamsha is the core division of strength. A powerful D-9 suggests immense luck and dynamic financial scaling post-nuptials.'}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Render normal text with markdown support (simple rendering) */}
                    <div className="space-y-4 whitespace-pre-wrap text-sm leading-relaxed text-amber-950/80 font-light font-sans">
                      {language === 'hi' ? activePageObj.contentHi : activePageObj.contentEn}
                    </div>

                    {/* Draw Planetary Coordinates Table specifically on Page 3 or 6 */}
                    {((reportType === 'brief' && currentPage === 3) || (reportType === 'full' && (currentPage === 3 || currentPage === 6))) && (
                      <div className="mt-6 overflow-x-auto rounded-xl border border-amber-950/10 bg-white">
                        <table className="w-full text-left text-xs divide-y divide-amber-950/10">
                          <thead className="bg-[#FAF6F0] text-amber-800 font-mono">
                            <tr>
                              <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'ग्रह नाम' : 'Planet'}</th>
                              <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'भोगांश (डिग्री)' : 'Longitude'}</th>
                              <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'राशि' : 'Zodiac Sign'}</th>
                              <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'अवस्था' : 'Dignity'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-amber-950/5 font-mono text-amber-950/80">
                            {planets.map((p, idx) => (
                              <tr key={idx} className="hover:bg-amber-600/5">
                                <td className="p-3 font-bold text-amber-950">{language === 'hi' ? p.nameHi : p.nameEn}</td>
                                <td className="p-3 text-amber-700">{p.degree} {p.retrograde && <span className="text-red-600 text-[10px] font-bold">(R)</span>}</td>
                                <td className="p-3 text-amber-900">{p.sign}</td>
                                <td className="p-3 text-amber-950/60">{language === 'hi' ? p.stateHi : p.stateEn}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Navigation Controls */}
                  <div id="report-page-controls" className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-amber-950/10 pt-6">
                    <div className="flex items-center gap-2">
                      <button
                        id="prev-page-btn"
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        className="p-2.5 rounded-xl border border-amber-950/10 hover:bg-white text-amber-950 disabled:opacity-40 transition-all cursor-pointer font-bold"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono text-amber-950/50">
                        {language === 'hi' ? `पन्ना ${currentPage} / ${maxPages}` : `Page ${currentPage} of ${maxPages}`}
                      </span>
                      <button
                        id="next-page-btn"
                        type="button"
                        disabled={currentPage === maxPages}
                        onClick={() => setCurrentPage(prev => Math.min(maxPages, prev + 1))}
                        className="p-2.5 rounded-xl border border-amber-950/10 hover:bg-white text-amber-950 disabled:opacity-40 transition-all cursor-pointer font-bold"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id="print-report-btn"
                        type="button"
                        onClick={handlePrint}
                        className="px-4 py-2.5 bg-white hover:bg-amber-600/10 border border-amber-950/10 text-amber-900 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer uppercase tracking-widest font-mono"
                      >
                        <Printer className="w-4 h-4 text-amber-700" />
                        <span>{language === 'hi' ? 'प्रिंट जन्मपत्री' : 'Print PDF'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Premium CTA for Printed Laminated Gold Bound Kundli Book */}
                {reportType === 'full' && (
                  <motion.div
                    id="printed-book-cta"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/80 border border-amber-950/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-sm"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                      <Star className="w-36 h-36 text-amber-600" />
                    </div>
                    <div className="space-y-2 max-w-xl text-center md:text-left">
                      <span className="px-3 py-1 bg-amber-600/10 border border-amber-600/20 text-amber-800 rounded-full text-[9px] font-mono uppercase tracking-widest">
                        {language === 'hi' ? 'विशेष मुद्रित उपहार' : 'Authentic Physical Remedy'}
                      </span>
                      <h3 className="text-lg font-serif font-bold text-amber-950 uppercase tracking-wider">
                        {language === 'hi' ? printedKundliBook.nameHi : printedKundliBook.nameEn}
                      </h3>
                      <p className="text-xs text-amber-950/60 leading-relaxed font-light">
                        {language === 'hi' ? printedKundliBook.descriptionHi : printedKundliBook.descriptionEn}
                      </p>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-2 shrink-0">
                      <span className="text-xl font-bold text-amber-950 font-mono">₹{printedKundliBook.priceINR}</span>
                      <button
                        id="btn-add-printed-book-to-cart"
                        type="button"
                        onClick={() => onOrderPhysicalBook(printedKundliBook)}
                        className="px-5 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs uppercase tracking-widest transition-colors flex items-center gap-2 cursor-pointer shadow-md"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        <span>{language === 'hi' ? 'पुस्तक आर्डर करें' : 'Order Physical Book'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}

              </div>
            ) : (
              /* AI Commentary Tab */
              <div id="ai-commentary-tab-content" className="bg-white/80 border border-amber-950/10 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/50 border border-amber-950/10 rounded-2xl">
                    <Compass className="w-6 h-6 text-amber-600 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-light uppercase tracking-widest text-amber-950">
                      {language === 'hi' ? 'आचार्य शास्त्री जी के एआई सहायक द्वारा समीक्षा' : 'Deep Celestial Chart Commentary'}
                    </h3>
                    <p className="text-xs text-amber-950/50 font-light">
                      {language === 'hi' ? 'वैदिक सुत्रों और कृत्रिम बुद्धिमत्ता (AI) के सम्मिश्रण से तैयार सूक्ष्म जन्म विश्लेषण।' : 'Dynamic, fully individualized analysis calculated by matching ancient Sutras with AI reasoning.'}
                    </p>
                  </div>
                </div>

                <div className="max-w-none text-amber-950/80 text-sm leading-relaxed whitespace-pre-wrap bg-[#FAF6F0] border border-amber-950/5 rounded-2xl p-5 font-sans">
                  {aiAnalysis || (
                    <div className="flex flex-col items-center justify-center py-10 space-y-3">
                      <div className="w-8 h-8 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
                      <p className="text-xs text-amber-950/40 font-mono uppercase">{language === 'hi' ? 'आकाशगंगा संरेखण डिकोड कर रहे हैं...' : 'Decoding celestial planetary degrees...'}</p>
                    </div>
                  )}
                </div>

                <div className="bg-amber-600/5 border border-amber-600/20 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-800">
                  <ShieldCheck className="w-5 h-5 shrink-0 text-amber-600" />
                  <p className="leading-relaxed font-light">
                    {language === 'hi' 
                      ? 'यह व्याख्या आपके जन्म समय के अक्षांश, देशांतर और लग्न बलो पर आधारित है। अपने विशिष्ट और व्यक्तिगत जीवन प्रश्नों के समाधान के लिए आप सीधे आचार्य शास्त्री जी से परामर्श भी बुक कर सकते हैं।' 
                      : 'This customized commentary is based strictly on your exact longitude, latitude, and Lagna Strengths. For direct human guidance on critical lifepoints, consider booking a personal 1-on-1 session with Acharya Shastri.'}
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Multi-Page High-Fidelity Print Container */}
      <div id="print-report-container" className="hidden print:block text-stone-900 bg-white">
        {pagesData.slice(0, maxPages).map((p) => (
          <div key={p.pageNumber} className="print-page border-b border-stone-100 p-12 min-h-[297mm] flex flex-col justify-between" style={{ pageBreakAfter: 'always', breakAfter: 'page' }}>
            {/* Print Header */}
            <div className="flex justify-between items-center border-b border-amber-950/20 pb-3 mb-8 text-[10px] font-mono text-amber-950/50 uppercase tracking-widest">
              <div>Sri Hari Priya Astro Kendra - Divine Birth Book</div>
              <div>Page {p.pageNumber} of {maxPages}</div>
            </div>

            {/* Print Main Body */}
            <div className="flex-1 space-y-6">
              <h2 className="text-xl font-serif font-bold text-amber-800 uppercase tracking-widest border-b border-amber-950/5 pb-2">
                {language === 'hi' ? p.chapterTitleHi : p.chapterTitleEn}
              </h2>

              {/* Specific page contents, e.g. D-1 or D-9 chart */}
              {((reportType === 'brief' && p.pageNumber === 4) || (reportType === 'full' && p.pageNumber === 4)) && (
                <div className="no-break-inside my-8 flex justify-center">
                  {renderVedicChart(language === 'hi' ? 'लग्न कुण्डली (D-1)' : 'Lagna Chart (D-1)', planets)}
                </div>
              )}

              {reportType === 'full' && p.pageNumber === 5 && (
                <div className="no-break-inside my-8 flex justify-center">
                  {renderVedicChart(language === 'hi' ? 'नवांश कुण्डली (D-9)' : 'Navamsha Chart (D-9)', planets.slice().reverse())}
                </div>
              )}

              {/* Render normal text block formatted beautifully */}
              <div className="text-sm leading-relaxed text-stone-800 whitespace-pre-wrap font-serif">
                {language === 'hi' ? p.contentHi : p.contentEn}
              </div>

              {/* Draw coordinates table specifically on Page 3 in brief, or Page 3/6 in full */}
              {((reportType === 'brief' && p.pageNumber === 3) || (reportType === 'full' && (p.pageNumber === 3 || p.pageNumber === 6))) && (
                <div className="no-break-inside mt-8 border border-amber-950/15 rounded-xl overflow-hidden bg-white max-w-2xl mx-auto">
                  <table className="w-full text-left text-xs divide-y divide-amber-950/10">
                    <thead className="bg-[#FAF6F0] text-amber-800 font-mono">
                      <tr>
                        <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'ग्रह नाम' : 'Planet'}</th>
                        <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'भोगांश (डिग्री)' : 'Longitude'}</th>
                        <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'राशि' : 'Zodiac Sign'}</th>
                        <th className="p-3 font-bold uppercase tracking-wider">{language === 'hi' ? 'अवस्था' : 'Dignity'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-950/5 font-mono text-stone-800">
                      {planets.map((pl, plIdx) => (
                        <tr key={plIdx}>
                          <td className="p-3 font-bold text-amber-900">{language === 'hi' ? pl.nameHi : pl.nameEn}</td>
                          <td className="p-3 text-stone-700">{pl.degree} {pl.retrograde && <span className="text-red-600 font-bold">(R)</span>}</td>
                          <td className="p-3 text-stone-800">{pl.sign}</td>
                          <td className="p-3 text-stone-600">{language === 'hi' ? pl.stateHi : pl.stateEn}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Print Footer */}
            <div className="border-t border-amber-950/20 pt-4 mt-8 text-center text-[9px] font-mono text-amber-950/40 flex flex-col items-center gap-1">
              <div>© {new Date().getFullYear()} Sri Hari Priya Astro Kendra. Sarvadhikar Surakshit.</div>
              <div className="text-[8px] tracking-widest text-amber-800 font-bold uppercase">Developed & Designed by AarvikTechLabs | Powered by Aarvik Tech Labs</div>
            </div>
          </div>
        ))}

        {/* Append AI Commentary as additional printable pages at the end of the book if present */}
        {(() => {
          if (!aiAnalysis) return null;
          // Split by headers or numbered sections so each major topic gets its own printed page
          const rawParts = aiAnalysis.split(/(?=### |#### |## |\d\.\s|१\.\s)/g);
          const validParts: string[] = [];
          let currentPart = "";
          for (const part of rawParts) {
            if (!part.trim()) continue;
            if (part.length < 150 && currentPart) {
              currentPart += "\n\n" + part;
            } else {
              if (currentPart) validParts.push(currentPart);
              currentPart = part;
            }
          }
          if (currentPart) validParts.push(currentPart);

          const aiPages = validParts.map((content, idx) => ({
            sectionId: idx + 1,
            content: content.trim()
          }));

          return aiPages.map((sec) => (
            <div key={sec.sectionId} className="print-page border-b border-stone-100 p-12 min-h-[297mm] flex flex-col justify-between" style={{ pageBreakAfter: 'always', breakAfter: 'page' }}>
              <div className="flex justify-between items-center border-b border-amber-950/20 pb-3 mb-8 text-[10px] font-mono text-amber-950/50 uppercase tracking-widest">
                <div>Sri Hari Priya Astro Kendra - Acharya AI Commentary</div>
                <div>Page {maxPages + sec.sectionId} of {maxPages + aiPages.length}</div>
              </div>

              <div className="flex-1 space-y-6">
                <h2 className="text-xl font-serif font-bold text-amber-800 uppercase tracking-widest border-b border-amber-950/5 pb-2">
                  {language === 'hi' 
                    ? `आचार्य एआई सूक्ष्म व्याख्या - भाग ${sec.sectionId}` 
                    : `Acharya AI Divine Insights - Part ${sec.sectionId}`}
                </h2>
                <div className="text-sm leading-relaxed text-stone-800 whitespace-pre-wrap font-serif bg-amber-50/5 p-6 rounded-2xl border border-amber-950/10">
                  {sec.content}
                </div>
              </div>

              <div className="border-t border-amber-950/20 pt-4 mt-8 text-center text-[9px] font-mono text-amber-950/40 flex flex-col items-center gap-1">
                <div>© {new Date().getFullYear()} Sri Hari Priya Astro Kendra. Sarvadhikar Surakshit.</div>
                <div className="text-[8px] tracking-widest text-amber-800 font-bold uppercase">Developed & Designed by AarvikTechLabs | Powered by Aarvik Tech Labs</div>
              </div>
            </div>
          ));
        })()}
      </div>
    </>
  );
}
