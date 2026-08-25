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
      ? cartSubtotal >= 100 ? 0 : 15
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

      // Calculate estimated delivery
      const days = deliveryMethod === 'same_day' ? 1 : deliveryMethod === 'express' ? 2 : 4;
      const deliveryDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      const order = createOrder({
        customerName,
        customerEmail,
        customerPhone,
        shippingAddress: {
          street,
          city,
          state,
          country,
          postalCode,
        },
        deliveryMethod,
        paymentMethod,
        items: orderItems,
        subtotal: cartSubtotal,
        discount: discountAmount,
        shippingFee,
        tax,
        total: grandTotal,
        currency,
        estimatedDelivery: deliveryDate,
      });

      setCompletedOrder(order);
      setIsProcessing(false);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#ec4899', '#10b981', '#3b82f6'],
        });
      } catch {}
    }, 1000);
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  const handleViewOrders = () => {
    handleClose();
    setIsOrdersOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={handleClose}
      id="checkout-modal-overlay"
    >
      <div
        className="relative bg-white border border-slate-200 rounded-lg max-w-3xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto"
        onClick={(e) => e.stopPropagation()}
        id="checkout-modal"
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {completedOrder ? 'Order Confirmed!' : 'Secure Express Checkout'}
              </h2>
              <p className="text-[10px] text-slate-500">
                {completedOrder ? 'Thank you for shopping with Stylux Arena' : 'Encrypted & Insured Logistics'}
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded bg-white hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200"
            id="close-checkout-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Completed Order Receipt View */}
        {completedOrder ? (
          <div className="p-5 sm:p-6 space-y-4 text-center">
            
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-0.5">
              <h3 className="text-xl font-bold text-slate-900">
                Thank you, {completedOrder.customerName}!
              </h3>
              <p className="text-xs text-slate-500">
                Your order is confirmed and is being packaged with care.
              </p>
            </div>

            {/* Order Meta Box */}
            <div className="bg-slate-50 border border-slate-200 rounded p-3.5 sm:p-4 text-left text-xs space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pb-2.5 border-b border-slate-200">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Order #</span>
                  <span className="font-mono font-bold text-indigo-600">{completedOrder.orderNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Tracking Code</span>
                  <span className="font-mono font-bold text-slate-700">{completedOrder.trackingNumber}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Delivery Date</span>
                  <span className="font-bold text-emerald-600">{completedOrder.estimatedDelivery}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Paid</span>
                  <span className="font-bold text-slate-900 text-sm font-mono">{formatPrice(completedOrder.total)}</span>
                </div>
              </div>

              {/* Items in order */}
              <div className="space-y-1.5 pt-0.5">
                <div className="font-bold text-slate-700 text-xs">Ordered Items ({completedOrder.items.length}):</div>
                <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                  {completedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 bg-white p-2 rounded border border-slate-200">
                      <img src={item.image} alt="" className="w-8 h-8 rounded object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-slate-900 text-xs truncate">{item.name}</div>
                        <div className="text-[10px] text-slate-500">
                          Qty: {item.quantity} × {formatPrice(item.unitPrice)}
                        </div>
                      </div>
                      <span className="font-bold text-xs text-indigo-600 font-mono">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="pt-2 border-t border-slate-200 text-slate-500 text-[11px]">
                Shipping to: <strong className="text-slate-800">{completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state}, {completedOrder.shippingAddress.country}</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                onClick={handleViewOrders}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                id="view-orders-after-checkout-btn"
              >
                <Package className="w-3.5 h-3.5" />
                <span>Track in "My Orders"</span>
              </button>
              <button
                onClick={handleClose}
                className="flex-1 bg-white hover:bg-slate-100 text-slate-700 font-semibold py-2.5 px-3 rounded text-xs border border-slate-200 transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>

          </div>
        ) : (
          /* Active Checkout Form */
          <form onSubmit={handlePlaceOrder} className="p-4 sm:p-5 space-y-4 max-h-[80vh] overflow-y-auto">
            
            {/* Step 1: Customer Contact */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">1</span>
                <span>Contact & Delivery Address</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-1">
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">City / Region</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 font-semibold mb-1">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="Nigeria">Nigeria</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Ghana">Ghana</option>
                    <option value="France">France</option>
                    <option value="Germany">Germany</option>
                    <option value="South Africa">South Africa</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Options */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">2</span>
                <span>Delivery Speed</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('standard')}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    deliveryMethod === 'standard'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-bold text-xs text-slate-900">Standard Delivery</div>
                  <div className="text-[10px] text-slate-500">3 - 5 business days</div>
                  <div className="font-bold text-xs text-emerald-600 mt-0.5">FREE</div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('express')}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    deliveryMethod === 'express'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-bold text-xs text-slate-900">Express Priority</div>
                  <div className="text-[10px] text-slate-500">1 - 2 business days</div>
                  <div className="font-bold text-xs text-indigo-600 mt-0.5">
                    {cartSubtotal >= 100 ? 'FREE' : formatPrice(15)}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('same_day')}
                  className={`p-2.5 rounded border text-left transition-colors cursor-pointer ${
                    deliveryMethod === 'same_day'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-bold text-xs text-slate-900">Same-Day White Glove</div>
                  <div className="text-[10px] text-slate-500">Direct courier arrival</div>
                  <div className="font-bold text-xs text-indigo-600 mt-0.5">{formatPrice(25)}</div>
                </button>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                <span className="w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">3</span>
                <span>Payment Method</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2 rounded border flex flex-col items-center gap-1 text-center transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-[11px]">Card / Debit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('transfer')}
                  className={`p-2 rounded border flex flex-col items-center gap-1 text-center transition-colors cursor-pointer ${
                    paymentMethod === 'transfer'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Building className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-[11px]">Bank Transfer</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('apple_pay')}
                  className={`p-2 rounded border flex flex-col items-center gap-1 text-center transition-colors cursor-pointer ${
                    paymentMethod === 'apple_pay'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-[11px]">Instant Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-2 rounded border flex flex-col items-center gap-1 text-center transition-colors cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-[11px]">On Delivery</span>
                </button>
              </div>

              {/* Card form simulator */}
              {paymentMethod === 'card' && (
                <div className="bg-slate-50 p-2.5 rounded border border-slate-200 space-y-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Expiry</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-white text-slate-900 text-xs px-2.5 py-1.5 rounded border border-slate-300 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Final Order Review & Submit */}
            <div className="pt-2 border-t border-slate-200 space-y-2.5">
              <div className="bg-slate-50 p-3 rounded border border-slate-200 space-y-1 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Cart Items ({cart.length})</span>
                  <span className="font-mono font-bold text-slate-800">{formatPrice(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount Promo</span>
                    <span className="font-mono">-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Cost</span>
                  <span className="font-mono">{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span className="font-mono">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-sm text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>Total Payable</span>
                  <span className="text-indigo-600 font-mono text-base">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                id="place-order-submit-btn"
              >
                {isProcessing ? (
                  <span>Processing Secure Order...</span>
                ) : (
                  <>
                    <span>Place Order & Pay {formatPrice(grandTotal)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
