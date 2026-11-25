import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { drawerVariants, backdropVariants, buttonTapPreset } from '../utils/motion';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  ShieldCheck,
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    formatPrice,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setIsCheckoutOpen,
    setCategory,
    addToast,
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const FREE_SHIPPING_THRESHOLD = 150; // USD
  const progressToFreeShipping = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountAmount = (cartSubtotal * appliedCoupon.discountPercent) / 100;
    } else if (appliedCoupon.fixedDiscount) {
      discountAmount = Math.min(cartSubtotal, appliedCoupon.fixedDiscount);
    }
  }

  const isFreeShippingUnlocked = cartSubtotal >= FREE_SHIPPING_THRESHOLD || appliedCoupon?.freeShipping;
  const estimatedShipping = isFreeShippingUnlocked ? 0 : 15;
  const estimatedTax = (cartSubtotal - discountAmount) * 0.05; // 5% tax
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + estimatedShipping + estimatedTax);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput.trim());
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden flex justify-end"
          id="cart-drawer-overlay"
        >
          {/* Backdrop Fade */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Slide-In Drawer */}
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="theme-dark relative w-full max-w-md bg-[#141418]/90 backdrop-blur-2xl border-l border-white/15 h-full flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] z-10"
            onClick={(e) => e.stopPropagation()}
            id="cart-drawer"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                  Shopping Bag
                </h2>
                <span className="bg-white/[0.05] text-[#d4af37] text-xs px-2.5 py-0.5 border border-[#d4af37]/40 font-mono shadow-sm">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {cart.length > 0 && (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={clearCart}
                    className="text-xs text-[#a8a192] hover:text-[#d4af37] transition-colors cursor-pointer uppercase tracking-wider font-medium"
                    title="Empty shopping cart"
                  >
                    Clear
                  </motion.button>
                )}
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  id="close-cart-btn"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="bg-white/[0.025] px-5 py-3 border-b border-white/10">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="text-[11px] text-[#a8a192] font-light">
                  {isFreeShippingUnlocked ? (
                    <span className="text-[#d4af37] font-medium">
                      Complimentary White-Glove Shipping Unlocked
                    </span>
                  ) : (
                    <span>
                      Add <strong className="text-[#d4af37] font-semibold">{formatPrice(amountNeededForFreeShipping)}</strong> for Complimentary Delivery
                    </span>
                  )}
                </span>
                <span className="text-[10px] text-[#d4af37] font-mono">
                  {Math.round(progressToFreeShipping)}%
                </span>
              </div>
              <div className="w-full h-1 bg-white/[0.05] overflow-hidden">
                <motion.div
                  className="h-full bg-[#d4af37]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToFreeShipping}%` }}
                  transition={{ type: 'spring', stiffness: 140, damping: 22 }}
                />
              </div>
            </div>

            {/* Cart Item List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white/[0.01]">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-16 h-16 bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#a8a192]">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headline text-lg text-[#FAF7F2] font-normal">Your bag is empty</h3>
                    <p className="text-xs text-[#a8a192] max-w-xs font-light">
                      Discover virgin human hair wigs, fine jewelry, luxury perfumes, and beauty essentials.
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    {...buttonTapPreset}
                    onClick={() => {
                      setIsCartOpen(false);
                      setCategory('all');
                      const el = document.getElementById('catalog');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs px-6 py-3 transition-colors cursor-pointer uppercase tracking-widest mt-2 shadow-md"
                  >
                    Explore Haute Collection
                  </motion.button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white/[0.035] hover:bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-white/20 p-3.5 flex gap-3.5 items-center overflow-hidden transition-all shadow-sm"
                    >
                      {/* Image Thumbnail */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover bg-[#1e1e24] shrink-0 border border-white/10"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-headline text-xs sm:text-sm text-[#FAF7F2] truncate font-normal">
                          {item.product.name}
                        </h4>
                        <div className="text-xs text-[#d4af37] font-semibold mt-0.5">
                          {formatPrice(item.unitPrice)}
                        </div>

                        {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                          <div className="text-[10px] text-[#a8a192] truncate mt-0.5 font-light">
                            {Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(' • ')}
                          </div>
                        )}

                        {/* Quantity controls */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-white/10 bg-white/[0.04]">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.92 }}
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-[#a8a192] hover:text-[#d4af37] cursor-pointer"
                              aria-label="Decrease"
                            >
                              <Minus className="w-3 h-3" />
                            </motion.button>
                            <span className="w-6 text-center text-xs font-mono font-medium text-[#FAF7F2]">
                              {item.quantity}
                            </span>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.92 }}
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-[#a8a192] hover:text-[#d4af37] cursor-pointer"
                              aria-label="Increase"
                            >
                              <Plus className="w-3 h-3" />
                            </motion.button>
                          </div>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            onClick={() => removeFromCart(item.id)}
                            className="text-[#a8a192] hover:text-rose-400 p-1 transition-colors cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>
                      </div>

                      {/* Subtotal for line */}
                      <div className="text-right">
                        <div className="font-mono text-xs text-[#FAF7F2] font-semibold">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Area with Promo Code & Totals */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-white/[0.02] space-y-4">
                {/* Coupon Input */}
                <div>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-white/[0.05] backdrop-blur-md border border-[#d4af37]/40 text-[#d4af37] px-3 py-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5" />
                        <span className="font-mono font-semibold">{appliedCoupon.code}</span>
                        <span className="text-[11px] text-[#a8a192]">
                          (Saved {formatPrice(discountAmount)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="text-[#a8a192] hover:text-rose-400 cursor-pointer"
                        title="Remove coupon"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="VIP Privilege / Promo Code"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 bg-white/[0.04] backdrop-blur-md border border-white/10 px-3 py-2 text-xs text-[#FAF7F2] uppercase focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                      />
                      <button
                        type="submit"
                        className="bg-white/[0.06] hover:bg-white/[0.1] text-[#FAF7F2] font-semibold px-4 py-2 text-xs uppercase tracking-wider transition-colors cursor-pointer border border-white/10 backdrop-blur-md"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && <p className="text-[11px] text-rose-400 mt-1">{couponError}</p>}
                </div>

                {/* Subtotal, Discount & Grand Total Breakdown */}
                <div className="space-y-1.5 text-xs text-[#a8a192] pt-2 border-t border-white/10 font-light">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-[#FAF7F2] font-normal">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#d4af37]">
                      <span>Privilege Discount ({appliedCoupon?.code})</span>
                      <span className="font-mono">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>White-Glove Delivery</span>
                    <span className="font-mono">
                      {isFreeShippingUnlocked ? (
                        <span className="text-[#d4af37]">COMPLIMENTARY</span>
                      ) : (
                        formatPrice(estimatedShipping)
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Estimated Valuation Tax (5%)</span>
                    <span className="font-mono">{formatPrice(estimatedTax)}</span>
                  </div>

                  <div className="flex justify-between text-sm font-normal text-[#FAF7F2] pt-3 border-t border-white/10">
                    <span className="font-headline tracking-wider uppercase">Grand Total</span>
                    <span className="font-mono text-base font-semibold text-[#d4af37]">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <motion.button
                  type="button"
                  {...buttonTapPreset}
                  onClick={handleProceedToCheckout}
                  className="w-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3.5 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-[0.2em] text-xs shadow-lg"
                  id="checkout-btn"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-[#a8a192] font-light">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>256-Bit Encrypted Atelier Concierge Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
