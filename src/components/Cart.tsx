import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingCart, ArrowRight, ShieldCheck } from 'lucide-react';
import { LanguageType, CartItem } from '../types';

interface CartProps {
  language: LanguageType;
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  isDark?: boolean;
}

export default function Cart({
  language,
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  isDark,
}: CartProps) {

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.priceINR * item.quantity, 0);
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + gst;

  if (!isOpen) return null;

  return (
    <div id="cart-drawer-backdrop" className="fixed inset-0 bg-amber-950/30 backdrop-blur-md z-50 flex justify-end">
      {/* Click outside target */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />
      
      <motion.div
        id="cart-drawer-panel"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-[#FAF6F0] border-l border-amber-950/10 h-full relative z-10 flex flex-col justify-between shadow-2xl text-amber-950"
      >
        
        {/* Header */}
        <div className="p-6 border-b border-amber-950/10 flex items-center justify-between">
          <div className="flex items-center gap-2 font-serif font-bold text-sm uppercase tracking-widest text-amber-950">
            <ShoppingCart className="w-4 h-4 text-amber-600" />
            <span>{language === 'hi' ? 'आपकी पूजन सामग्री बाल्टी' : 'Your Sacred Basket'}</span>
          </div>
          <button
            id="cart-close-btn"
            type="button"
            onClick={onClose}
            className="p-2 bg-white border border-amber-950/10 text-amber-950/60 hover:text-amber-950 rounded-full transition-all cursor-pointer shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable list */}
        <div id="cart-item-list" className="flex-1 p-6 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
              <div className="p-4 bg-white border border-amber-950/5 rounded-full text-amber-950/30">
                <ShoppingCart className="w-8 h-8" />
              </div>
              <p className="text-xs text-amber-950/40 font-light font-serif">
                {language === 'hi' ? 'आपकी बाल्टी अभी खाली है।' : 'Your basket is currently empty.'}
              </p>
            </div>
          ) : (
            cartItems.map((item) => {
              const prodName = language === 'hi' ? item.product.nameHi : item.product.nameEn;
              const prodPrice = item.product.priceINR;

              return (
                <div
                  key={item.product.id}
                  id={`cart-item-${item.product.id}`}
                  className="bg-white border border-amber-950/10 p-4 rounded-2xl flex gap-3 items-center justify-between shadow-sm"
                >
                  {/* Small Product Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={prodName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 object-cover rounded-xl shrink-0 border border-amber-950/5"
                  />

                  {/* Title and price info */}
                  <div className="flex-1 min-w-0 px-2 space-y-1">
                    <h4 className="text-xs font-bold text-amber-950 truncate font-serif">{prodName}</h4>
                    <p className="text-xxs text-amber-700 font-mono">₹{prodPrice} प्रत्येक</p>
                  </div>

                  {/* Quantity and Actions */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-white border border-amber-950/10 rounded-lg">
                      <button
                        id={`btn-cart-minus-${item.product.id}`}
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="p-1.5 text-amber-950/60 hover:text-amber-950 transition-all cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold px-1.5 font-mono text-amber-950">{item.quantity}</span>
                      <button
                        id={`btn-cart-plus-${item.product.id}`}
                        type="button"
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="p-1.5 text-amber-950/60 hover:text-amber-950 transition-all cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      id={`btn-cart-remove-${item.product.id}`}
                      type="button"
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-1.5 bg-red-500/5 hover:bg-red-500/10 text-red-500 border border-red-500/10 hover:border-red-500/30 rounded-lg transition-all cursor-pointer"
                      title={language === 'hi' ? 'हटाएं' : 'Remove item'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Billing Breakdown */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-amber-950/10 bg-white space-y-4">
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-amber-950/60">
                <span>{language === 'hi' ? 'सामग्री मूल्य' : 'Subtotal'}</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-amber-950/60">
                <span>{language === 'hi' ? 'वैदिक पूजा टैक्स (5% GST)' : 'Temple GST (5%)'}</span>
                <span>₹{gst}</span>
              </div>
              <div className="flex justify-between text-amber-950/60">
                <span>{language === 'hi' ? 'शिपिंग' : 'Energized Shipping'}</span>
                <span className="text-amber-700 font-bold">{language === 'hi' ? 'निशुल्क' : 'Free'}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-amber-950 pt-2 border-t border-amber-950/5">
                <span>{language === 'hi' ? 'कुल देय राशि' : 'Total Amount'}</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              id="cart-checkout-btn"
              type="button"
              onClick={onCheckout}
              className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase tracking-[0.25em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xl"
            >
              <span>{language === 'hi' ? 'भुगतान के लिए आगे बढ़ें' : 'Proceed to Checkout'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 justify-center text-[8px] text-amber-950/40 font-mono uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>{language === 'hi' ? 'सुरक्षित भुगतान द्वार संरेखण' : 'SECURE VAULT ENCRYPTION ENABLED'}</span>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}
