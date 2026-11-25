import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
import { modalVariants, backdropVariants, buttonTapPreset } from '../utils/motion';
import {
  X,
  CreditCard,
  Building,
  Smartphone,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    formatPrice,
    appliedCoupon,
    currency,
    createOrder,
    setIsOrdersOpen,
    user,
  } = useShop();

  const [customerName, setCustomerName] = useState(user?.name || 'Lady Vivienne Grey');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'patron@styluxarena.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (800) 789-5898');
  const [street, setStreet] = useState('742 Luxury Boulevard');
  const [city, setCity] = useState('New York');
  const [state, setState] = useState('New York');
  const [country, setCountry] = useState('United States');
  const [postalCode, setPostalCode] = useState('10001');

  React.useEffect(() => {
    if (user) {
      setCustomerName(user.name);
      setCustomerEmail(user.email);
    }
  }, [user]);

  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'same_day'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'apple_pay' | 'cod'>('card');

  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountPercent) {
      discountAmount = (cartSubtotal * appliedCoupon.discountPercent) / 100;
    } else if (appliedCoupon.fixedDiscount) {
      discountAmount = Math.min(cartSubtotal, appliedCoupon.fixedDiscount);
    }
  }

  const shippingFee =
    deliveryMethod === 'same_day'
      ? 50
      : deliveryMethod === 'express'
      ? cartSubtotal >= 150 ? 0 : 15
      : 0;

  const tax = (cartSubtotal - discountAmount) * 0.05;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee + tax);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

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
        discount: discountAmount,
        shipping: shippingFee,
        tax: tax,
        total: grandTotal,
        currency: currency,
        shippingAddress: {
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          street: street,
          city: city,
          state: state,
          country: country,
          postalCode: postalCode,
        },
        paymentMethod: paymentMethod,
        paymentStatus: 'paid',
        status: 'processing',
        estimatedDelivery:
          deliveryMethod === 'same_day'
            ? 'Today by 6:00 PM via Private Atelier Courier'
            : deliveryMethod === 'express'
            ? 'Tomorrow, 1-2 Days White-Glove Transit'
            : '3-5 Business Days Insured Transit',
      });

      setCompletedOrder(newOrder);
      setIsProcessing(false);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#d4af37', '#e5c158', '#ffffff', '#997b25'],
      });
    }, 900);
  };

  const handleFinish = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
    setIsOrdersOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
        id="checkout-modal-overlay"
      >
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => !completedOrder && setIsCheckoutOpen(false)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="theme-dark relative bg-[#141418]/90 backdrop-blur-2xl border border-white/20 max-w-3xl w-full overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] my-auto max-h-[90vh] flex flex-col z-10"
          onClick={(e) => e.stopPropagation()}
          id="checkout-modal"
        >
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02] shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 border border-[#d4af37]/40 flex items-center justify-center bg-white/[0.05] backdrop-blur-sm">
                <Lock className="w-4 h-4 text-[#d4af37]" />
              </div>
              <div>
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                  {completedOrder ? 'Order Registered' : 'Atelier Concierge Checkout'}
                </h2>
                <p className="text-[11px] text-[#a8a192] font-light">
                  Insured White-Glove Delivery &amp; 256-Bit Encrypted Protocol
                </p>
              </div>
            </div>

            {!completedOrder && (
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                id="close-checkout-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Content Area */}
          <div className="p-6 overflow-y-auto flex-1 bg-white/[0.01]">
            {completedOrder ? (
              <div className="py-6 text-center space-y-4 max-w-md mx-auto">
                <div className="w-16 h-16 bg-white/[0.05] backdrop-blur-md border border-[#d4af37] flex items-center justify-center mx-auto text-[#d4af37] shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase font-semibold text-[#d4af37] tracking-[0.2em]">
                    Payment Authorized
                  </span>
                  <h3 className="font-headline text-2xl text-[#FAF7F2] font-normal uppercase">
                    Thank You For Your Order
                  </h3>
                  <p className="text-xs text-[#a8a192] font-light">
                    Confirmation dossier dispatched to <strong className="text-[#FAF7F2]">{completedOrder.shippingAddress.email}</strong>
                  </p>
                </div>

                <div className="bg-white/[0.035] backdrop-blur-md p-5 border border-white/10 text-left space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#a8a192]">Order Number:</span>
                    <span className="font-semibold text-[#d4af37] font-mono">{completedOrder.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a8a192]">Tracking Code:</span>
                    <span className="text-[#FAF7F2] font-mono">{completedOrder.trackingNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a8a192]">Total Amount:</span>
                    <span className="font-semibold text-[#d4af37]">{formatPrice(completedOrder.total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#a8a192]">Estimated Delivery:</span>
                    <span className="text-[#FAF7F2]">{completedOrder.estimatedDelivery}</span>
                  </div>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="flex-1 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3.5 px-4 text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg"
                  >
                    Track Order Portfolio
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCheckoutOpen(false);
                      setCompletedOrder(null);
                    }}
                    className="px-5 py-3.5 bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-md text-[#FAF7F2] border border-white/15 text-xs uppercase tracking-widest cursor-pointer transition-all"
                  >
                    Return to Atelier
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
                {/* Left Column */}
                <div className="md:col-span-7 space-y-5">
                  <div className="space-y-3">
                    <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-widest block">
                      1. Delivery Address &amp; Patron Info
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] text-[#a8a192] mb-1 font-light">Full Name</label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#a8a192] mb-1 font-light">Email</label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#a8a192] mb-1 font-light">Telephone</label>
                      <input
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-[#a8a192] mb-1 font-light">Street Address</label>
                      <input
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[11px] text-[#a8a192] mb-1 font-light">City</label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#a8a192] mb-1 font-light">State</label>
                        <input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#a8a192] mb-1 font-light">Country</label>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full bg-white/[0.04] backdrop-blur-md text-[#FAF7F2] p-2.5 border border-white/10 focus:border-[#d4af37] focus:outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping Speed */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-widest block">
                      2. Transit Protocol
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('express')}
                        className={`p-3 border text-left transition-all cursor-pointer backdrop-blur-md ${
                          deliveryMethod === 'express'
                            ? 'bg-white/[0.08] border-[#d4af37] text-[#FAF7F2] shadow-sm'
                            : 'bg-white/[0.03] border-white/10 text-[#a8a192] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="font-semibold text-xs flex justify-between">
                          <span>Express Courier</span>
                          <span className="text-[#d4af37]">{cartSubtotal >= 150 ? 'FREE' : formatPrice(15)}</span>
                        </div>
                        <div className="text-[10px] text-[#a8a192] mt-0.5 font-light">1-2 Business Days</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('same_day')}
                        className={`p-3 border text-left transition-all cursor-pointer backdrop-blur-md ${
                          deliveryMethod === 'same_day'
                            ? 'bg-white/[0.08] border-[#d4af37] text-[#FAF7F2] shadow-sm'
                            : 'bg-white/[0.03] border-white/10 text-[#a8a192] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="font-semibold text-xs flex justify-between">
                          <span>Private Courier VIP</span>
                          <span className="text-[#d4af37]">{formatPrice(50)}</span>
                        </div>
                        <div className="text-[10px] text-[#a8a192] mt-0.5 font-light">Today by 6 PM</div>
                      </button>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <span className="text-[11px] font-semibold text-[#d4af37] uppercase tracking-widest block">
                      3. Settlement Method
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'card', label: 'Credit Card', icon: <CreditCard className="w-4 h-4 text-[#d4af37]" /> },
                        { id: 'transfer', label: 'Wire Transfer', icon: <Building className="w-4 h-4 text-[#d4af37]" /> },
                        { id: 'apple_pay', label: 'Apple Pay', icon: <Smartphone className="w-4 h-4 text-[#d4af37]" /> },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id as any)}
                          className={`p-3 border flex flex-col items-center gap-1.5 transition-all cursor-pointer backdrop-blur-md ${
                            paymentMethod === m.id
                              ? 'bg-white/[0.08] border-[#d4af37] text-[#FAF7F2] shadow-sm'
                              : 'bg-white/[0.03] border-white/10 text-[#a8a192] hover:bg-white/[0.06]'
                          }`}
                        >
                          {m.icon}
                          <span className="text-[10px] uppercase tracking-wider font-semibold">{m.label}</span>
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="bg-white/[0.035] backdrop-blur-md p-3.5 border border-white/10 space-y-2.5 mt-2">
                        <div>
                          <label className="block text-[10px] text-[#a8a192] mb-0.5 font-light">Card Number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full bg-white/[0.04] text-[#FAF7F2] p-2 text-xs border border-white/10 font-mono focus:border-[#d4af37] focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-[#a8a192] mb-0.5 font-light">MM / YY</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-white/[0.04] text-[#FAF7F2] p-2 text-xs border border-white/10 font-mono focus:border-[#d4af37] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#a8a192] mb-0.5 font-light">CVC / CVV</label>
                            <input
                              type="password"
                              value={cardCvc}
                              onChange={(e) => setCardCvc(e.target.value)}
                              className="w-full bg-white/[0.04] text-[#FAF7F2] p-2 text-xs border border-white/10 font-mono focus:border-[#d4af37] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="md:col-span-5 space-y-4">
                  <div className="bg-white/[0.035] backdrop-blur-md p-5 border border-white/10 space-y-4 shadow-sm">
                    <div className="font-headline text-sm text-[#FAF7F2] uppercase tracking-wider border-b border-white/10 pb-2 font-normal">
                      Acquisition Portfolio ({cart.length})
                    </div>

                    <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-2.5 items-center text-xs">
                          <img
                            src={item.product.images[0]}
                            alt=""
                            className="w-10 h-10 object-cover border border-white/10 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-normal text-[#FAF7F2] truncate">{item.product.name}</div>
                            <div className="text-[10px] text-[#a8a192] font-light">
                              {item.quantity} x {formatPrice(item.unitPrice)}
                            </div>
                          </div>
                          <div className="font-mono text-[#d4af37] font-semibold">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-white/10 pt-3 space-y-1.5 text-xs font-mono font-light text-[#a8a192]">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span className="text-[#FAF7F2]">{formatPrice(cartSubtotal)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-[#d4af37]">
                          <span>Privilege Discount:</span>
                          <span>-{formatPrice(discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>Transit Fee:</span>
                        <span className="text-[#FAF7F2]">
                          {shippingFee === 0 ? <strong className="text-[#d4af37]">COMPLIMENTARY</strong> : formatPrice(shippingFee)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Tax (5%):</span>
                        <span className="text-[#FAF7F2]">{formatPrice(tax)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-normal text-[#FAF7F2] border-t border-white/10 pt-3">
                        <span className="font-headline tracking-wider uppercase">Total Amount:</span>
                        <span className="text-[#d4af37] font-semibold text-base">{formatPrice(grandTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3.5 px-4 text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
                      id="place-order-btn"
                    >
                      <span>{isProcessing ? 'Authorizing Protocol...' : `Authorize & Settle (${formatPrice(grandTotal)})`}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center justify-center gap-1.5 text-[10px] text-[#a8a192] pt-1 font-light">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>Atelier Authenticity Guarantee &amp; Discreet Courier</span>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
