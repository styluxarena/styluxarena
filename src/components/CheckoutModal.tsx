import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
import { VaulDrawer } from './VaulDrawer';
import {
  CreditCard,
  Building,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  MapPin,
  Package,
} from 'lucide-react';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    formatPrice,
    currency,
    createOrder,
    setIsOrdersOpen,
    user,
    theme,
  } = useShop();

  const isLight = theme === 'light';

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [country, setCountry] = useState('Nigeria');

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name);
      setCustomerEmail((prev) => prev || user.email);
    }
  }, [user]);

  const [deliveryMethod, setDeliveryMethod] = useState<'express' | 'same_day'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'apple_pay'>('card');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [openSection, setOpenSection] = useState<'address' | 'payment' | 'summary' | null>('address');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const shippingFee =
    deliveryMethod === 'same_day' ? 50 : cartSubtotal >= 150 ? 0 : 15;
  const tax = cartSubtotal * 0.05;
  const grandTotal = Math.max(0, cartSubtotal + shippingFee + tax);

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim() || !street.trim() || !city.trim()) {
      setOpenSection('address');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      const orderItems = cart.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        category: item.product.category,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        selectedVariants: item.selectedVariants,
        image: item.product.images[0],
      }));

      const newOrder = createOrder({
        items: orderItems,
        subtotal: cartSubtotal,
        discount: 0,
        shipping: shippingFee,
        tax,
        total: grandTotal,
        currency,
        shippingAddress: {
          name: customerName.trim(),
          email: customerEmail.trim(),
          phone: customerPhone.trim(),
          street: street.trim(),
          city: city.trim(),
          state: state.trim() || city.trim(),
          country: country.trim() || 'Nigeria',
          postalCode: '00000',
        },
        paymentMethod,
        paymentStatus: 'paid',
        status: 'processing',
        estimatedDelivery:
          deliveryMethod === 'same_day'
            ? 'Today by 6:00 PM'
            : '1–2 Business Days',
      });

      setCompletedOrder(newOrder);
      setIsProcessing(false);

      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
        colors: ['#d4af37', '#e5c158', '#ffffff'],
      });
    }, 800);
  };

  const handleFinish = () => {
    handleClose();
    setIsOrdersOpen(true);
  };

  const inputClass = `w-full px-3 py-2.5 rounded-xl border text-xs outline-none transition-colors ${
    isLight
      ? 'bg-white border-black/15 text-[#17161a] placeholder:text-black/40 focus:border-[#d4af37]'
      : 'bg-white/[0.05] border-white/15 text-white placeholder:text-white/40 focus:border-[#d4af37]'
  }`;

  const labelClass = `block text-[11px] font-medium mb-1 ${
    isLight ? 'text-black/70' : 'text-white/75'
  }`;

  const sectionCardClass = `rounded-2xl border overflow-hidden ${
    isLight ? 'border-black/10 bg-white' : 'border-white/10 bg-white/[0.03]'
  }`;

  const paymentLabel =
    paymentMethod === 'card' ? 'Card' : paymentMethod === 'transfer' ? 'Transfer' : 'Apple Pay';

  const footer =
    !completedOrder && cart.length > 0 ? (
      <div className="space-y-3">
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
          type="submit"
          form="checkout-form"
          disabled={isProcessing}
          id="place-order-btn"
          className="w-full py-3.5 px-5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] disabled:opacity-60 text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer"
        >
          <span>{isProcessing ? 'Processing...' : `Place Order · ${formatPrice(grandTotal)}`}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    ) : undefined;

  return (
    <VaulDrawer
      id="checkout-modal"
      open={isCheckoutOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
      title={completedOrder ? 'Order Confirmed' : 'Checkout'}
      subtitle={
        completedOrder
          ? `Order #${completedOrder.orderNumber}`
          : `${cart.length} ${cart.length === 1 ? 'item' : 'items'} · ${formatPrice(grandTotal)}`
      }
      maxWidthClass="max-w-2xl"
      footer={footer}
    >
      {completedOrder ? (
        <div className="py-6 text-center space-y-5 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl border border-[#d4af37] bg-[#d4af37]/10 flex items-center justify-center mx-auto text-[#d4af37]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <h3 className="font-headline text-xl font-bold">Thank you for your order</h3>
            <p className={`text-xs ${isLight ? 'text-black/65' : 'text-white/65'}`}>
              Confirmation sent to <strong>{completedOrder.shippingAddress.email}</strong>
            </p>
          </div>

          <div
            className={`rounded-2xl border p-4 text-left space-y-2 text-xs ${
              isLight ? 'border-black/10 bg-white' : 'border-white/10 bg-white/[0.04]'
            }`}
          >
            <div className="flex justify-between">
              <span className={isLight ? 'text-black/60' : 'text-white/60'}>Order Number</span>
              <span className="font-mono font-semibold text-[#d4af37]">
                {completedOrder.orderNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className={isLight ? 'text-black/60' : 'text-white/60'}>Total Paid</span>
              <span className="font-mono font-semibold">{formatPrice(completedOrder.total)}</span>
            </div>
            <div className="flex justify-between">
              <span className={isLight ? 'text-black/60' : 'text-white/60'}>Estimated Delivery</span>
              <span>{completedOrder.estimatedDelivery}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleFinish}
              className="flex-1 py-3 px-4 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              View Orders
            </button>
            <button
              type="button"
              onClick={handleClose}
              className={`py-3 px-5 rounded-full border text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors ${
                isLight
                  ? 'border-black/15 hover:bg-black/5 text-[#17161a]'
                  : 'border-white/15 hover:bg-white/10 text-white'
              }`}
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3">
          {/* 1. Collapsible Delivery Address */}
          <div className={sectionCardClass}>
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'address' ? null : 'address')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider">
                    1. Delivery Details
                  </div>
                  {openSection !== 'address' && (
                    <div
                      className={`text-[11px] truncate ${
                        isLight ? 'text-black/60' : 'text-white/60'
                      }`}
                    >
                      {customerName ? `${customerName}${city ? ` · ${city}` : ''}` : 'Tap to enter address'}
                    </div>
                  )}
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  openSection === 'address' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {openSection === 'address' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`overflow-hidden border-t ${
                    isLight ? 'border-black/10' : 'border-white/10'
                  }`}
                >
                  <div className="p-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>Full Name</label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Your full name"
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Email</label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className={labelClass}>Phone</label>
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+234 ..."
                          className={`${inputClass} font-mono`}
                          required
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Street Address</label>
                        <input
                          type="text"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          placeholder="House / Street"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label className={labelClass}>City</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="City"
                          className={inputClass}
                          required
                        />
                      </div>
                      <div>
                        <label className={labelClass}>State</label>
                        <input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          placeholder="State"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Country</label>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          placeholder="Country"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Collapsible Delivery & Payment */}
          <div className={sectionCardClass}>
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'payment' ? null : 'payment')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <CreditCard className="w-4 h-4 text-[#d4af37] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider">
                    2. Delivery &amp; Payment
                  </div>
                  {openSection !== 'payment' && (
                    <div
                      className={`text-[11px] truncate ${
                        isLight ? 'text-black/60' : 'text-white/60'
                      }`}
                    >
                      {deliveryMethod === 'same_day' ? 'Same-Day Courier' : 'Express Delivery'} · {paymentLabel}
                    </div>
                  )}
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  openSection === 'payment' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {openSection === 'payment' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`overflow-hidden border-t ${
                    isLight ? 'border-black/10' : 'border-white/10'
                  }`}
                >
                  <div className="p-4 space-y-4">
                    {/* Delivery Speed */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('express')}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          deliveryMethod === 'express'
                            ? 'border-[#d4af37] bg-[#d4af37]/10'
                            : isLight
                            ? 'border-black/10 hover:bg-black/[0.03]'
                            : 'border-white/10 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="text-xs font-semibold flex justify-between">
                          <span>Express</span>
                          <span className="font-mono text-[#d4af37]">
                            {cartSubtotal >= 150 ? 'Free' : formatPrice(15)}
                          </span>
                        </div>
                        <div className={`text-[10px] mt-0.5 ${isLight ? 'text-black/60' : 'text-white/60'}`}>
                          1–2 business days
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('same_day')}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          deliveryMethod === 'same_day'
                            ? 'border-[#d4af37] bg-[#d4af37]/10'
                            : isLight
                            ? 'border-black/10 hover:bg-black/[0.03]'
                            : 'border-white/10 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="text-xs font-semibold flex justify-between">
                          <span>Same-Day</span>
                          <span className="font-mono text-[#d4af37]">{formatPrice(50)}</span>
                        </div>
                        <div className={`text-[10px] mt-0.5 ${isLight ? 'text-black/60' : 'text-white/60'}`}>
                          Today by 6 PM
                        </div>
                      </button>
                    </div>

                    {/* Payment Options */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'card', label: 'Card', icon: <CreditCard className="w-4 h-4 text-[#d4af37]" /> },
                        { id: 'transfer', label: 'Transfer', icon: <Building className="w-4 h-4 text-[#d4af37]" /> },
                        { id: 'apple_pay', label: 'Apple Pay', icon: <Smartphone className="w-4 h-4 text-[#d4af37]" /> },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id as 'card' | 'transfer' | 'apple_pay')}
                          className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                            paymentMethod === m.id
                              ? 'border-[#d4af37] bg-[#d4af37]/10'
                              : isLight
                              ? 'border-black/10 hover:bg-black/[0.03]'
                              : 'border-white/10 hover:bg-white/[0.05]'
                          }`}
                        >
                          {m.icon}
                          <span className="text-[11px] font-semibold">{m.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          placeholder="Card number"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className={`${inputClass} font-mono`}
                        />
                        <div className="grid grid-cols-2 gap-2.5">
                          <input
                            type="text"
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className={`${inputClass} font-mono`}
                          />
                          <input
                            type="password"
                            placeholder="CVV"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className={`${inputClass} font-mono`}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Collapsible Order Summary */}
          <div className={sectionCardClass}>
            <button
              type="button"
              onClick={() => setOpenSection(openSection === 'summary' ? null : 'summary')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Package className="w-4 h-4 text-[#d4af37] shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider">
                    3. Order Summary ({cart.length})
                  </div>
                  {openSection !== 'summary' && (
                    <div
                      className={`text-[11px] truncate ${
                        isLight ? 'text-black/60' : 'text-white/60'
                      }`}
                    >
                      Subtotal {formatPrice(cartSubtotal)} · Total {formatPrice(grandTotal)}
                    </div>
                  )}
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  openSection === 'summary' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {openSection === 'summary' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className={`overflow-hidden border-t ${
                    isLight ? 'border-black/10' : 'border-white/10'
                  }`}
                >
                  <div className="p-4 space-y-3 text-xs">
                    <div className="space-y-2 max-h-44 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-2.5">
                          <img
                            src={item.product.images[0]}
                            alt=""
                            className="w-9 h-9 rounded-lg object-cover shrink-0 bg-black/10"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{item.product.name}</div>
                            <div className={isLight ? 'text-[10px] text-black/55' : 'text-[10px] text-white/55'}>
                              {item.quantity} × {formatPrice(item.unitPrice)}
                            </div>
                          </div>
                          <div className="font-mono font-semibold text-[#d4af37]">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div
                      className={`pt-2.5 border-t space-y-1.5 ${
                        isLight ? 'border-black/10 text-black/75' : 'border-white/10 text-white/75'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-mono">{formatPrice(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery</span>
                        <span className="font-mono">
                          {shippingFee === 0 ? (
                            <span className="text-[#d4af37] font-semibold">Complimentary</span>
                          ) : (
                            formatPrice(shippingFee)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (5%)</span>
                        <span className="font-mono">{formatPrice(tax)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>
      )}
    </VaulDrawer>
  );
};
