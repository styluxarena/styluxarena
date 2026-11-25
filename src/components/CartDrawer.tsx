import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { VaulDrawer } from './VaulDrawer';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ChevronDown,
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
    setIsCheckoutOpen,
    setCategory,
    theme,
  } = useShop();

  const [showBreakdown, setShowBreakdown] = useState(false);

  const isLight = theme === 'light';
  const FREE_SHIPPING_THRESHOLD = 150;
  const isFreeShippingUnlocked = cartSubtotal >= FREE_SHIPPING_THRESHOLD;
  const estimatedShipping = isFreeShippingUnlocked ? 0 : 15;
  const estimatedTax = cartSubtotal * 0.05;
  const grandTotal = Math.max(0, cartSubtotal + estimatedShipping + estimatedTax);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const footer =
    cart.length > 0 ? (
      <div className="space-y-3">
        {/* Collapsible Breakdown */}
        <div
          className={`rounded-2xl border overflow-hidden ${
            isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.03]'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowBreakdown(!showBreakdown)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs cursor-pointer"
          >
            <span className={isLight ? 'text-black/70 font-medium' : 'text-white/75 font-medium'}>
              Price Breakdown
            </span>
            <span className="flex items-center gap-1.5 font-mono font-semibold text-[#d4af37]">
              <span>{formatPrice(grandTotal)}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showBreakdown ? 'rotate-180' : ''}`}
              />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showBreakdown && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={`overflow-hidden border-t ${
                  isLight ? 'border-black/10' : 'border-white/10'
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 space-y-1.5 text-xs ${
                    isLight ? 'text-black/75' : 'text-white/75'
                  }`}
                >
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono font-medium">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="font-mono">
                      {isFreeShippingUnlocked ? (
                        <span className="text-[#d4af37] font-semibold">Complimentary</span>
                      ) : (
                        formatPrice(estimatedShipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (5%)</span>
                    <span className="font-mono">{formatPrice(estimatedTax)}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Total + Checkout CTA */}
        <div className="flex items-center justify-between px-1">
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${
              isLight ? 'text-black/70' : 'text-white/75'
            }`}
          >
            Total
          </span>
          <span className="font-mono text-lg font-bold text-[#d4af37]">
            {formatPrice(grandTotal)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleProceedToCheckout}
          id="checkout-btn"
          className="w-full py-3.5 px-5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer active:scale-[0.99]"
        >
          <span>Proceed to Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    ) : undefined;

  return (
    <VaulDrawer
      id="cart-drawer"
      open={isCartOpen}
      onOpenChange={setIsCartOpen}
      title="Shopping Bag"
      subtitle={`${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
      maxWidthClass="max-w-lg"
      headerExtra={
        cart.length > 0 ? (
          <button
            type="button"
            onClick={clearCart}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
              isLight
                ? 'text-black/60 hover:text-rose-600 hover:bg-black/5'
                : 'text-white/65 hover:text-rose-400 hover:bg-white/10'
            }`}
          >
            Clear
          </button>
        ) : null
      }
      footer={footer}
    >
      {cart.length === 0 ? (
        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
          <div
            className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${
              isLight
                ? 'bg-black/[0.03] border-black/10 text-black/45'
                : 'bg-white/[0.04] border-white/10 text-white/50'
            }`}
          >
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-headline text-base font-bold">Your bag is empty</h3>
            <p className={`text-xs max-w-xs ${isLight ? 'text-black/60' : 'text-white/60'}`}>
              Add wigs, jewelry, watches, or fashion pieces to get started.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsCartOpen(false);
              setCategory('all');
              const el = document.getElementById('sanctuary-showcase');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-2 px-6 py-2.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
          >
            Browse Boutique
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {cart.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-3 flex gap-3 items-center ${
                isLight
                  ? 'bg-white border-black/10'
                  : 'bg-white/[0.04] border-white/10'
              }`}
            >
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black/10"
              />

              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="font-headline text-xs sm:text-sm font-semibold truncate">
                  {item.product.name}
                </h4>
                {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                  <p
                    className={`text-[11px] truncate ${
                      isLight ? 'text-black/60' : 'text-white/60'
                    }`}
                  >
                    {Object.entries(item.selectedVariants)
                      .map(([, v]) => v)
                      .join(' · ')}
                  </p>
                )}

                <div className="flex items-center gap-2.5 pt-0.5">
                  <div
                    className={`inline-flex items-center rounded-full border ${
                      isLight ? 'border-black/15 bg-black/[0.02]' : 'border-white/15 bg-white/5'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:text-[#d4af37] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-mono font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:text-[#d4af37] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      isLight
                        ? 'text-black/45 hover:text-rose-600'
                        : 'text-white/50 hover:text-rose-400'
                    }`}
                    title="Remove item"
                    aria-label={`Remove ${item.product.name}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="font-mono text-xs sm:text-sm font-bold text-[#d4af37]">
                  {formatPrice(item.unitPrice * item.quantity)}
                </div>
                {item.quantity > 1 && (
                  <div
                    className={`font-mono text-[10px] ${
                      isLight ? 'text-black/50' : 'text-white/50'
                    }`}
                  >
                    {formatPrice(item.unitPrice)} ea
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </VaulDrawer>
  );
};
