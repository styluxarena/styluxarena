import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Mail,
  Send,
  CheckCircle,
  Scissors,
  Gift,
  Heart,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCategory, addToast, setIsBookingOpen, setIsGiftCardsOpen, setIsPolicyOpen, setIsContactOpen } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    addToast({
      title: 'Subscribed to VIP Club! 💖',
      message: 'You have been enrolled in exclusive VIP discounts and product drops.',
      type: 'success',
    });
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 border-t-2 border-pink-500 text-slate-400 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Value Props Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-10 border-b border-slate-800">
          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900 border border-pink-500/20 shadow-md">
            <div className="p-2.5 rounded-xl bg-pink-500/15 text-pink-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs tracking-wide uppercase">Free Fast Shipping</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                On all qualifying orders over $30 with real-time tracking.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900 border border-pink-500/20 shadow-md">
            <div className="p-2.5 rounded-xl bg-pink-500/15 text-pink-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs tracking-wide uppercase">100% Raw Virgin Hair</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                Authentic virgin hair, non-tarnish jewelry, and original perfumes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900 border border-pink-500/20 shadow-md">
            <div className="p-2.5 rounded-xl bg-pink-500/15 text-pink-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs tracking-wide uppercase">Easy 30-Day Returns</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                Hassle-free return & exchange policy for your peace of mind.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900 border border-pink-500/20 shadow-md">
            <div className="p-2.5 rounded-xl bg-pink-500/15 text-pink-400 shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs tracking-wide uppercase">24/7 Beauty Advisors</h4>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">
                Live stylists ready to help via chat, call, or email.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#ff1379] via-[#ff4396] to-pink-300 flex items-center justify-center text-white shadow-lg">
                <Sparkles className="w-5 h-5 text-yellow-200 fill-yellow-200" />
              </div>
              <div>
                <span className="font-black text-xl tracking-tight bg-gradient-to-r from-pink-400 via-pink-300 to-rose-200 bg-clip-text text-transparent block uppercase">
                  Stylux Arena
                </span>
                <span className="text-[10px] text-pink-400 font-extrabold uppercase tracking-widest block -mt-0.5">
                  Wigs • Jewelry • Perfume • Salon
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your premier boutique for high-definition lace wigs, 100% human virgin hair, non-tarnish 18K gold jewelry, signature niche perfumes, and expert salon appointment styling.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <div className="text-xs font-bold text-white mb-2 flex items-center gap-1.5 uppercase tracking-wide">
                <Mail className="w-3.5 h-3.5 text-pink-400" />
                <span>Join our VIP Club for 10% OFF</span>
              </div>
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-750 focus:border-pink-500 focus:outline-none flex-1 placeholder:text-slate-500"
                  required
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1 cursor-pointer shadow-md uppercase tracking-wider active:scale-95"
                >
                  <span>Join</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
              {subscribed && (
                <div className="text-[11px] text-pink-400 flex items-center gap-1 mt-2 font-medium">
                  <CheckCircle className="w-3 h-3 text-pink-400" />
                  <span>Subscribed! Check your inbox for coupon code GLOW10.</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Menu */}
          <div className="space-y-3 text-xs">
            <h5 className="font-extrabold text-white uppercase tracking-wider text-xs">
              Services & Booking
            </h5>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="hover:text-pink-400 transition-colors cursor-pointer text-slate-400 flex items-center gap-1.5"
                >
                  <Scissors className="w-3 h-3 text-pink-500" />
                  <span>Book Salon Appointment</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsGiftCardsOpen(true)}
                  className="hover:text-pink-400 transition-colors cursor-pointer text-slate-400 flex items-center gap-1.5"
                >
                  <Gift className="w-3 h-3 text-pink-500" />
                  <span>Gift Cards & Vouchers</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPolicyOpen(true)}
                  className="hover:text-pink-400 transition-colors cursor-pointer text-slate-400"
                >
                  Salon Policies & Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="hover:text-pink-400 transition-colors cursor-pointer text-slate-400"
                >
                  Location & Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Shop Departments */}
          <div className="space-y-3 text-xs">
            <h5 className="font-extrabold text-white uppercase tracking-wider text-xs">
              Shop Categories
            </h5>
            <ul className="space-y-2.5">
              {CATEGORIES_META.slice(1, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      setCategory(cat.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-pink-400 transition-colors cursor-pointer text-slate-400"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-3 text-xs">
            <h5 className="font-extrabold text-white uppercase tracking-wider text-xs">
              Customer Support
            </h5>
            <ul className="space-y-2.5 text-slate-400">
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-400 cursor-pointer">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-400 cursor-pointer">
                  Hair Care & Maintenance Guide
                </button>
              </li>
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-400 cursor-pointer">
                  Wig Sizing & Measurement Chart
                </button>
              </li>
              <li>
                <button onClick={() => setIsContactOpen(true)} className="hover:text-pink-400 cursor-pointer">
                  Contact & Help Desk
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} Stylux Arena Inc. All Rights Reserved.</span>
            <Heart className="w-3 h-3 text-pink-500 fill-pink-500 ml-1" />
          </div>
          <div className="flex items-center gap-5">
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-slate-300 cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-slate-300 cursor-pointer">
              Terms of Service
            </button>
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-slate-300 cursor-pointer">
              Shipping & Returns
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
