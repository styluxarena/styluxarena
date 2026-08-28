import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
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
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 30; // USD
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
  const estimatedShipping = isFreeShippingUnlocked ? 0 : 5;
  const estimatedTax = (cartSubtotal - discountAmount) * 0.05; // 5% standard tax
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
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
      onClick={() => setIsCartOpen(false)}
      id="cart-drawer-overlay"
    >
      <div
        className="w-full max-w-md bg-white border-l border-pink-200 h-full flex flex-col justify-between shadow-2xl text-slate-900 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
        id="cart-drawer"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-pink-50/50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-pink-600" />
            <h2 className="font-extrabold text-base text-slate-900 uppercase">Your Shopping Cart</h2>
            <span className="bg-pink-100 text-pink-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-pink-200">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-slate-400 hover:text-pink-600 transition-colors cursor-pointer font-semibold"
                title="Empty shopping cart"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-xl bg-white text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
              id="close-cart-btn"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-pink-50/80 px-4 py-2.5 border-b border-pink-100">
          <div className="flex items-center justify-between text-xs mb-1.5 font-bold">
            <span className="text-[11px] text-slate-700">
              {isFreeShippingUnlocked ? (
                <span className="text-emerald-700 flex items-center gap-1 font-extrabold">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  Free Shipping Unlocked! 💖
                </span>
              ) : (
                <span>
                  Add <strong className="text-pink-600 font-mono font-black">{formatPrice(amountNeededForFreeShipping)}</strong> for Free Shipping
                </span>
              )}
            </span>
            <span className="text-[10px] text-pink-600 font-mono">{Math.round(progressToFreeShipping)}%</span>
          </div>
          <div className="w-full h-2 bg-pink-200/70 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-600 transition-all duration-300 rounded-full"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fffbfc]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">Your bag is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Discover virgin hair wigs, luxury jewelry, perfumes, and beauty essentials.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCategory('all');
                }}
                className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-2xl transition-all cursor-pointer shadow-md uppercase tracking-wider"
              >
                Shop Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-pink-200 rounded-2xl p-3 flex gap-3 items-center shadow-xs"
              >
                {/* Image */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-14 h-14 object-cover rounded-xl bg-pink-50 shrink-0 border border-pink-100"
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-900 truncate">
                    {item.product.name}
                  </h4>
                  <div className="text-[11px] text-pink-600 font-mono font-extrabold mt-0.5">
                    {formatPrice(item.unitPrice)} each
                  </div>

                  {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                    <div className="text-[9px] text-slate-500 truncate mt-0.5 font-medium">
                      {Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(' • ')}
                    </div>
                  )}

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-pink-200 bg-pink-50/50 rounded-xl">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-slate-600 hover:text-pink-600 cursor-pointer"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-slate-600 hover:text-pink-600 cursor-pointer"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-pink-600 p-1 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Subtotal for line */}
                <div className="text-right">
                  <div className="font-mono font-black text-xs text-slate-900">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Area with Promo Code & Totals */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-pink-100 bg-white space-y-3">
            
            {/* Promo Code Input */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-pink-50 border border-pink-200 text-pink-700 p-2.5 rounded-2xl text-xs">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-pink-600" />
                    <span className="font-black font-mono">{appliedCoupon.code}</span>
                    <span className="text-[10px] text-slate-500">({appliedCoupon.description})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-pink-600 hover:underline font-bold text-[11px] cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Coupon (e.g. GLOW10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 bg-pink-50/50 text-slate-900 text-xs px-3 py-2 rounded-xl border border-pink-200 uppercase focus:border-pink-500 focus:outline-none placeholder:text-slate-400 font-mono font-bold"
                  />
                  <button
                    type="submit"
                    className="bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold px-3.5 py-2 rounded-xl text-xs border border-pink-300 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <div className="text-[10px] text-rose-500 font-semibold mt-1">{couponError}</div>
              )}
            </div>

            {/* Calculations */}
            <div className="space-y-1 text-xs text-slate-700 border-t border-pink-100 pt-2.5 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal:</span>
                <span className="text-slate-800 font-bold">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount:</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping:</span>
                <span className="text-slate-800 font-bold">
                  {estimatedShipping === 0 ? <strong className="text-emerald-600 font-extrabold">FREE</strong> : formatPrice(estimatedShipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimated Tax:</span>
                <span className="text-slate-800">{formatPrice(estimatedTax)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-slate-900 border-t border-pink-100 pt-2">
                <span>Total:</span>
                <span className="text-pink-600 text-base">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 active:scale-98 transition-all cursor-pointer"
              id="cart-proceed-checkout-btn"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Secure 256-Bit SSL Checkout</span>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
