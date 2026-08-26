import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import confetti from 'canvas-confetti';
import {
  X,
  CreditCard,
  Building,
  Smartphone,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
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
    appliedCoupon,
    currency,
    createOrder,
    setIsOrdersOpen,
    user,
  } = useShop();

  // Form State
  const [customerName, setCustomerName] = useState(user?.name || 'Taiwo Anike');
  const [customerEmail, setCustomerEmail] = useState(user?.email || 'taiwoanike13@gmail.com');
  const [customerPhone, setCustomerPhone] = useState('+234 803 123 4567');
  const [street, setStreet] = useState('14 Admiralty Way, Lekki Phase 1');
  const [city, setCity] = useState('Lagos');
  const [state, setState] = useState('Lagos State');
  const [country, setCountry] = useState('Nigeria');
  const [postalCode, setPostalCode] = useState('105102');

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
            ? 'Today by 8:00 PM'
            : deliveryMethod === 'express'
            ? 'Tomorrow, 1-2 Days'
            : '3-5 Business Days',
      });

      setCompletedOrder(newOrder);
      setIsProcessing(false);

      // Trigger Celebration Confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#d97706', '#fbbf24', '#ffffff'],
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
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => !completedOrder && setIsCheckoutOpen(false)}
      id="checkout-modal-overlay"
    >
      <div
        className="relative bg-slate-900 border border-slate-800 rounded-lg max-w-3xl w-full overflow-hidden shadow-2xl text-slate-100 my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        id="checkout-modal"
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                {completedOrder ? 'Order Confirmed' : 'Secure Express Checkout'}
              </h2>
              <p className="text-[10px] text-slate-400">
                Direct warehouse fulfillment • 256-bit encrypted
              </p>
            </div>
          </div>

          {!completedOrder && (
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-700"
              id="close-checkout-modal-btn"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {completedOrder ? (
            /* Order Success View */
            <div className="py-6 text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-amber-400 tracking-widest">
                  Payment Successful
                </span>
                <h3 className="text-xl font-black text-white">Thank You for Your Order!</h3>
                <p className="text-xs text-slate-300">
                  Confirmation sent to <strong className="text-white">{completedOrder.shippingAddress.email}</strong>
                </p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded border border-slate-800 text-left space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Order Number:</span>
                  <span className="font-bold text-amber-400">{completedOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tracking Code:</span>
                  <span className="text-slate-200">{completedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Charged:</span>
                  <span className="font-bold text-white text-sm">{formatPrice(completedOrder.total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Arrival:</span>
                  <span className="text-emerald-400 font-bold">{completedOrder.estimatedDelivery}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleFinish}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-all shadow-md cursor-pointer"
                >
                  Track Live Shipment
                </button>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setCompletedOrder(null);
                  }}
                  className="px-4 py-2.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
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
                <div className="space-y-2">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span>1. Customer & Shipping Destination</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-300 font-medium mb-1">Full Name</label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 font-medium mb-1">Email</label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 font-medium mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-300 font-medium mb-1">Street Address</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] text-slate-300 font-medium mb-1">City</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 font-medium mb-1">State / Province</label>
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-slate-300 font-medium mb-1">Country</label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 rounded px-2.5 py-1.5 border border-slate-700 focus:border-amber-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Option */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                    2. Speed of Delivery
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('express')}
                      className={`p-2.5 rounded border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'express'
                          ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold text-xs flex justify-between">
                        <span>Express Air Cargo</span>
                        <span className="font-mono text-amber-400">{cartSubtotal >= 30 ? 'FREE' : '$5.00'}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">1-2 Business Days</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('same_day')}
                      className={`p-2.5 rounded border text-left transition-all cursor-pointer ${
                        deliveryMethod === 'same_day'
                          ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold text-xs flex justify-between">
                        <span>VIP Same-Day Courier</span>
                        <span className="font-mono text-amber-400">$25.00</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Today by 8 PM</div>
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                    3. Payment Method
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'card', label: 'Credit Card', icon: <CreditCard className="w-3.5 h-3.5 text-amber-400" /> },
                      { id: 'transfer', label: 'Bank / Wire', icon: <Building className="w-3.5 h-3.5 text-amber-400" /> },
                      { id: 'apple_pay', label: 'Apple Pay', icon: <Smartphone className="w-3.5 h-3.5 text-amber-400" /> },
                    ].map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-2 rounded border flex flex-col items-center gap-1 transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {m.icon}
                        <span className="text-[10px] font-semibold">{m.label}</span>
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 space-y-2 mt-2">
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-0.5">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-slate-900 text-slate-100 rounded px-2 py-1 text-xs border border-slate-700 font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-400 mb-0.5">MM/YY</label>
                          <input
                            type="text"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-slate-900 text-slate-100 rounded px-2 py-1 text-xs border border-slate-700 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 mb-0.5">CVC / CVV</label>
                          <input
                            type="password"
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full bg-slate-900 text-slate-100 rounded px-2 py-1 text-xs border border-slate-700 font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Order Summary */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-slate-950 p-3.5 rounded border border-slate-800 space-y-3">
                  <div className="font-bold text-xs text-white uppercase tracking-wider border-b border-slate-800 pb-2">
                    Order Items ({cart.length})
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-2 items-center text-xs">
                        <img
                          src={item.product.images[0]}
                          alt=""
                          className="w-9 h-9 rounded object-cover border border-slate-800 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-slate-200 truncate">{item.product.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            {item.quantity} x {formatPrice(item.unitPrice)}
                          </div>
                        </div>
                        <div className="font-mono font-bold text-slate-200">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-slate-800 pt-2 space-y-1 text-xs font-mono">
                    <div className="flex justify-between text-slate-400">
                      <span>Subtotal:</span>
                      <span className="text-slate-200">{formatPrice(cartSubtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-amber-400 font-bold">
                        <span>Discount:</span>
                        <span>-{formatPrice(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-400">
                      <span>Shipping:</span>
                      <span className="text-slate-200">
                        {shippingFee === 0 ? <strong className="text-emerald-400">FREE</strong> : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Tax / Duties:</span>
                      <span className="text-slate-200">{formatPrice(tax)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white border-t border-slate-800 pt-2">
                      <span>Total:</span>
                      <span className="text-amber-400 text-base">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded text-xs flex items-center justify-center gap-2 shadow-md shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
                    id="place-order-btn"
                  >
                    <span>{isProcessing ? 'Authorizing Payment...' : `Authorize & Pay ${formatPrice(grandTotal)}`}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    <span>Guaranteed Safe & Insured Delivery</span>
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
