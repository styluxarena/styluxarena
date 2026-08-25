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

  const FREE_SHIPPING_THRESHOLD = 100; // USD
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
  const estimatedTax = (cartSubtotal - discountAmount) * 0.05; // 5% standard luxury duty/tax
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
      className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
      id="cart-drawer-overlay"
    >
      <div
        className="w-full max-w-md bg-white border-l border-slate-200 h-full flex flex-col justify-between shadow-2xl text-slate-900"
        onClick={(e) => e.stopPropagation()}
        id="cart-drawer"
      >
        {/* Header */}
        <div className="p-3.5 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Shopping Bag</h2>
            <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-bold border border-slate-200">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-[11px] text-slate-500 hover:text-rose-600 transition-colors"
                title="Empty shopping bag"
              >
                Clear all
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
              id="close-cart-btn"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-slate-50 px-3.5 py-2 border-b border-slate-200">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-slate-700 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              {isFreeShippingUnlocked ? (
                <strong className="text-emerald-700 font-bold">
                  Free Express Shipping unlocked!
                </strong>
              ) : (
                <span>
                  Add <strong className="text-indigo-600 font-bold">{formatPrice(amountNeededForFreeShipping)}</strong> for Free Delivery
                </span>
              )}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              {Math.round(progressToFreeShipping)}%
            </span>
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded transition-all duration-300"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">Your bag is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Discover luxury jewelry, fashion clothing, French perfumes, organic skincare, and artisan drinks.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 justify-center pt-2">
                <button
                  onClick={() => {
                    setCategory('jewelry');
                    setIsCartOpen(false);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs border border-slate-200 transition-colors"
                >
                  Jewelry
                </button>
                <button
                  onClick={() => {
                    setCategory('perfume');
                    setIsCartOpen(false);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs border border-slate-200 transition-colors"
                >
                  Perfumes
                </button>
                <button
                  onClick={() => {
                    setCategory('drink');
                    setIsCartOpen(false);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs border border-slate-200 transition-colors"
                >
                  Drinks
                </button>
              </div>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded p-2.5 flex gap-2.5 items-center hover:border-slate-300 transition-colors"
              >
                {/* Item Thumbnail */}
                <div className="w-14 h-14 rounded overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-start justify-between gap-1">
                    <h4 className="font-bold text-slate-900 text-xs truncate">
                      {item.product.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-rose-600 p-0.5 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Selected Variants */}
                  {Object.entries(item.selectedVariants).length > 0 && (
                    <div className="flex flex-wrap gap-1 text-[9px] text-slate-500">
                      {Object.entries(item.selectedVariants).map(([k, v]) => (
                        <span key={k} className="bg-slate-100 px-1 py-0.2 rounded border border-slate-200">
                          {v}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Price & Quantity Controls */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-bold text-xs text-indigo-600 font-mono">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>

                    <div className="flex items-center bg-slate-100 border border-slate-200 rounded overflow-hidden">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="px-1.5 py-0.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-mono font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="px-1.5 py-0.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-3.5 border-t border-slate-200 bg-slate-50 space-y-2.5">
            
            {/* Promo Code Applicator */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded text-xs text-emerald-800">
                <div className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Promo <strong>{appliedCoupon.code}</strong> applied</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-slate-500 hover:text-rose-600 text-[11px] underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. STYLUX15)"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      setCouponError('');
                    }}
                    className="flex-1 bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 uppercase placeholder:normal-case focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded border border-slate-300 transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponError && (
                  <p className="text-[11px] text-rose-600 px-1">{couponError}</p>
                )}
              </form>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1 text-xs text-slate-600 pt-0.5">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-mono">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span className="font-mono">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="text-slate-900 font-mono">
                  {estimatedShipping === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE</span>
                  ) : (
                    formatPrice(estimatedShipping)
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5%)</span>
                <span className="text-slate-900 font-mono">{formatPrice(estimatedTax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
                <span>Total Due</span>
                <span className="text-indigo-600 font-mono text-base">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              id="cart-proceed-checkout-btn"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>256-Bit SSL Encrypted Checkout</span>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
