import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CreditCard, ShieldCheck, ShoppingCart, User, Mail, MapPin, 
  Compass, Star, Download, ChevronRight, CheckCircle, Phone, ArrowLeft, Copy
} from 'lucide-react';
import { LanguageType, CartItem } from '../types';

interface CheckoutProps {
  language: LanguageType;
  cartItems: CartItem[];
  bookingFee?: number; // Optional if booking an appointment
  onSuccess: () => void;
  onCancel: () => void;
  isDark?: boolean;
}

export default function Checkout({
  language,
  cartItems,
  bookingFee = 0,
  onSuccess,
  onCancel,
  isDark = false
}: CheckoutProps) {
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  
  // Payment methods
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = bookingFee > 0 ? bookingFee : cartItems.reduce((acc, item) => acc + item.product.priceINR * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || (!bookingFee && !address)) return;
    if (paymentMethod === 'upi' && !upiId) return;
    if (paymentMethod === 'card' && (!cardName || !cardNumber || !cardExpiry || !cardCvv)) return;

    // Trigger celestial loading steps
    setIsProcessing(true);
    setOrderId('SHPA-' + Math.floor(100000 + Math.random() * 900000));

    // Steps timeout sequence
    setTimeout(() => setProcessStep(1), 1000); // "Securing transactional karma..."
    setTimeout(() => setProcessStep(2), 2200); // "Authorizing bank of Jupiter..."
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
    }, 3800);
  };

  const downloadInvoice = () => {
    // Basic printer trigger to download receipt
    window.print();
  };

  return (
    <div id="checkout-view-container" className="w-full max-w-4xl mx-auto p-4 md:p-8 font-sans">
      
      <button
        id="checkout-back-btn"
        type="button"
        onClick={onCancel}
        className={`mb-6 flex items-center gap-2 text-[10px] font-bold transition-all uppercase tracking-[0.2em] font-mono cursor-pointer ${
          isDark ? 'text-slate-400 hover:text-white' : 'text-amber-950/40 hover:text-amber-950'
        }`}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'hi' ? 'पीछे जाएँ' : 'Back to Market'}</span>
      </button>

      <AnimatePresence mode="wait">
        
        {/* Processing State Loader */}
        {isProcessing && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`border rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-6 shadow-md min-h-[400px] transition-colors ${
              isDark ? 'bg-slate-900 border-white/10 text-slate-100' : 'bg-white border-amber-950/10 text-amber-950'
            }`}
          >
            <Compass className="w-12 h-12 text-amber-600 animate-spin" />
            <div className="space-y-2">
              <h3 className={`text-lg font-serif font-light uppercase tracking-widest ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                {language === 'hi' ? 'दिव्य भुगतान संसाधित हो रहा है' : 'Securing Astral Transaction'}
              </h3>
              <p className="text-[10px] text-amber-700 font-mono tracking-[0.15em] uppercase">
                {processStep === 0 && (language === 'hi' ? '१. ग्रहों की अनुकूलता संरेखित कर रहे हैं...' : '1. Aligning planetary alignments...')}
                {processStep === 1 && (language === 'hi' ? '२. लेन-देन कर्मा सुरक्षित कर रहे हैं...' : '2. Securing transactional karma...')}
                {processStep === 2 && (language === 'hi' ? '३. भुगतान पूरा किया जा रहा है...' : '3. Processing vault clearance...')}
              </p>
            </div>
          </motion.div>
        )}

        {/* Completed State Panel */}
        {isCompleted && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border rounded-3xl p-8 sm:p-12 shadow-md space-y-8 transition-colors ${
              isDark ? 'bg-slate-900 border-white/10 text-slate-100' : 'bg-white border-amber-950/10 text-amber-950'
            }`}
          >
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center p-3 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-700">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h2 className={`text-2xl sm:text-3xl font-serif font-light uppercase tracking-widest ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                {language === 'hi' ? 'दिव्य ऑर्डर सफलतापूर्वक प्राप्त हुआ!' : 'Celestial Order Confirmed!'}
              </h2>
              <p className={`text-xs max-w-sm mx-auto font-light ${isDark ? 'text-slate-300' : 'text-amber-950/60'}`}>
                {language === 'hi' 
                  ? 'आपका ऑर्डर सुरक्षित रूप से दर्ज कर लिया गया है। आचार्य जी शीघ्र ही पूजन अथवा सामग्री प्रेषण आरंभ करेंगे।'
                  : 'Your payment was cleared by the astral vault. The remedial ritual processes have commenced.'}
              </p>
            </div>

            {/* Print Friendly Invoice Card */}
            <div id="print-invoice-card" className={`border p-6 rounded-2xl space-y-6 font-mono text-xs max-w-lg mx-auto print:bg-white print:text-black shadow-sm ${
              isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-[#FAF6F0] border-amber-950/10 text-amber-950/80'
            }`}>
              <div className="border-b border-amber-950/10 pb-4 flex justify-between items-center">
                <div>
                  <h4 className={`font-bold text-sm print:text-black ${isDark ? 'text-amber-400' : 'text-amber-950'}`}>SHR HARI PRIYA ASTROLOGY</h4>
                  <p className="text-[10px] text-amber-700 uppercase tracking-wider">Order Invoice Receipt</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold print:text-black ${isDark ? 'text-white' : 'text-amber-950'}`}>{orderId}</p>
                  <p className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-amber-950/40'}`}>Date: {new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Billing Info details */}
              <div className="space-y-1 text-amber-950/60">
                <p><span className="text-amber-950/40">Name:</span> {name}</p>
                <p><span className="text-amber-950/40">Phone:</span> {phone}</p>
                <p><span className="text-amber-950/40">Email:</span> {email}</p>
                {address && <p><span className="text-amber-950/40">Address:</span> {address}</p>}
              </div>

              {/* Items Table */}
              <div className="border-t border-b border-amber-950/10 py-4 space-y-2">
                <div className="flex justify-between font-bold text-amber-950 print:text-black">
                  <span>Item</span>
                  <span>Qty</span>
                  <span>Price</span>
                </div>
                {bookingFee > 0 ? (
                   <div className="flex justify-between text-[11px] text-amber-950/80">
                     <span className="truncate max-w-[200px]">{language === 'hi' ? 'आचार्य शास्त्री जी के साथ व्यक्तिगत परामर्श' : 'Acharya 1-on-1 Session'}</span>
                     <span>1</span>
                     <span>₹{bookingFee}</span>
                   </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-[11px] text-amber-950/80">
                      <span className="truncate max-w-[200px]">{language === 'hi' ? item.product.nameHi : item.product.nameEn}</span>
                      <span>{item.quantity}</span>
                      <span>₹{item.product.priceINR * item.quantity}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Total Calculation */}
              <div className="space-y-1.5 text-right font-bold">
                <div className="flex justify-between text-amber-950/40 text-[11px]">
                  <span>Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-amber-950/40 text-[11px]">
                  <span>Temple GST (5%):</span>
                  <span>₹{gst}</span>
                </div>
                <div className="flex justify-between text-amber-950 text-xs border-t border-amber-950/10 pt-1.5 print:text-black">
                  <span>Grand Total:</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="btn-download-invoice"
                type="button"
                onClick={downloadInvoice}
                className={`w-full sm:w-auto px-6 py-3.5 border rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm ${
                  isDark ? 'bg-slate-950 hover:bg-slate-900 border-white/10 text-slate-300' : 'bg-white hover:bg-[#FAF6F0] border-amber-950/10 text-amber-950'
                }`}
              >
                <Download className="w-4 h-4 text-amber-600" />
                <span>{language === 'hi' ? 'रसीद डाउनलोड करें' : 'Print Invoice'}</span>
              </button>

              <button
                id="btn-checkout-success-done"
                type="button"
                onClick={onSuccess}
                className="w-full sm:w-auto px-6 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md animate-pulse"
              >
                <span>{language === 'hi' ? 'मुख्य गृह पर लौटें' : 'Return to Cosmic Hub'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Regular Interactive Checkout Forms */}
        {!isProcessing && !isCompleted && (
          <motion.div key="forms" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Inputs (Left) */}
            <form onSubmit={handlePaymentSubmit} id="checkout-details-form" className={`lg:col-span-7 border p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm transition-all ${
              isDark ? 'bg-slate-900 border-white/10 text-slate-100' : 'bg-white border-amber-950/10 text-amber-950'
            }`}>
              
              <div className="space-y-1">
                <h3 className={`text-base font-serif font-light uppercase tracking-widest ${isDark ? 'text-amber-400' : 'text-amber-950'}`}>
                  {language === 'hi' ? '१. प्रेषण और संपर्क सूत्र' : '1. Delivery & Contact Details'}
                </h3>
                <p className={`text-xxs font-light ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                  {language === 'hi' ? 'सामग्री या रिपोर्ट भेजने के लिए सही पता दर्ज करें।' : 'Provide reliable contact info for shipment updates.'}
                </p>
              </div>

              <div className="space-y-4">
                {/* Contact grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Recipient Name</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-amber-950/30"><User className="w-4 h-4" /></span>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-sans transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Mobile Number</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-amber-950/30"><Phone className="w-4 h-4" /></span>
                      <input
                        id="checkout-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-sans transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-amber-950/30"><Mail className="w-4 h-4" /></span>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., rajendra@gmail.com"
                      className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-sans transition-all ${
                        isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                      }`}
                    />
                  </div>
                </div>

                {!bookingFee && (
                  <div>
                    <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Shipping Address</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start text-amber-950/30"><MapPin className="w-4 h-4" /></span>
                      <textarea
                        id="checkout-address"
                        required
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House No, Street, Landmark, Pin code"
                        className={`w-full pl-9 pr-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 resize-none font-sans transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Card payment simulated details */}
              <div className="space-y-1 border-t border-amber-950/10 pt-6">
                <h3 className={`text-base font-serif font-light uppercase tracking-widest flex items-center gap-2 ${isDark ? 'text-slate-100' : 'text-amber-950'}`}>
                  <CreditCard className="w-4 h-4 text-amber-600" />
                  <span>{language === 'hi' ? '२. सुरक्षित भुगतान क्रेडेंशियल' : '2. Secure Payment Gateway'}</span>
                </h3>
                <p className={`text-xxs font-light ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                  {language === 'hi' ? 'हमारा गेटवे एसएसएल एन्क्रिप्शन और सुरक्षित टोकन द्वारा संचालित है।' : 'Our gateway is powered by SSL encryption and instant processing.'}
                </p>
              </div>

              {/* Segmented Tab Control */}
              <div className={`grid grid-cols-2 gap-2 p-1 border rounded-xl transition-all ${
                isDark ? 'bg-slate-955 border-white/10' : 'bg-white/55 border-amber-950/10'
              }`}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-2 text-[10px] uppercase tracking-widest font-bold font-mono transition-all rounded-lg cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'bg-amber-600 text-white font-semibold shadow-xs'
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-amber-950/60 hover:text-amber-950'
                  }`}
                >
                  {language === 'hi' ? 'UPI (गूगल पे / फोनपे / बैंक)' : 'UPI (Scan & Pay / WhatsApp)'}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2 text-[10px] uppercase tracking-widest font-bold font-mono transition-all rounded-lg cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-amber-600 text-white font-semibold shadow-xs'
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-amber-950/60 hover:text-amber-950'
                  }`}
                >
                  {language === 'hi' ? 'क्रेडिट / डेबिट कार्ड' : 'Credit / Debit Card'}
                </button>
              </div>

              <div className="space-y-4">
                {paymentMethod === 'upi' ? (
                  <div className="space-y-4">
                    <div className={`border rounded-2xl p-6 flex flex-col items-center justify-center space-y-4 transition-colors ${
                      isDark ? 'bg-slate-950/40 border-white/10' : 'bg-white border-amber-950/10'
                    }`}>
                      <div className="bg-white p-3 rounded-xl border border-amber-600/30">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=2e1a05&data=${encodeURIComponent(`upi://pay?pa=shrharipriyaastrology@okhdfcbank&pn=Shr%20Hari%20Priya%20Astrology&am=${total}&cu=INR`)}`}
                          alt="Astrally Blessed UPI QR Code"
                          className="w-40 h-40"
                        />
                      </div>
                      <div className="text-center space-y-1">
                        <p className="text-[10px] font-bold text-amber-700 uppercase tracking-widest font-mono">
                          {language === 'hi' ? 'किसी भी UPI ऐप से स्कैन करें' : 'Scan with any UPI App'}
                        </p>
                        <p className={`text-[9px] font-light max-w-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>
                          {language === 'hi' 
                            ? 'यह क्यूआर सीधे श्री हरिप्रिया ज्योतिष देवम से जुड़ा हुआ है। स्कैन करके सुरक्षित भुगतान करें।' 
                            : 'This QR links directly to Shr Hari Priya Astrology. Scan securely to initiate transaction.'}
                        </p>
                      </div>
                    </div>

                    {/* Copyable UPI ID and WhatsApp pay section */}
                    <div className={`p-4 rounded-xl border space-y-3 ${
                      isDark ? 'bg-slate-950/40 border-white/10' : 'bg-[#FAF6F0] border-amber-950/10'
                    }`}>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xxs font-bold text-amber-600">UPI ID:</span>
                          <span className={`font-mono text-xxs font-bold ${isDark ? 'text-slate-200' : 'text-amber-950'}`}>shrharipriyaastrology@okhdfcbank</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText('shrharipriyaastrology@okhdfcbank');
                            alert(language === 'hi' ? 'UPI आईडी कॉपी हो गया!' : 'UPI ID copied to clipboard!');
                          }}
                          className={`px-3 py-1.5 border rounded-lg text-xxxxs font-mono font-bold tracking-widest uppercase transition-all flex items-center gap-1 cursor-pointer ${
                            isDark ? 'border-amber-500/20 text-amber-400 hover:bg-amber-500/10' : 'border-amber-600/20 text-amber-700 hover:bg-amber-600/10'
                          }`}
                        >
                          <Copy className="w-2.5 h-2.5" />
                          <span>{language === 'hi' ? 'कॉपी करें' : 'Copy'}</span>
                        </button>
                      </div>

                      {/* Direct WhatsApp payment confirmation link */}
                      <div className="pt-1">
                        <a
                          href={`https://wa.me/919876543210?text=${encodeURIComponent(
                            language === 'hi' 
                              ? `नमस्ते Shr Hari Priya Astrology, मैंने ₹${total} का भुगतान करने के लिए ऑर्डर शुरू किया है। नाम: ${name}। कृपया पुष्टि करें।`
                              : `Hello Shr Hari Priya Astrology, I have initiated a payment of ₹${total} for my astrological services/remedies. Name: ${name}. Please confirm.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full py-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xxxxs font-mono uppercase tracking-[0.2em] rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all text-center"
                        >
                          <Phone className="w-3.5 h-3.5 fill-white" />
                          <span>{language === 'hi' ? 'व्हाट्सएप पर भुगतान स्क्रीनशॉट भेजें' : 'Send screenshot on WhatsApp'}</span>
                        </a>
                      </div>
                    </div>

                    {/* Copyable Bank Details Box */}
                    <div className={`p-4 rounded-xl border text-left space-y-2.5 ${
                      isDark ? 'bg-slate-950/60 border-white/10 text-slate-300' : 'bg-amber-50/50 border-amber-950/10 text-amber-950'
                    }`}>
                      <h4 className="text-xxs font-bold uppercase tracking-wider text-amber-600 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {language === 'hi' ? 'सीधे बैंक ट्रांसफर विवरण' : 'Direct Bank Transfer Details'}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono">
                        <div>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-amber-900/40'}`}>{language === 'hi' ? 'बैंक का नाम' : 'Bank Name'}</p>
                          <p className="font-semibold text-amber-700">HDFC Bank</p>
                        </div>
                        <div>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-amber-900/40'}`}>{language === 'hi' ? 'खाता धारक' : 'Account Name'}</p>
                          <p className={`font-semibold ${isDark ? 'text-slate-300' : 'text-amber-950'}`}>Shr Hari Priya Astrology</p>
                        </div>
                        <div>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-amber-900/40'}`}>{language === 'hi' ? 'खाता संख्या' : 'Account Number'}</p>
                          <div className="flex items-center gap-1.5">
                            <span className={`font-bold ${isDark ? 'text-slate-200' : 'text-amber-950'}`}>50200084729104</span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText('50200084729104');
                                alert(language === 'hi' ? 'खाता संख्या कॉपी हो गया!' : 'Account Number copied!');
                              }}
                              className="p-1 hover:bg-amber-600/15 text-amber-600 rounded transition-colors"
                              title="Copy Account Number"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <div>
                          <p className={`text-[9px] font-bold uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-amber-900/40'}`}>{language === 'hi' ? 'IFSC कोड' : 'IFSC Code'}</p>
                          <div className="flex items-center gap-1.5">
                            <span className={`font-bold ${isDark ? 'text-slate-200' : 'text-amber-950'}`}>HDFC0001202</span>
                            <button
                              type="button"
                              onClick={() => {
                                navigator.clipboard.writeText('HDFC0001202');
                                alert('IFSC Code copied!');
                              }}
                              className="p-1 hover:bg-amber-600/15 text-amber-600 rounded transition-colors"
                              title="Copy IFSC"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>
                        {language === 'hi' ? 'अपना UPI आईडी दर्ज करें (वैकल्पिक)' : 'Or Enter UPI ID (Optional)'}
                      </label>
                      <input
                        id="checkout-upi-id"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g., shastriji@oksbi"
                        className={`w-full px-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-mono transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Cardholder Name</label>
                      <input
                        id="checkout-cardname"
                        type="text"
                        required={paymentMethod === 'card'}
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="Name on Card"
                        className={`w-full px-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-sans transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Credit Card Number</label>
                      <input
                        id="checkout-cardnumber"
                        type="text"
                        required={paymentMethod === 'card'}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                        placeholder="4321 0987 6543 2109"
                        maxLength={19}
                        className={`w-full px-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-mono transition-all ${
                          isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Expiry Date</label>
                        <input
                          id="checkout-cardexpiry"
                          type="text"
                          required={paymentMethod === 'card'}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          maxLength={5}
                          className={`w-full px-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-mono text-center transition-all ${
                            isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                          }`}
                        />
                      </div>

                      <div>
                        <label className={`block text-xxxxs font-bold uppercase tracking-widest mb-1.5 font-mono ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>Security CVV</label>
                        <input
                          id="checkout-cardcvv"
                          type="password"
                          required={paymentMethod === 'card'}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="***"
                          maxLength={3}
                          className={`w-full px-4 py-2.5 border rounded-xl text-xs placeholder-amber-950/20 focus:outline-none focus:border-amber-600 font-mono text-center transition-all ${
                            isDark ? 'bg-slate-950 border-white/10 text-slate-100 placeholder-white/20' : 'bg-white border-amber-950/10 text-amber-950'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                id="btn-submit-sacred-payment"
                type="submit"
                className="w-full mt-4 py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xl"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'hi' ? `₹${total} दिव्य भुगतान जमा करें` : `Submit Secure Payment of ₹${total}`}</span>
              </button>

            </form>

            {/* Price Calculations & Order Items Breakdown (Right) */}
            <div className={`lg:col-span-5 border rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm transition-colors ${
              isDark ? 'bg-slate-900 border-white/10 text-slate-100' : 'bg-white border-amber-950/10 text-amber-950'
            }`}>
              <div className="flex items-center gap-2 font-bold border-b border-amber-950/10 pb-3">
                <ShoppingCart className="w-4 h-4 text-amber-600" />
                <span className={`text-xxs uppercase tracking-widest font-mono ${isDark ? 'text-slate-300' : 'text-amber-950'}`}>Order Inventory Summary</span>
              </div>

              {/* Items List */}
              <div className="space-y-3 max-h-[250px] overflow-y-auto">
                {bookingFee > 0 ? (
                  <div className={`flex items-center justify-between text-xs p-3 rounded-xl border transition-all ${
                    isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-[#FAF6F0] border-amber-950/5 text-amber-950'
                  }`}>
                    <span className="font-serif font-bold">{language === 'hi' ? 'आचार्य जी १-on-१ परामर्श' : 'Acharya 1-on-1 Consultation'}</span>
                    <span className="font-mono">₹{bookingFee}</span>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div key={item.product.id} className={`flex items-center justify-between text-xs p-3 rounded-xl border transition-all ${
                      isDark ? 'bg-slate-950 border-white/5 text-slate-300' : 'bg-[#FAF6F0] border-amber-950/5 text-amber-950'
                    }`}>
                      <div className="min-w-0 pr-3">
                        <span className="font-serif font-bold block truncate max-w-[150px]">{language === 'hi' ? item.product.nameHi : item.product.nameEn}</span>
                        <span className={`text-[10px] ${isDark ? 'text-slate-500' : 'text-amber-950/50'}`}>Qty: {item.quantity}</span>
                      </div>
                      <span className="font-mono">₹{item.product.priceINR * item.quantity}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Calculations Block */}
              <div className={`space-y-2 border-t border-amber-950/10 pt-4 font-mono text-xs ${isDark ? 'text-slate-400' : 'text-amber-950/60'}`}>
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className={isDark ? 'text-slate-200' : 'text-amber-950'}>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Temple Tax (5% GST):</span>
                  <span className={isDark ? 'text-slate-200' : 'text-amber-950'}>₹{gst}</span>
                </div>
                <div className="flex justify-between">
                  <span>Ritual Shipping:</span>
                  <span className="text-amber-700 font-bold">FREE</span>
                </div>
                <div className={`flex justify-between text-base font-bold pt-3 border-t border-amber-950/10 ${isDark ? 'text-white' : 'text-amber-950'}`}>
                  <span>Grand Total:</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* Secure Trust Stamp */}
              <div className={`border p-4 rounded-2xl flex items-start gap-3 shadow-2xs transition-colors ${
                isDark ? 'bg-slate-950 border-white/10 text-slate-300' : 'bg-[#FAF6F0] border-amber-950/10 text-amber-950'
              }`}>
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest font-mono">100% Secure Checkout</h4>
                  <p className={`text-[9px] leading-relaxed font-light ${isDark ? 'text-slate-400' : 'text-amber-950/50'}`}>
                    Your transactions are routed through high-grade 256-bit secure SSL sockets. None of your real payment data is permanently stored on external directories.
                  </p>
                </div>
              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
