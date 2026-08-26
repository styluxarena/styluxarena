import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Tag,
  Check,
  Copy,
  X,
  Gift,
  ShieldCheck,
  Truck,
  ArrowRight,
  User,
  Scissors,
} from 'lucide-react';

export const WelcomeBanner: React.FC = () => {
  const { user, applyCoupon, appliedCoupon, addToast, setIsAuthOpen, setIsBookingOpen } = useShop();
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    return localStorage.getItem('enhanced_welcome_dismissed') === 'true';
  });
  const [copied, setCopied] = useState(false);

  const welcomeCode = 'WELCOME15';
  const isApplied = appliedCoupon?.code === welcomeCode;

  const handleApplyWelcomeCoupon = () => {
    applyCoupon(welcomeCode);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(welcomeCode);
    setCopied(true);
    addToast({
      title: 'Promo Code Copied!',
      message: `Coupon code ${welcomeCode} copied to your clipboard.`,
      type: 'success',
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('enhanced_welcome_dismissed', 'true');
  };

  const handleReopen = () => {
    setIsDismissed(false);
    localStorage.removeItem('enhanced_welcome_dismissed');
  };

  if (isDismissed) {
    return (
      <div className="bg-pink-50 border-b border-pink-200 py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-pink-600 shrink-0" />
            <span className="truncate">
              {user ? `Welcome back, ${user.name}!` : 'Welcome to Enhanced Beauty by June!'} Use code{' '}
              <strong className="text-pink-600 font-bold tracking-wider">{welcomeCode}</strong> for 15% OFF today.
            </span>
          </div>
          <button
            onClick={handleReopen}
            className="text-[11px] font-semibold text-pink-600 hover:text-pink-700 underline ml-2 shrink-0 cursor-pointer"
          >
            View Welcome Perks
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="welcome-message-banner"
      className="relative bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 border-b border-pink-300 text-white shadow-md overflow-hidden"
    >
      {/* Decorative Shimmers */}
      <div className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-pink-300/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          
          {/* Left Greeting */}
          <div className="flex items-start gap-3 max-w-2xl">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shrink-0 shadow-inner mt-0.5">
              <Gift className="w-5 h-5" />
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-extrabold tracking-widest bg-white/20 text-white px-2 py-0.5 rounded-full">
                  <Sparkles className="w-2.5 h-2.5 text-amber-200" />
                  VIP Welcome Gift
                </span>
                {user && (
                  <span className="text-[11px] text-pink-100 flex items-center gap-1">
                    <User className="w-3 h-3" />
                    Member ID: #{user.id.slice(0, 6)}
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2">
                {user ? (
                  <>Welcome back, <span className="text-amber-200">{user.name}</span>!</>
                ) : (
                  <>Welcome to <span className="font-script text-2xl text-amber-100">Enhanced Beauty</span> by June</>
                )}
              </h2>

              <p className="text-xs text-pink-50 leading-relaxed">
                Discover 100% raw virgin human hair wigs, HD frontal melted lace, French perfumes, and custom studio appointments with <strong>15% OFF</strong> your first order!
              </p>
            </div>
          </div>

          {/* Right Coupon & Action */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full lg:w-auto justify-start lg:justify-end">
            
            {/* Promo Code Box */}
            <div className="flex items-center bg-black/20 backdrop-blur-md border border-white/30 rounded-xl p-1.5 gap-2 shadow-inner">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/20 rounded-lg text-amber-200 font-mono font-bold text-xs tracking-wider">
                <Tag className="w-3.5 h-3.5" />
                <span>{welcomeCode}</span>
              </div>

              <button
                onClick={handleCopyCode}
                className="px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/20 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                title="Copy code"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                onClick={handleApplyWelcomeCoupon}
                disabled={isApplied}
                className={`px-3.5 py-1 text-xs font-extrabold rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow-md ${
                  isApplied
                    ? 'bg-emerald-500 text-white cursor-default'
                    : 'bg-white hover:bg-pink-50 text-pink-700'
                }`}
              >
                {isApplied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>15% Applied</span>
                  </>
                ) : (
                  <>
                    <span>Apply 15% OFF</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

            {/* Book appointment button */}
            <button
              onClick={() => setIsBookingOpen(true)}
              className="text-xs font-bold text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-xl border border-white/40 transition-colors cursor-pointer flex items-center gap-1"
            >
              <Scissors className="w-3 h-3" />
              <span>Book Studio</span>
            </button>

            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/20 transition-colors cursor-pointer ml-auto lg:ml-0"
              aria-label="Dismiss welcome message"
              title="Dismiss welcome message"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
