import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Tag,
  Check,
  Copy,
  X,
  ArrowRight,
  User,
  Scissors,
} from 'lucide-react';

export const WelcomeBanner: React.FC = () => {
  const { user, applyCoupon, appliedCoupon, addToast, setIsBookingOpen } = useShop();
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    return localStorage.getItem('stylux_arena_welcome_dismissed') === 'true';
  });
  const [copied, setCopied] = useState(false);

  const welcomeCode = 'GLOW10';
  const isApplied = appliedCoupon?.code === welcomeCode;

  const handleApplyWelcomeCoupon = () => {
    applyCoupon(welcomeCode);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(welcomeCode);
    setCopied(true);
    addToast({
      title: 'Coupon Copied! 💖',
      message: `Discount code ${welcomeCode} copied to your clipboard.`,
      type: 'success',
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('stylux_arena_welcome_dismissed', 'true');
  };

  const handleReopen = () => {
    setIsDismissed(false);
    localStorage.removeItem('stylux_arena_welcome_dismissed');
  };

  if (isDismissed) {
    return (
      <div className="bg-pink-100 border-b border-pink-200 py-1.5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-pink-900 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-pink-600 shrink-0" />
            <span className="truncate">
              {user ? `Welcome back, ${user.name}!` : 'Welcome to Stylux Arena!'} Enjoy 10% OFF with code{' '}
              <strong className="text-pink-700 font-bold">{welcomeCode}</strong>.
            </span>
          </div>
          <button
            onClick={handleReopen}
            className="text-[11px] font-bold text-pink-600 hover:text-pink-700 underline ml-2 shrink-0 cursor-pointer"
          >
            Show Special Promo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="welcome-message-banner"
      className="relative bg-gradient-to-r from-pink-50 via-pink-100/80 to-pink-50 border-b border-pink-200 text-slate-900 shadow-sm overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          
          {/* Left Greeting */}
          <div className="flex items-center gap-3 max-w-2xl">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ff1379] to-[#ff4d9d] flex items-center justify-center text-white shrink-0 shadow-md">
              <Sparkles className="w-5 h-5 text-yellow-200 fill-yellow-200" />
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-wider bg-pink-200/80 text-pink-700 px-2 py-0.5 rounded-full border border-pink-300">
                  <Sparkles className="w-2.5 h-2.5" />
                  VIP Welcome Perk
                </span>
                {user && (
                  <span className="text-[11px] text-pink-800 font-semibold flex items-center gap-1">
                    <User className="w-3 h-3 text-pink-600" />
                    Customer #{user.id.slice(0, 6)}
                  </span>
                )}
              </div>

              <h2 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                {user ? (
                  <>Welcome back, <span className="text-pink-600 font-extrabold">{user.name}</span>! ✨</>
                ) : (
                  <>Welcome to <span className="text-pink-600 font-black">Stylux Arena</span>! 💖</>
                )}
                <span className="hidden sm:inline font-normal text-slate-600">
                  Get 10% OFF all raw virgin hair wigs, jewelry & fragrances.
                </span>
              </h2>
            </div>
          </div>

          {/* Right Coupon & Action */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full lg:w-auto justify-start lg:justify-end">
            
            {/* Promo Code Box */}
            <div className="flex items-center bg-white border border-pink-200 rounded-xl p-1 gap-1.5 shadow-sm">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-pink-50 text-pink-700 font-mono font-black text-xs rounded-lg border border-pink-200">
                <Tag className="w-3.5 h-3.5 text-pink-600" />
                <span>{welcomeCode}</span>
              </div>

              <button
                onClick={handleCopyCode}
                className="px-2 py-1 text-xs font-bold text-slate-600 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                title="Copy code"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              <button
                onClick={handleApplyWelcomeCoupon}
                disabled={isApplied}
                className={`px-3 py-1 text-xs font-black rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow-sm uppercase tracking-wider ${
                  isApplied
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default'
                    : 'bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white'
                }`}
              >
                {isApplied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Applied</span>
                  </>
                ) : (
                  <>
                    <span>Apply 10% OFF</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

            {/* Book appointment button */}
            <button
              onClick={() => setIsBookingOpen(true)}
              className="text-xs font-bold text-pink-700 bg-pink-100 hover:bg-pink-200 px-3 py-1.5 rounded-xl border border-pink-300 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Scissors className="w-3 h-3 text-pink-600" />
              <span>Book Salon</span>
            </button>

            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="text-slate-400 hover:text-pink-600 p-1.5 rounded-lg hover:bg-pink-100 transition-colors cursor-pointer ml-auto lg:ml-0"
              aria-label="Dismiss banner"
              title="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
