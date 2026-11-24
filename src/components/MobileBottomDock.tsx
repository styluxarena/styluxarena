import React from 'react';
import { useShop } from '../context/ShopContext';
import { Scissors, Search, Calendar, Gem, ShoppingBag } from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

export const MobileBottomDock: React.FC = () => {
  const {
    cartCount,
    setIsCartOpen,
    setIsSearchOpen,
    activeSanctuaryTab,
    setActiveSanctuaryTab,
    currentView,
    navigateTo,
    theme,
  } = useShop();

  const isLight = theme === 'light';

  const handleGoSalon = () => {
    setActiveSanctuaryTab('salon');
    navigateTo('home', 'sanctuary-salon');
  };

  const handleGoBoutique = () => {
    setActiveSanctuaryTab('boutique');
    navigateTo('home', 'sanctuary-boutique');
  };

  const whatsappBookingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Stylux Arena! I would like to book a hair session.'
  )}`;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40 pointer-events-auto"
    >
      <div
        className={`liquid-glass rounded-2xl px-2 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] border ${
          isLight ? 'border-black/10' : 'border-white/15'
        }`}
      >
        <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto">
          {/* 1. Hair Styles */}
          <button
            type="button"
            onClick={handleGoSalon}
            className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl px-1 transition-all cursor-pointer ${
              currentView === 'home' && activeSanctuaryTab === 'salon'
                ? 'text-[#d4af37]'
                : isLight
                ? 'text-[#17161a]/70 hover:text-[#17161a]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Scissors className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-semibold tracking-tight">Styles</span>
          </button>

          {/* 2. Find / Search */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl px-1 transition-all cursor-pointer ${
              isLight ? 'text-[#17161a]/70 hover:text-[#17161a]' : 'text-white/70 hover:text-white'
            }`}
          >
            <Search className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-semibold tracking-tight">Find</span>
          </button>

          {/* 3. Center Primary Book Action (WhatsApp) */}
          <a
            href={whatsappBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] flex flex-col items-center justify-center rounded-xl bg-[#d4af37] text-[#121216] px-2 py-1.5 shadow-[0_4px_16px_rgba(212,175,55,0.4)] active:scale-95 transition-transform"
          >
            <Calendar className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider">Book</span>
          </a>

          {/* 4. Boutique Shop */}
          <button
            type="button"
            onClick={handleGoBoutique}
            className={`min-h-[48px] flex flex-col items-center justify-center rounded-xl px-1 transition-all cursor-pointer ${
              currentView === 'home' && activeSanctuaryTab === 'boutique'
                ? 'text-[#d4af37]'
                : isLight
                ? 'text-[#17161a]/70 hover:text-[#17161a]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Gem className="w-4 h-4 mb-0.5" />
            <span className="text-[10px] font-semibold tracking-tight">Shop</span>
          </button>

          {/* 5. Shopping Bag */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className={`relative min-h-[48px] flex flex-col items-center justify-center rounded-xl px-1 transition-all cursor-pointer ${
              isLight ? 'text-[#17161a]/70 hover:text-[#17161a]' : 'text-white/70 hover:text-white'
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 mb-0.5 text-[#d4af37]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 w-4 h-4 rounded-full bg-[#d4af37] text-[#121216] text-[9px] font-bold flex items-center justify-center font-mono">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-semibold tracking-tight">Bag</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
