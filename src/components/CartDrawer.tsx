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
      className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-xs flex justify-end"
      onClick={() => setIsCartOpen(false)}
      id="cart-drawer-overlay"
    >
      <div
        className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between shadow-2xl text-slate-100"
        onClick={(e) => e.stopPropagation()}
        id="cart-drawer"
      >
        {/* Header */}
        <div className="p-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Shopping Bag</h2>
            <span className="bg-amber-500/10 text-amber-400 text-xs px-2 py-0.5 rounded font-bold border border-amber-500/30">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                title="Empty shopping bag"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              id="close-cart-btn"
              aria-label="Close cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Indicator (Gold Accent) */}
        <div className="bg-slate-950 px-3.5 py-2.5 border-b border-slate-800">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[11px] font-semibold text-slate-300">
              {isFreeShippingUnlocked ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Free Express Delivery Unlocked!
                </span>
              ) : (
                <span>
                  Add <strong className="text-amber-400 font-mono">{formatPrice(amountNeededForFreeShipping)}</strong> for Free Delivery
                </span>
              )}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">{Math.round(progressToFreeShipping)}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-300 rounded-full"
              style={{ width: `${progressToFreeShipping}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-200">Your bag is empty</h3>
                <p className="text-xs text-slate-400 max-w-xs">
                  Discover luxury HD lace wigs, fine 18k jewelry, French perfumes, and silk gowns.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCategory('all');
                }}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded transition-all shadow-sm"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800 rounded p-2.5 flex gap-3 items-center"
              >
                {/* Image */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-14 h-14 object-cover rounded bg-slate-900 border border-slate-800 shrink-0"
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-100 truncate">
                    {item.product.name}
                  </h4>
                  <div className="text-[10px] text-amber-400 font-mono font-bold mt-0.5">
                    {formatPrice(item.unitPrice)} each
                  </div>

                  {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                    <div className="text-[9px] text-slate-400 truncate mt-0.5">
                      {Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(' • ')}
                    </div>
                  )}

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center border border-slate-700 bg-slate-900 rounded">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-slate-400 hover:text-white"
                        aria-label="Decrease"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-mono font-bold text-slate-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-slate-400 hover:text-white"
                        aria-label="Increase"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Subtotal for line */}
                <div className="text-right">
                  <div className="font-mono font-bold text-xs text-slate-100">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Area with Promo Code & Totals */}
        {cart.length > 0 && (
          <div className="p-3.5 border-t border-slate-800 bg-slate-950 space-y-3">
            
            {/* Promo Code Input */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-amber-500/10 border border-amber-500/30 text-amber-300 p-2 rounded text-xs">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-bold">{appliedCoupon.code}</span>
                    <span className="text-[10px] text-slate-400">({appliedCoupon.description})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-rose-400 hover:underline font-bold text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. STYLUX15)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 bg-slate-900 text-slate-100 text-xs px-2.5 py-1.5 rounded border border-slate-800 uppercase focus:border-amber-500 focus:outline-none placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold px-3 py-1.5 rounded text-xs border border-amber-500/30"
                  >
                    Apply
                  </button>
                </form>
              )}
              {couponError && (
                <div className="text-[10px] text-rose-400 mt-1">{couponError}</div>
              )}
            </div>

            {/* Calculations */}
            <div className="space-y-1 text-xs text-slate-300 border-t border-slate-800 pt-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Subtotal:</span>
                <span className="text-slate-200">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-amber-400 font-semibold">
                  <span>Discount:</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Shipping:</span>
                <span className="text-slate-200">
                  {estimatedShipping === 0 ? <strong className="text-emerald-400">FREE</strong> : formatPrice(estimatedShipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Tax:</span>
                <span className="text-slate-200">{formatPrice(estimatedTax)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white border-t border-slate-800 pt-1.5">
                <span>Total:</span>
                <span className="text-amber-400 text-base">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
              id="cart-proceed-checkout-btn"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400">
              <ShieldCheck className="w-3 h-3 text-amber-400" />
              <span>256-Bit Encrypted Secure Checkout</span>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
