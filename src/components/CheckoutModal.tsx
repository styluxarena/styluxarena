import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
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

  // Form State
  const [customerName, setCustomerName] = useState(user?.name || 'Jessica Smith');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'jessica.smith@example.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 234-5678');
  const [street, setStreet] = useState('742 Evergreen Terrace');
  const [city, setCity] = useState('Atlanta');
  const [state, setState] = useState('Georgia');
  const [country, setCountry] = useState('United States');
  const [postalCode, setPostalCode] = useState('30301');

  React.useEffect(() => {
    if (user) {
      setCustomerName(user.name);
      setCustomerEmail(user.email);
    }
  }, [user]);

  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'same_day'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'apple_pay' | 'cod'>('card');

  // Card Inputs
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  // Completed Order State
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  // Calculation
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
      ? 25
      : deliveryMethod === 'express'
      ? cartSubtotal >= 30 ? 0 : 5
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
            ? 'Today by 6:00 PM via VIP Courier'
            : deliveryMethod === 'express'
            ? 'Tomorrow, 1-2 Days Express'
            : '3-5 Business Days Express',
      });

      setCompletedOrder(newOrder);
      setIsProcessing(false);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff1379', '#ff4d9d', '#ffb3d9', '#ffd700'],
      });
    }, 900);
  };

  const handleFinish = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
    setIsOrdersOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={() => !completedOrder && setIsCheckoutOpen(false)}
      id="checkout-modal-overlay"
    >
      <div
        className="relative bg-white border border-pink-200 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="checkout-modal"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-pink-50/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white shadow-md">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase">
                {completedOrder ? 'Order Confirmed' : 'Secure Express Checkout'}
              </h2>
              <p className="text-[10px] text-slate-500">
                100% Guaranteed Delivery & 256-Bit SSL Encrypted
              </p>
            </div>
          </div>

          {!completedOrder && (
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-1.5 rounded-xl bg-white hover:bg-pink-100 text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
              id="close-checkout-modal-btn"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#fff8fa]">
          {completedOrder ? (
            /* Order Success View */
            <div className="py-6 text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-full bg-pink-100 border-2 border-pink-300 flex items-center justify-center mx-auto text-pink-600 shadow-xl animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] uppercase font-black text-pink-600 tracking-wider">
                  Payment Authorized ✨
                </span>
                <h3 className="text-2xl font-black text-slate-900 uppercase">Thank You For Your Order!</h3>
                <p className="text-xs text-slate-600">
                  Confirmation receipt has been sent to <strong className="text-slate-900">{completedOrder.shippingAddress.email}</strong>
                </p>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-pink-200 text-left space-y-2 text-xs shadow-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Order Number:</span>
                  <span className="font-extrabold text-pink-600 font-mono">{completedOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tracking Code:</span>
                  <span className="text-slate-800 font-mono font-bold">{completedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Paid:</span>
                  <span className="font-black text-slate-900">{formatPrice(completedOrder.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Estimated Delivery:</span>
                  <span className="text-emerald-700 font-bold">{completedOrder.estimatedDelivery}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleFinish}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3 px-4 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                >
                  Track Order Status
                </button>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setCompletedOrder(null);
                  }}
                  className="px-4 py-3 rounded-2xl bg-white hover:bg-pink-50 text-slate-700 border border-pink-200 text-xs font-bold cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-12 gap-6 text-xs">
              
              {/* Left Column: Details & Address */}
              <div className="md:col-span-7 space-y-4">
                
                {/* Contact Information */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-black text-pink-600 uppercase tracking-wider flex items-center gap-1.5">
                    <span>1. Shipping & Contact Info</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-700 font-bold mb-1">Full Name</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-700 font-bold mb-1">Email</label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-700 font-bold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none font-mono"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-700 font-bold mb-1">Street Address</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-700 font-bold mb-1">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-700 font-bold mb-1">State</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-700 font-bold mb-1">Country</label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-white text-slate-900 rounded-xl px-3 py-2 border border-pink-200 focus:border-pink-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Option */}
                <div className="space-y-2 pt-3 border-t border-pink-100">
                  <div className="text-[11px] font-black text-pink-600 uppercase tracking-wider">
                    2. Shipping Speed
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('express')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'express'
                          ? 'bg-pink-50 border-pink-500 text-slate-900 ring-2 ring-pink-500/20'
                          : 'bg-white border-pink-200 text-slate-600 hover:border-pink-300'
                      }`}
                    >
                      <div className="font-bold text-xs flex justify-between">
                        <span>Express Courier</span>
                        <span className="text-pink-600 font-black">{cartSubtotal >= 30 ? 'FREE' : '$5.00'}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">1-2 Business Days</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('same_day')}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'same_day'
                          ? 'bg-pink-50 border-pink-500 text-slate-900 ring-2 ring-pink-500/20'
                          : 'bg-white border-pink-200 text-slate-600 hover:border-pink-300'
                      }`}
                    >
                      <div className="font-bold text-xs flex justify-between">
                        <span>Same-Day VIP</span>
                        <span className="text-pink-600 font-black">$25.00</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Today by 6 PM</div>
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2 pt-3 border-t border-pink-100">
                  <div className="text-[11px] font-black text-pink-600 uppercase tracking-wider">
                    3. Payment Method
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', label: 'Credit Card', icon: <CreditCard className="w-3.5 h-3.5 text-pink-600" /> },
                      { id: 'transfer', label: 'Bank Transfer', icon: <Building className="w-3.5 h-3.5 text-pink-600" /> },
                      { id: 'apple_pay', label: 'Apple Pay', icon: <Smartphone className="w-3.5 h-3.5 text-pink-600" /> },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-2.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-pink-50 border-pink-500 text-pink-700 ring-2 ring-pink-500/20 font-bold'
                            : 'bg-white border-pink-200 text-slate-600 hover:border-pink-300'
                        }`}
                      >
                        {m.icon}
                        <span className="text-[10px] font-bold">{m.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="bg-white p-3.5 rounded-2xl border border-pink-200 space-y-2.5 mt-2 shadow-xs">
                      <div>
                        <label className="block text-[10px] text-slate-600 font-bold mb-0.5">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-pink-50/40 text-slate-900 rounded-xl px-3 py-2 text-xs border border-pink-200 font-mono focus:border-pink-500 focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-0.5">MM / YY</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-pink-50/40 text-slate-900 rounded-xl px-3 py-2 text-xs border border-pink-200 font-mono focus:border-pink-500 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-0.5">CVC / CVV</label>
                          <input
                            type="password"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full bg-pink-50/40 text-slate-900 rounded-xl px-3 py-2 text-xs border border-pink-200 font-mono focus:border-pink-500 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Order Summary */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-white p-4.5 rounded-2xl border border-pink-200 space-y-3.5 shadow-sm">
                  <div className="font-extrabold text-xs text-slate-900 uppercase tracking-wider border-b border-pink-100 pb-2">
                    Order Items ({cart.length})
                  </div>

                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-2.5 items-center text-xs">
                        <img
                          src={item.product.images[0]}
                          alt=""
                          className="w-10 h-10 rounded-xl object-cover border border-pink-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 truncate">{item.product.name}</div>
                          <div className="text-[10px] text-slate-500 font-medium">
                            {item.quantity} x {formatPrice(item.unitPrice)}
                          </div>
                        </div>
                        <div className="font-black text-pink-600 font-mono">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-pink-100 pt-3 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal:</span>
                      <span className="text-slate-900 font-bold">{formatPrice(cartSubtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 font-bold">
                        <span>Discount:</span>
                        <span>-{formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600">
                      <span>Shipping:</span>
                      <span className="text-slate-900 font-bold">
                        {shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Estimated Tax:</span>
                      <span className="text-slate-900">{formatPrice(tax)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-black text-slate-900 border-t border-pink-100 pt-2.5">
                      <span>Total Amount:</span>
                      <span className="text-pink-600 text-base">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 active:scale-98 transition-all cursor-pointer"
                    id="place-order-btn"
                  >
                    <span>{isProcessing ? 'Processing Payment...' : `Pay & Complete Order (${formatPrice(grandTotal)})`}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 pt-1 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-pink-600" />
                    <span>30-Day Money-Back Guarantee & Free Returns</span>
                  </div>

                </div>
              </div>

            </form>
          )}
        </div>
      </div>
    </div>
  );
};
