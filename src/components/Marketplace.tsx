import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, SlidersHorizontal, ShoppingCart, Star, ShieldCheck, 
  Sparkles, Check, Info, X, Compass, Globe, Plus, Trash2, Edit3, Save, Coins, Folder
} from 'lucide-react';
import { LanguageType, AstroProduct } from '../types';

interface MarketplaceProps {
  language: LanguageType;
  products: AstroProduct[];
  onAddToCart: (product: AstroProduct) => void;
  isDark?: boolean;
  onProductsChange?: (products: AstroProduct[]) => void;
}

export default function Marketplace({ 
  language, 
  products, 
  onAddToCart, 
  isDark,
  onProductsChange 
}: MarketplaceProps) {
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBenefit, setSelectedBenefit] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<AstroProduct | null>(null);

  // Seller CRUD Portal States
  const [isSellerMode, setIsSellerMode] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AstroProduct | null>(null);
  
  // Form Fields State
  const [formNameEn, setFormNameEn] = useState('');
  const [formNameHi, setFormNameHi] = useState('');
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formCategory, setFormCategory] = useState<'gemstone' | 'rudraksha' | 'accessory' | 'printed_kundli'>('accessory');
  const [formImage, setFormImage] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [formDescHi, setFormDescHi] = useState('');
  const [formBenefitsEn, setFormBenefitsEn] = useState('');
  const [formBenefitsHi, setFormBenefitsHi] = useState('');
  const [formSpecKey1, setFormSpecKey1] = useState('');
  const [formSpecVal1, setFormSpecVal1] = useState('');
  const [formSpecKey2, setFormSpecKey2] = useState('');
  const [formSpecVal2, setFormSpecVal2] = useState('');

  // Delete Confirmation State
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  // Predefined image suggestions for easier product creation
  const sampleImages = [
    { name: 'Gemstone Orange', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&auto=format&fit=crop&q=80' },
    { name: 'Gemstone Blue', url: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&auto=format&fit=crop&q=80' },
    { name: 'Rudraksha Bead', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&auto=format&fit=crop&q=80' },
    { name: 'Sacred Sphatik', url: 'https://images.unsplash.com/photo-1596942509397-23522744e71d?w=400&auto=format&fit=crop&q=80' },
    { name: 'Temple Diya', url: 'https://images.unsplash.com/photo-1545128485-c400e7702796?w=400&auto=format&fit=crop&q=80' },
    { name: 'Gold Coins', url: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=400&auto=format&fit=crop&q=80' }
  ];

  // Available benefits list for filtering
  const benefitsEnList = ["All", "Career & Wealth", "Marriage & Love", "Focus & Peace", "Health Protection"];
  const benefitsHiList = ["सभी", "करियर और धन", "विवाह और प्रेम", "एकाग्रता और शांति", "स्वास्थ्य सुरक्षा"];

  const benefitsMapping: { [key: string]: string } = {
    "Career & Wealth": "wealth",
    "Marriage & Love": "love",
    "Focus & Peace": "peace",
    "Health Protection": "health",
    "सभी": "all",
    "करियर और धन": "wealth",
    "विवाह और प्रेम": "love",
    "एकाग्रता और शांति": "peace",
    "स्वास्थ्य सुरक्षा": "health"
  };

  const filteredProducts = products.filter((p) => {
    // 1. Category Filter
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;

    // 2. Search Term Filter
    const searchString = `${p.nameEn} ${p.nameHi} ${p.descriptionEn} ${p.descriptionHi}`.toLowerCase();
    if (searchTerm && !searchString.includes(searchTerm.toLowerCase())) return false;

    // 3. Benefit Tag Filter
    if (selectedBenefit !== 'all' && selectedBenefit !== 'All' && selectedBenefit !== 'सभी') {
      const mappedVal = benefitsMapping[selectedBenefit];
      const joinedBenefits = [...p.benefitsEn, ...p.benefitsHi].join(" ").toLowerCase();
      if (mappedVal && !joinedBenefits.includes(mappedVal)) return false;
    }

    return true;
  });

  // Open Form to Add New Product
  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setFormNameEn('');
    setFormNameHi('');
    setFormPrice(1500);
    setFormCategory('accessory');
    setFormImage(sampleImages[2].url);
    setFormDescEn('A divine sacred offering energized with authentic Vedic mantras for peace and prosperity.');
    setFormDescHi('शांति और समृद्धि के लिए प्रामाणिक वैदिक मंत्रों से सिद्ध एक दिव्य पवित्र भेंट।');
    setFormBenefitsEn('Brings deep peace, Enhances positive vibrations, Purifies space');
    setFormBenefitsHi('गहरी शांति लाता है, सकारात्मक ऊर्जा बढ़ाता है, स्थान शुद्ध करता है');
    setFormSpecKey1('Origin');
    setFormSpecVal1('Himalayas');
    setFormSpecKey2('Deity');
    setFormSpecVal2('Lord Shiva');
    setIsFormModalOpen(true);
  };

  // Open Form to Edit Existing Product
  const handleOpenEditForm = (p: AstroProduct, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent modal click
    setEditingProduct(p);
    setFormNameEn(p.nameEn);
    setFormNameHi(p.nameHi);
    setFormPrice(p.priceINR);
    setFormCategory(p.category);
    setFormImage(p.image);
    setFormDescEn(p.descriptionEn);
    setFormDescHi(p.descriptionHi);
    setFormBenefitsEn(p.benefitsEn.join(', '));
    setFormBenefitsHi(p.benefitsHi.join(', '));
    
    // Parse specs safely
    const specEnKeys = Object.keys(p.specificationEn || {});
    setFormSpecKey1(specEnKeys[0] || 'Origin');
    setFormSpecVal1(p.specificationEn?.[specEnKeys[0]] || '');
    setFormSpecKey2(specEnKeys[1] || 'Deity');
    setFormSpecVal2(p.specificationEn?.[specEnKeys[1]] || '');
    
    setIsFormModalOpen(true);
  };

  // Save Add/Edit form
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onProductsChange) return;

    const parsedBenefitsEn = formBenefitsEn.split(',').map(b => b.trim()).filter(Boolean);
    const parsedBenefitsHi = formBenefitsHi.split(',').map(b => b.trim()).filter(Boolean);

    const specEn: { [key: string]: string } = {};
    const specHi: { [key: string]: string } = {};
    if (formSpecKey1) {
      specEn[formSpecKey1] = formSpecVal1;
      // Prepopulate Hindi labels mapping for simplicity
      const specHiKey = formSpecKey1.toLowerCase() === 'origin' ? 'उत्पत्ति' : (formSpecKey1.toLowerCase() === 'deity' ? 'देवता' : formSpecKey1);
      specHi[specHiKey] = formSpecVal1;
    }
    if (formSpecKey2) {
      specEn[formSpecKey2] = formSpecVal2;
      const specHiKey2 = formSpecKey2.toLowerCase() === 'origin' ? 'उत्पत्ति' : (formSpecKey2.toLowerCase() === 'deity' ? 'देवता' : formSpecKey2);
      specHi[specHiKey2] = formSpecVal2;
    }

    if (editingProduct) {
      // Edit logic
      const updatedList = products.map(p => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            nameEn: formNameEn,
            nameHi: formNameHi,
            priceINR: Number(formPrice),
            category: formCategory,
            image: formImage,
            descriptionEn: formDescEn,
            descriptionHi: formDescHi,
            benefitsEn: parsedBenefitsEn,
            benefitsHi: parsedBenefitsHi,
            specificationEn: specEn,
            specificationHi: specHi
          };
        }
        return p;
      });
      onProductsChange(updatedList);
    } else {
      // Add logic
      const newProduct: AstroProduct = {
        id: 'user_prod_' + Date.now(),
        nameEn: formNameEn,
        nameHi: formNameHi,
        priceINR: Number(formPrice),
        category: formCategory,
        image: formImage,
        descriptionEn: formDescEn,
        descriptionHi: formDescHi,
        benefitsEn: parsedBenefitsEn,
        benefitsHi: parsedBenefitsHi,
        specificationEn: specEn,
        specificationHi: specHi,
        rating: 5.0,
        reviewCount: 1
      };
      onProductsChange([newProduct, ...products]);
    }

    setIsFormModalOpen(false);
    setEditingProduct(null);
  };

  // Delete product
  const handleDeleteProduct = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!onProductsChange) return;
    const updated = products.filter(p => p.id !== productId);
    onProductsChange(updated);
    setDeletingProductId(null);
  };

  return (
    <div id="astro-marketplace-container" className="space-y-8 pb-10">
      
      {/* Banner / Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-950/10 pb-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-800 text-xs font-mono uppercase tracking-[0.2em]">
            <ShieldCheck className="w-4 h-4 text-amber-700" />
            {language === 'hi' ? '१००% शुद्ध और सिद्ध उपचारात्मक सामग्रियां' : '100% Certified & Energized Remedial Goods'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-light uppercase tracking-widest text-amber-950">
            {language === 'hi' ? 'श्री हरिप्रिया देव सामग्री बाज़ार' : 'Divine Astro Marketplace'}
          </h2>
          <p className="text-xs text-amber-950/60 font-light">
            {language === 'hi'
              ? 'आचार्य जी द्वारा अभिमंत्रित और शुद्ध किए गए रत्न, रुद्राक्ष और अध्यात्मिक सामान। अपनी कुंडली के अनुकूल वस्तु धारण करें।'
              : 'Authentic gemstones, sacred rudrakshas, and vastu materials, ritualistically energized by Acharya Shastri Ji.'}
          </p>
        </div>

        {/* Dynamic CRUD Toggle (Seller Portal) */}
        {onProductsChange && (
          <div className="flex items-center self-start md:self-center">
            <button
              id="btn-seller-portal-toggle"
              type="button"
              onClick={() => setIsSellerMode(!isSellerMode)}
              className={`px-4 py-2.5 rounded-2xl text-xxs font-black uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2 border shadow-xs ${
                isSellerMode
                  ? 'bg-amber-600 text-white border-amber-500 shadow-md shadow-amber-600/10 hover:bg-amber-700'
                  : 'bg-amber-50 hover:bg-amber-100/50 text-amber-950 border-amber-950/10'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isSellerMode ? (language === 'hi' ? 'ग्राहक दृश्य' : 'Buyer View') : (language === 'hi' ? 'विक्रेता पोर्टल (CRUD)' : 'Seller Portal (CRUD)')}</span>
            </button>
          </div>
        )}
      </div>

      {/* Seller Dashboard Stats Panel (Visible only in Seller Mode) */}
      {isSellerMode && (
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-gradient-to-r from-amber-600/5 via-amber-950/5 to-amber-600/5 rounded-3xl border border-amber-600/20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/50 p-4 rounded-2xl border border-amber-950/5 flex flex-col justify-between">
            <span className="text-[10px] text-amber-950/50 uppercase font-mono">{language === 'hi' ? 'कुल उत्पाद' : 'Total Inventory'}</span>
            <span className="text-2xl font-black text-amber-950 font-mono">{products.length}</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-amber-950/5 flex flex-col justify-between">
            <span className="text-[10px] text-amber-950/50 uppercase font-mono">{language === 'hi' ? 'प्राकृतिक रत्न' : 'Total Gemstones'}</span>
            <span className="text-2xl font-black text-amber-950 font-mono">{products.filter(p => p.category === 'gemstone').length}</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-amber-950/5 flex flex-col justify-between">
            <span className="text-[10px] text-amber-950/50 uppercase font-mono">{language === 'hi' ? 'सिद्ध रुद्राक्ष' : 'Total Rudraksha'}</span>
            <span className="text-2xl font-black text-amber-950 font-mono">{products.filter(p => p.category === 'rudraksha').length}</span>
          </div>
          <div className="bg-white/50 p-4 rounded-2xl border border-amber-950/5 flex items-center justify-center">
            <button
              id="btn-add-product-dashboard"
              type="button"
              onClick={handleOpenAddForm}
              className="w-full h-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold rounded-2xl text-xxs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'hi' ? 'नया उत्पाद' : 'Add Product'}</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* Filters & Search Grid */}
      <div id="market-filters-grid" className="bg-white/70 border border-amber-950/10 rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center shadow-sm">
        
        {/* Search Input */}
        <div className="md:col-span-4 relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-amber-950/40">
            <Search className="w-4.5 h-4.5" />
          </span>
          <input
            id="market-search"
            type="text"
            placeholder={language === 'hi' ? 'सामग्री या उपाय खोजें...' : 'Search sacred gemstones, rudraksha...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-amber-950/10 rounded-2xl text-amber-950 placeholder-amber-950/30 text-xs focus:outline-none focus:border-amber-600 transition-all font-sans font-light"
          />
        </div>

        {/* Category Filters */}
        <div className="md:col-span-5 flex flex-wrap gap-1.5 justify-center md:justify-start">
          {[
            { id: 'all', en: 'All Items', hi: 'सभी सामग्री' },
            { id: 'gemstone', en: 'Gemstones', hi: 'प्राकृतिक रत्न' },
            { id: 'rudraksha', en: 'Rudraksha', hi: 'सिद्ध रुद्राक्ष' },
            { id: 'accessory', en: 'Accessories', hi: 'पूजन सामग्री' }
          ].map((cat) => (
            <button
              key={cat.id}
              id={`filter-cat-${cat.id}`}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xxs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-600/10 border-amber-500 text-amber-800'
                  : 'bg-white border-amber-950/10 text-amber-950/50 hover:bg-white hover:text-amber-950'
              }`}
            >
              {language === 'hi' ? cat.hi : cat.en}
            </button>
          ))}
        </div>

        {/* Benefit Filters */}
        <div className="md:col-span-3 relative flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-amber-950/40 shrink-0" />
          <select
            id="benefit-dropdown-select"
            value={selectedBenefit}
            onChange={(e) => setSelectedBenefit(e.target.value)}
            className="w-full py-2.5 px-3 bg-white border border-amber-950/10 rounded-xl text-xxs font-semibold text-amber-950/70 focus:outline-none focus:border-amber-600 cursor-pointer"
          >
            {(language === 'hi' ? benefitsHiList : benefitsEnList).map((b, idx) => (
              <option key={idx} value={b} className="bg-white text-amber-950">
                {b}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Products Grid */}
      <div id="marketplace-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          
          {/* Add Product Card at beginning if Seller Mode */}
          {isSellerMode && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleOpenAddForm}
              className="bg-amber-50/20 border-2 border-dashed border-amber-600/30 rounded-3xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-amber-600 hover:bg-amber-50/40 transition-all min-h-[350px] space-y-3"
            >
              <div className="p-4 bg-amber-600/10 text-amber-700 rounded-full">
                <Plus className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-base text-amber-950">
                {language === 'hi' ? 'नया उत्पाद जोड़ें' : 'Add New Product'}
              </h4>
              <p className="text-xxs text-amber-950/50 max-w-[200px] font-light">
                {language === 'hi' 
                  ? 'अपना कोई भी नया अभिमंत्रित रत्न, रुद्राक्ष या सामग्री उसकी विशिष्टताओं और कीमतों के साथ जोड़ें।' 
                  : 'Introduce new divine objects, set custom values, specifications and benefit alignments.'}
              </p>
            </motion.div>
          )}

          {filteredProducts.map((p) => {
            const name = language === 'hi' ? p.nameHi : p.nameEn;
            const desc = language === 'hi' ? p.descriptionHi : p.descriptionEn;
            const bList = language === 'hi' ? p.benefitsHi : p.benefitsEn;

            return (
              <motion.div
                key={p.id}
                id={`product-card-${p.id}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white/70 border border-amber-950/10 rounded-3xl overflow-hidden flex flex-col hover:border-amber-600/30 hover:bg-white hover:shadow-md transition-all group relative"
              >
                
                {/* Admin/Seller Overlay badging or Actions (Edit/Delete floating buttons) */}
                {isSellerMode && (
                  <div className="absolute top-3 right-3 z-20 flex gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => handleOpenEditForm(p, e)}
                      className="p-1.5 bg-white/95 hover:bg-amber-600 text-amber-950 hover:text-white rounded-lg shadow-sm border border-amber-950/5 transition-all cursor-pointer"
                      title={language === 'hi' ? 'सुधारें' : 'Edit Product'}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setDeletingProductId(p.id); }}
                      className="p-1.5 bg-white/95 hover:bg-red-600 text-red-600 hover:text-white rounded-lg shadow-sm border border-amber-950/5 transition-all cursor-pointer"
                      title={language === 'hi' ? 'हटाएं' : 'Delete Product'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Product Image Panel */}
                <div className="relative aspect-square overflow-hidden bg-[#FAF6F0]">
                  <img
                    src={p.image}
                    alt={name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                  />
                  <div className="absolute top-3 left-3 bg-white border border-amber-950/10 px-2.5 py-1 rounded-lg text-[9px] font-bold text-amber-800 uppercase tracking-widest font-mono">
                    {p.category}
                  </div>
                  
                  {/* Rating Stamp (only visible if not seller mode, to avoid clutter) */}
                  {!isSellerMode && (
                    <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs py-1 px-2.5 rounded-lg flex items-center gap-1.5 text-[10px] font-bold text-amber-950 border border-amber-950/5">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                      <span>{p.rating}</span>
                    </div>
                  )}
                </div>

                {/* Info and action panel */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-base text-amber-950 group-hover:text-amber-700 transition-colors line-clamp-1">
                      {name}
                    </h3>
                    <p className="text-xxs text-amber-950/60 line-clamp-2 leading-relaxed font-light">
                      {desc}
                    </p>
                  </div>

                  {/* Highlight Benefits */}
                  <div className="space-y-1">
                    {bList.slice(0, 2).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-1.5 text-xxs text-amber-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span className="truncate font-light">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-amber-950/10">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-amber-950/40 uppercase font-mono">{language === 'hi' ? 'अभिमंत्रित मूल्य' : 'Price'}</span>
                      <span className="text-lg font-bold text-amber-950 font-mono">₹{p.priceINR}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id={`btn-product-info-${p.id}`}
                        type="button"
                        onClick={() => setSelectedProduct(p)}
                        className="p-2 bg-white border border-amber-950/10 hover:border-amber-600 text-amber-950/60 hover:text-amber-950 rounded-xl transition-all cursor-pointer"
                        title={language === 'hi' ? 'विस्तृत विवरण' : 'View Specifications'}
                      >
                        <Info className="w-4 h-4" />
                      </button>

                      <button
                        id={`btn-product-add-cart-${p.id}`}
                        type="button"
                        disabled={isSellerMode}
                        onClick={() => onAddToCart(p)}
                        className={`px-4 py-2 font-bold rounded-xl text-xs uppercase tracking-widest shadow-md transition-all flex items-center gap-1.5 cursor-pointer ${
                          isSellerMode
                            ? 'bg-amber-200 text-amber-950/40 border border-amber-950/10 shadow-none cursor-not-allowed'
                            : 'bg-amber-600 hover:bg-amber-700 text-white'
                        }`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>{language === 'hi' ? 'जोड़ें' : 'Add'}</span>
                      </button>
                    </div>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Delete Confirmation Dialog Modal */}
      <AnimatePresence>
        {deletingProductId && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF6F0] border border-amber-950/15 rounded-3xl p-6 max-w-sm w-full space-y-4 text-amber-950 shadow-xl"
            >
              <h3 className="font-serif font-bold text-lg">
                {language === 'hi' ? 'उत्पाद हटाएं?' : 'Delete product?'}
              </h3>
              <p className="text-xs text-amber-950/70 font-light">
                {language === 'hi'
                  ? 'क्या आप निश्चित रूप से इस पवित्र सामग्री को अपने बाज़ार की सूची से स्थायी रूप से हटाना चाहते हैं?'
                  : 'Are you absolutely sure you want to permanently delete this spiritual item from your shop registry?'}
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeletingProductId(null)}
                  className="px-4 py-2 bg-white border border-amber-950/10 hover:border-amber-600 rounded-xl text-xxs font-extrabold uppercase tracking-widest text-amber-950 cursor-pointer"
                >
                  {language === 'hi' ? 'निरस्त' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={(e) => handleDeleteProduct(deletingProductId, e)}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-xl text-xxs font-extrabold uppercase tracking-widest text-white cursor-pointer shadow-md"
                >
                  {language === 'hi' ? 'हाँ, हटाएं' : 'Yes, Delete'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Details Modal Dialog */}
      <AnimatePresence>
        {selectedProduct && !isSellerMode && (
          <div id="product-modal-backdrop" className="fixed inset-0 bg-amber-950/30 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              id="product-modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-2xl bg-[#FAF6F0] border border-amber-950/15 rounded-3xl overflow-hidden shadow-2xl relative text-amber-950"
            >
              <button
                id="modal-close-btn"
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-white border border-amber-950/15 text-amber-950/60 hover:text-amber-950 rounded-full transition-all z-10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="aspect-square bg-white">
                  <img
                    src={selectedProduct.image}
                    alt={language === 'hi' ? selectedProduct.nameHi : selectedProduct.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-95"
                  />
                </div>

                {/* Specific details panel */}
                <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 max-h-[80vh] overflow-y-auto">
                  <div className="space-y-4">
                    <div>
                      <span className="px-2.5 py-0.5 bg-amber-600/10 border border-amber-600/20 text-amber-800 rounded-md text-[10px] font-bold font-mono uppercase tracking-widest">
                        {selectedProduct.category}
                      </span>
                      <h3 className="text-xl font-serif font-light uppercase tracking-widest text-amber-950 mt-1.5 leading-snug">
                        {language === 'hi' ? selectedProduct.nameHi : selectedProduct.nameEn}
                      </h3>
                    </div>

                    <p className="text-xs text-amber-950/60 font-light leading-relaxed">
                      {language === 'hi' ? selectedProduct.descriptionHi : selectedProduct.descriptionEn}
                    </p>

                    {/* Specifications List */}
                    <div className="space-y-2 border-t border-amber-950/10 pt-4">
                      <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">
                        {language === 'hi' ? 'महत्वपूर्ण लक्षण' : 'Remedial Benefits'}
                      </h4>
                      <div className="space-y-1">
                        {(language === 'hi' ? selectedProduct.benefitsHi : selectedProduct.benefitsEn).map((b, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xxs text-amber-950/80">
                            <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span className="font-light">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Spec Key-Value table */}
                    <div className="border-t border-amber-950/10 pt-4">
                      <h4 className="text-xs font-bold text-amber-700 uppercase tracking-widest font-mono mb-2">
                        {language === 'hi' ? 'विशेष विनिर्देश' : 'Product Specs'}
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        {Object.entries(language === 'hi' ? selectedProduct.specificationHi : selectedProduct.specificationEn).map(([k, v]) => (
                          <div key={k} className="flex flex-col bg-white border border-amber-950/5 p-2 rounded-lg">
                            <span className="text-amber-950/40 font-mono">{k}</span>
                            <span className="text-amber-950 font-bold">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-amber-950/10">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-amber-950/40 uppercase font-mono">{language === 'hi' ? 'अभिमंत्रित मूल्य' : 'Total Price'}</span>
                      <span className="text-xl font-bold text-amber-950 font-mono">₹{selectedProduct.priceINR}</span>
                    </div>

                    <button
                      id="modal-add-to-cart-btn"
                      type="button"
                      onClick={() => {
                        onAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs uppercase tracking-widest shadow-md transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>{language === 'hi' ? 'बाल्टी में जोड़ें' : 'Add to Basket'}</span>
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Form Dialog Modal */}
      <AnimatePresence>
        {isFormModalOpen && (
          <div className="fixed inset-0 bg-amber-950/45 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-[#FAF6F0] border border-amber-950/15 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 text-amber-950 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-amber-950/10 pb-4">
                <h3 className="font-serif font-bold text-lg uppercase tracking-wider text-amber-950">
                  {editingProduct 
                    ? (language === 'hi' ? 'उत्पाद विवरण संपादित करें' : 'Edit Divine Product') 
                    : (language === 'hi' ? 'नया उत्पाद शामिल करें' : 'Add New Cosmic Product')}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="p-1.5 bg-white border border-amber-950/15 text-amber-950/60 hover:text-amber-950 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xxs font-semibold">
                
                {/* Names (En/Hi) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'नाम (अंग्रेज़ी)' : 'Product Name (English)'}</label>
                    <input
                      required
                      type="text"
                      value={formNameEn}
                      onChange={(e) => setFormNameEn(e.target.value)}
                      placeholder="e.g. Pure Himalayan Sphatik Mala"
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'नाम (हिन्दी)' : 'Product Name (Hindi)'}</label>
                    <input
                      required
                      type="text"
                      value={formNameHi}
                      onChange={(e) => setFormNameHi(e.target.value)}
                      placeholder="जैसे: सिद्ध हिमालयी स्फटिक माला"
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans"
                    />
                  </div>
                </div>

                {/* Price & Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'कीमत (INR ₹)' : 'Price (INR ₹)'}</label>
                    <input
                      required
                      type="number"
                      min="1"
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-mono font-bold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'श्रेणी' : 'Category'}</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans"
                    >
                      <option value="gemstone">{language === 'hi' ? 'प्राकृतिक रत्न (Gemstone)' : 'Gemstone'}</option>
                      <option value="rudraksha">{language === 'hi' ? 'सिद्ध रुद्राक्ष (Rudraksha)' : 'Rudraksha'}</option>
                      <option value="accessory">{language === 'hi' ? 'पूजन सामग्री (Accessory)' : 'Accessory'}</option>
                      <option value="printed_kundli">{language === 'hi' ? 'मुद्रित कुंडली बुक (Printed Book)' : 'Printed Book'}</option>
                    </select>
                  </div>
                </div>

                {/* Image URL & Quick Suggestions */}
                <div className="space-y-1.5">
                  <label className="text-amber-950/50 uppercase font-mono text-[9px] flex justify-between">
                    <span>{language === 'hi' ? 'चित्र लिंक (Image URL)' : 'Product Image Link'}</span>
                    <span className="text-[8px] text-amber-600 font-mono">{language === 'hi' ? 'अनस्प्लैश लिंक उपयोग करें' : 'Provide live web URL'}</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-mono"
                  />
                  {/* Sample Recommendations Row */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {sampleImages.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormImage(img.url)}
                        className={`px-2 py-0.5 rounded-lg border text-[8px] font-mono transition-all hover:bg-amber-600 hover:text-white cursor-pointer ${
                          formImage === img.url 
                            ? 'bg-amber-600 text-white border-amber-500' 
                            : 'bg-white border-amber-950/5 text-amber-950/60'
                        }`}
                      >
                        {img.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Descriptions (En/Hi) */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'विवरण (अंग्रेज़ी)' : 'Description (English)'}</label>
                    <textarea
                      required
                      rows={2}
                      value={formDescEn}
                      onChange={(e) => setFormDescEn(e.target.value)}
                      placeholder="Description in English..."
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans font-light text-xxs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'विवरण (हिन्दी)' : 'Description (Hindi)'}</label>
                    <textarea
                      required
                      rows={2}
                      value={formDescHi}
                      onChange={(e) => setFormDescHi(e.target.value)}
                      placeholder="हिन्दी में सुंदर व्याख्यात्मक विवरण लिखें..."
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans font-light text-xxs"
                    />
                  </div>
                </div>

                {/* Benefits (Comma separated strings) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px] flex justify-between">
                      <span>{language === 'hi' ? 'लाभ (अंग्रेज़ी)' : 'Benefits (English)'}</span>
                      <span className="text-[7px] text-amber-900/40 font-mono">Comma separated</span>
                    </label>
                    <input
                      type="text"
                      value={formBenefitsEn}
                      onChange={(e) => setFormBenefitsEn(e.target.value)}
                      placeholder="e.g. Balances Sun, Increases willpower, Certified Nepal origin"
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans font-light"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-amber-950/50 uppercase font-mono text-[9px] flex justify-between">
                      <span>{language === 'hi' ? 'लाभ (हिन्दी)' : 'Benefits (Hindi)'}</span>
                      <span className="text-[7px] text-amber-900/40 font-mono">अल्पविराम विभाजित</span>
                    </label>
                    <input
                      type="text"
                      value={formBenefitsHi}
                      onChange={(e) => setFormBenefitsHi(e.target.value)}
                      placeholder="जैसे: सूर्य संतुलित करता है, इच्छाशक्ति बढ़ाता है, प्रमाणित नेपाल उत्पत्ति"
                      className="w-full px-3 py-2 bg-white border border-amber-950/10 rounded-xl focus:outline-none focus:border-amber-600 font-sans font-light"
                    />
                  </div>
                </div>

                {/* Specifications Form Grid */}
                <div className="space-y-1.5 border-t border-amber-950/10 pt-3">
                  <label className="text-amber-950/50 uppercase font-mono text-[9px]">{language === 'hi' ? 'उत्पाद विनिर्देश (Specifications)' : 'Specs Key-Value Pairs'}</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <input
                        type="text"
                        value={formSpecKey1}
                        onChange={(e) => setFormSpecKey1(e.target.value)}
                        placeholder="Spec 1 Key (e.g. Origin)"
                        className="w-full px-2 py-1.5 bg-white border border-amber-950/10 rounded-lg text-xxs font-mono"
                      />
                      <input
                        type="text"
                        value={formSpecVal1}
                        onChange={(e) => setFormSpecVal1(e.target.value)}
                        placeholder="Spec 1 Value (e.g. Nepal)"
                        className="w-full px-2 py-1.5 bg-white border border-amber-950/10 rounded-lg text-xxs"
                      />
                    </div>
                    <div className="space-y-1">
                      <input
                        type="text"
                        value={formSpecKey2}
                        onChange={(e) => setFormSpecKey2(e.target.value)}
                        placeholder="Spec 2 Key (e.g. Deity)"
                        className="w-full px-2 py-1.5 bg-white border border-amber-950/10 rounded-lg text-xxs font-mono"
                      />
                      <input
                        type="text"
                        value={formSpecVal2}
                        onChange={(e) => setFormSpecVal2(e.target.value)}
                        placeholder="Spec 2 Value (e.g. Lord Shiva)"
                        className="w-full px-2 py-1.5 bg-white border border-amber-950/10 rounded-lg text-xxs"
                      />
                    </div>
                  </div>
                </div>

                {/* Save CTA */}
                <div className="flex justify-end pt-3 border-t border-amber-950/10 gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFormModalOpen(false)}
                    className="px-5 py-2.5 bg-white border border-amber-950/10 hover:bg-black/5 rounded-xl uppercase tracking-widest text-amber-950 cursor-pointer"
                  >
                    {language === 'hi' ? 'निरस्त' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl uppercase tracking-widest flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{language === 'hi' ? 'सुरक्षित करें' : 'Save Details'}</span>
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
