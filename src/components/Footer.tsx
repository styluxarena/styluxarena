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
  Instagram,
  Phone,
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
      title: 'Welcome to Enhanced Beauty VIP Club! 💖',
      message: 'You have been enrolled for private sales, new wig drops & 15% off.',
      type: 'success',
    });
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-pink-200 text-slate-600 pt-10 pb-8 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        
        {/* Value Props Ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8 border-b border-pink-100">
          <div className="flex items-start gap-3 p-3 rounded-2xl bg-pink-50/50 border border-pink-100">
            <div className="p-2.5 rounded-xl bg-pink-600 text-white shrink-0 shadow-sm">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">Insured Global Delivery</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Fast, discreet express courier shipping worldwide.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-pink-50/50 border border-pink-100">
            <div className="p-2.5 rounded-xl bg-pink-600 text-white shrink-0 shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">100% Virgin Hair Guaranteed</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Cuticle-aligned single donor hair & invisible HD Swiss lace.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-pink-50/50 border border-pink-100">
            <div className="p-2.5 rounded-xl bg-pink-600 text-white shrink-0 shadow-sm">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">30-Day Guarantee</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Seamless size exchanges on jewelry, wigs, and apparel.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-2xl bg-pink-50/50 border border-pink-100">
            <div className="p-2.5 rounded-xl bg-pink-600 text-white shrink-0 shadow-sm">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-xs">VIP Concierge Support</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                Direct client support with June and master stylists.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex flex-col items-start">
              <div className="flex items-baseline gap-1">
                <span className="font-script text-3xl text-pink-600 leading-none">
                  Enhanced
                </span>
                <span className="font-serif-lux text-sm font-bold tracking-[0.25em] text-slate-900 uppercase">
                  BEAUTY
                </span>
              </div>
              <span className="font-script text-xs text-rose-500 -mt-1 tracking-wider">
                by June
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Premier beauty sanctuary & direct factory boutique for raw human hair HD lace wigs, fine 18k jewelry, French fragrances, tailored silk gowns, and illuminating skincare.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <div className="text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-pink-500" />
                <span>Join the Pink VIP Club (15% OFF)</span>
              </div>
              <form onSubmit={handleSubscribe} className="flex gap-1.5 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="bg-pink-50/60 text-slate-900 text-xs px-3 py-2 rounded-xl border border-pink-200 focus:border-pink-500 focus:outline-none flex-1 placeholder:text-slate-400"
                  required
                />
                <button
                  type="submit"
                  className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-xl font-bold text-xs transition-colors flex items-center gap-1 cursor-pointer shadow-md shadow-pink-500/20"
                >
                  <span>Join</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
              {subscribed && (
                <div className="text-[11px] text-pink-700 flex items-center gap-1 mt-1 font-semibold">
                  <CheckCircle className="w-3 h-3 text-emerald-500" />
                  <span>Subscribed! Check your inbox for your 15% code.</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Menu */}
          <div className="space-y-2.5 text-xs">
            <h5 className="font-bold text-slate-900 uppercase tracking-wider text-xs font-serif-lux">
              Studio & Services
            </h5>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="hover:text-pink-600 transition-colors cursor-pointer text-slate-600 flex items-center gap-1"
                >
                  <Scissors className="w-3 h-3 text-pink-500" />
                  <span>Book Appointment</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsGiftCardsOpen(true)}
                  className="hover:text-pink-600 transition-colors cursor-pointer text-slate-600 flex items-center gap-1"
                >
                  <Gift className="w-3 h-3 text-pink-500" />
                  <span>E-Gift Cards</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsPolicyOpen(true)}
                  className="hover:text-pink-600 transition-colors cursor-pointer text-slate-600"
                >
                  Salon & Wig Policies
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsContactOpen(true)}
                  className="hover:text-pink-600 transition-colors cursor-pointer text-slate-600"
                >
                  Studio Directions & Hours
                </button>
              </li>
            </ul>
          </div>

          {/* Shop Departments */}
          <div className="space-y-2.5 text-xs">
            <h5 className="font-bold text-slate-900 uppercase tracking-wider text-xs font-serif-lux">
              Collections
            </h5>
            <ul className="space-y-2">
              {CATEGORIES_META.slice(1, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      setCategory(cat.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-pink-600 transition-colors cursor-pointer text-slate-600"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-2.5 text-xs">
            <h5 className="font-bold text-slate-900 uppercase tracking-wider text-xs font-serif-lux">
              Help & Care
            </h5>
            <ul className="space-y-2 text-slate-600">
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600">
                  Track Your Package
                </button>
              </li>
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600">
                  Virgin Hair Care Guide
                </button>
              </li>
              <li>
                <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600">
                  Lace Tint & Sizing Chart
                </button>
              </li>
              <li>
                <button onClick={() => setIsContactOpen(true)} className="hover:text-pink-600">
                  VIP Studio Concierge
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} Enhanced Beauty by June. All rights reserved.</span>
            <Heart className="w-3 h-3 text-pink-500 fill-pink-500 ml-1" />
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600 cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600 cursor-pointer">
              Terms of Service
            </button>
            <button onClick={() => setIsPolicyOpen(true)} className="hover:text-pink-600 cursor-pointer">
              Sanitation Standards
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
