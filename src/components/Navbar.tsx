import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  X,
  LogOut,
  SlidersHorizontal,
  Package,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Sun,
  Moon,
  Laptop,
  Calendar,
} from 'lucide-react';
import {
  drawerVariants,
  backdropVariants,
  buttonTapPreset,
} from '../utils/motion';

const WHATSAPP_NUMBER = '2347030343722';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    setIsSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsOrdersOpen,
    isDashboardOpen,
    setIsDashboardOpen,
    user,
    isAdmin,
    activateAdminBypass,
    addToast,
    setIsAuthOpen,
    logout,
    currentView,
    navigateTo,
    activeSanctuaryTab,
    setActiveSanctuaryTab,
    theme,
    toggleTheme,
    setTheme,
    hasManualThemeOverride,
    resetToSystemTheme,
  } = useShop();

  const [isUtilityDrawerOpen, setIsUtilityDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [isMobileScrollHidden, setIsMobileScrollHidden] = useState(false);
  const { scrollY } = useScroll();

  // 5-second hold on logo → navigate to admin (bypass auth)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAdminHold = () => {
    setHoldProgress(0);
    holdIntervalRef.current = setInterval(() => {
      setHoldProgress(p => Math.min(p + 2, 100));
    }, 100);
    holdTimerRef.current = setTimeout(() => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
      setHoldProgress(0);
      activateAdminBypass();
      addToast({
        title: 'Admin Access Granted 👑',
        message: 'Direct administrator bypass active. Welcome to Stylux Admin Studio.',
        type: 'success',
      });
    }, 5000);
  };

  const cancelAdminHold = () => {
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    setHoldProgress(0);
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 28);

    if (latest > 80 && latest > prev + 4) {
      setIsMobileScrollHidden(true);
    } else if (latest < prev - 4 || latest <= 80) {
      setIsMobileScrollHidden(false);
    }

    const heroEl = document.getElementById('hero');
    if (heroEl) {
      const rect = heroEl.getBoundingClientRect();
      setIsPastHero(rect.bottom <= 92);
    } else {
      setIsPastHero(latest > 540);
    }
  });

  useEffect(() => {
    setIsPastHero(false);
    setIsMobileScrollHidden(false);
  }, [currentView]);

  // Close utility drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsUtilityDrawerOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (view: 'home' | 'portfolio', sectionId?: string) => {
    setIsUtilityDrawerOpen(false);
    navigateTo(view, sectionId);
  };

  const navLinks = [
    {
      label: 'Hair Styles',
      action: () => {
        setActiveSanctuaryTab('salon');
        handleNavClick('home', 'sanctuary-salon');
      },
      isActive: currentView === 'home' && isPastHero && activeSanctuaryTab === 'salon',
    },
    {
      label: 'Boutique',
      action: () => {
        setActiveSanctuaryTab('boutique');
        handleNavClick('home', 'sanctuary-boutique');
      },
      isActive: currentView === 'home' && activeSanctuaryTab === 'boutique',
    },
    {
      label: 'About',
      action: () => handleNavClick('portfolio'),
      isActive: currentView === 'portfolio',
    },
  ];

  const isOverBrightHero = currentView === 'home' && !isPastHero;
  const hiddenOnMobile = isMobile && isMobileScrollHidden && !isUtilityDrawerOpen;
  const shouldShowHeader = (currentView !== 'home' || isScrolled) && !hiddenOnMobile;
  const showStickyBookCta = isPastHero || currentView === 'portfolio';
  // Keep nav links crisp dark ink over the bright hero on both modes; once scrolled past hero, follow active theme
  const useDarkHeaderInk = isOverBrightHero || theme === 'light';

  return (
    <header
      aria-hidden={!shouldShowHeader}
      className={`sticky top-0 z-50 w-full px-3 sm:px-6 lg:px-10 pt-3 pb-1 pointer-events-none transition-[opacity,transform,visibility] duration-300 ease-out ${
        shouldShowHeader ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
      }`}
    >
      {/* Floating Andicloud-Inspired See-Through Liquid Glass Pill Header */}
      <div
        className={`${
          shouldShowHeader ? 'pointer-events-auto' : 'pointer-events-none'
        } max-w-[1440px] mx-auto rounded-full liquid-glass-header ${
          isOverBrightHero ? 'liquid-glass-header-bright' : ''
        } transition-all duration-300 px-4 sm:px-6 flex items-center justify-between gap-4 ${
          isScrolled ? 'h-14 shadow-[0_8px_24px_rgba(0,0,0,0.16)]' : 'h-16 shadow-[0_4px_16px_rgba(0,0,0,0.1)]'
        }`}
      >
        {/* Left: Official STYLUX ARENA Monogram Logo + Wordmark */}
        <motion.button
          type="button"
          {...buttonTapPreset}
          onClick={() => handleNavClick('home')}
          onMouseDown={startAdminHold}
          onMouseUp={cancelAdminHold}
          onMouseLeave={cancelAdminHold}
          onTouchStart={startAdminHold}
          onTouchEnd={cancelAdminHold}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 text-left cursor-pointer group whitespace-nowrap relative select-none"
        >
          {/* Hold progress ring */}
          {holdProgress > 0 && (
            <svg className="absolute -inset-1 w-11 h-11 -rotate-90 pointer-events-none" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="20" fill="none" stroke="#d4af37" strokeWidth="2" strokeOpacity="0.25" />
              <circle
                cx="22" cy="22" r="20" fill="none" stroke="#d4af37" strokeWidth="2"
                strokeDasharray={`${2 * Math.PI * 20}`}
                strokeDashoffset={`${2 * Math.PI * 20 * (1 - holdProgress / 100)}`}
                className="transition-all duration-100"
              />
            </svg>
          )}
          <div
            className={`w-9 h-9 rounded-full border flex items-center justify-center p-1.5 group-hover:border-[#d4af37]/70 transition-colors ${
              useDarkHeaderInk
                ? 'bg-[#121216]/[0.04] border-[#d4af37]/45'
                : 'bg-white/[0.06] border-[#d4af37]/30'
            }`}
          >
            <img
              src="/stylux-logo.png"
              alt="Stylux Arena Monogram"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-headline text-sm sm:text-base tracking-[0.16em] uppercase font-extrabold transition-colors ${
                useDarkHeaderInk
                  ? 'text-[#b58712] group-hover:text-[#946e0b]'
                  : 'text-[#d4af37] group-hover:text-[#e5c158]'
              }`}
            >
              STYLUX
            </span>
            <span
              className={`font-body text-[9px] tracking-[0.34em] uppercase font-semibold mt-0.5 ${
                useDarkHeaderInk ? 'text-[#b58712]' : 'text-[#d4af37]'
              }`}
            >
              ARENA
            </span>
          </div>
        </motion.button>

        {/* Center: Salon-First Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[12px] tracking-[0.12em] uppercase font-body whitespace-nowrap">
          {navLinks.map((link) => (
            <motion.button
              key={link.label}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={link.action}
              data-active={link.isActive ? 'true' : 'false'}
              className={`relative py-1.5 transition-colors cursor-pointer group whitespace-nowrap ${
                useDarkHeaderInk
                  ? link.isActive
                    ? 'text-[#0f0e11] font-bold'
                    : 'text-[#2a2824]/80 hover:text-[#000000] font-semibold'
                  : link.isActive
                  ? 'text-white font-bold'
                  : 'text-white/80 hover:text-white font-medium'
              }`}
            >
              <span>{link.label}</span>
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-[#d4af37] transition-transform duration-300 origin-left ease-out ${
                  link.isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </motion.button>
          ))}
        </nav>

        {/* Right: Search, Theme, Desktop Account/Wishlist, Bag, Mobile Menu & Scroll-Aware Book CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Search Icon Pill */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsSearchOpen(true)}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#17161a] hover:border-[#997b25]'
                : 'border-white/20 bg-white/[0.06] text-white hover:text-[#d4af37] hover:bg-white/10'
            }`}
            aria-label="Search salon services & boutique"
            title="Search"
          >
            <Search className="w-[18px] h-[18px] stroke-[2.4]" />
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            type="button"
            id="theme-toggle-btn"
            whileTap={{ scale: 0.92 }}
            onClick={toggleTheme}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#997B25] hover:bg-black/[0.09]'
                : 'border-white/20 bg-white/[0.06] text-[#d4af37] hover:bg-white/10'
            }`}
            aria-label={`Switch theme, currently in ${theme} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px] stroke-[2.4]" />
            ) : (
              <Moon className="w-[18px] h-[18px] stroke-[2.4]" />
            )}
          </motion.button>

          {/* Desktop-Only Wishlist Icon */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsWishlistOpen(true)}
            className={`hidden lg:grid relative h-9 w-9 place-items-center rounded-full border transition-colors cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#17161a] hover:border-[#997b25]'
                : 'border-white/20 bg-white/[0.06] text-white hover:text-[#d4af37] hover:bg-white/10'
            }`}
            aria-label="Wishlist"
            title="Saved Items"
          >
            <Heart className="w-[18px] h-[18px] stroke-[2.4]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#d4af37]" />
            )}
          </motion.button>

          {/* Desktop-Only Account Icon -> Navigate directly to Dashboard */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => navigateTo('admin')}
            className={`hidden lg:grid h-9 w-9 place-items-center rounded-full border transition-colors cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#17161a] hover:border-[#997b25]'
                : 'border-white/20 bg-white/[0.06] text-white hover:text-[#d4af37] hover:bg-white/10'
            }`}
            aria-label={user ? (isAdmin ? 'Admin & Member Dashboard' : 'My Dashboard & Orders') : 'Sign In'}
            title={user ? (isAdmin ? `${user.name} (Admin Dashboard)` : `${user.name} (Dashboard)`) : 'Account & Dashboard'}
          >
            {isAdmin ? (
              <ShieldCheck className="w-[18px] h-[18px] stroke-[2.4] text-[#d4af37]" />
            ) : (
              <User className="w-[18px] h-[18px] stroke-[2.4]" />
            )}
          </motion.button>

          {/* Shopping Bag Pill */}
          <motion.button
            type="button"
            id="cart-icon-btn"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCartOpen(true)}
            className={`relative h-9 px-3 flex items-center gap-1.5 rounded-full border transition-all cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#17161a] hover:border-[#997b25]'
                : 'border-white/20 bg-white/[0.06] text-white hover:border-[#d4af37]/50 hover:bg-white/10'
            }`}
            title="Shopping Bag"
            aria-label="Shopping Bag"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[2.4] text-[#d4af37]" />
            <span className="hidden md:inline text-[11px] font-bold uppercase tracking-wider">Bag</span>
            {cartCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#d4af37] text-[#121216] text-[10px] font-extrabold flex items-center justify-center font-mono">
                {cartCount}
              </span>
            )}
          </motion.button>

          {/* Mobile-Only Menu Drawer Trigger */}
          <motion.button
            type="button"
            id="utility-drawer-trigger"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsUtilityDrawerOpen(true)}
            className={`lg:hidden h-9 px-3 flex items-center gap-1.5 rounded-full border transition-all cursor-pointer ${
              useDarkHeaderInk
                ? 'border-black/15 bg-black/[0.05] text-[#17161a] hover:border-[#997b25]'
                : 'border-white/20 bg-white/[0.06] text-white hover:bg-white/10'
            }`}
            aria-label="Open Mobile Menu"
          >
            <SlidersHorizontal className="w-[17px] h-[17px] stroke-[2.4] text-[#d4af37]" />
            <span className="hidden sm:inline text-[11px] font-bold uppercase tracking-wider">Menu</span>
          </motion.button>

          {/* Scroll-Aware Primary Header CTA: Book via WhatsApp (only visible past Hero) */}
          <AnimatePresence>
            {showStickyBookCta && (
              <motion.a
                initial={{ opacity: 0, scale: 0.9, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 10 }}
                transition={{ duration: 0.25 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Stylux Arena! I’d like to book a hair styling session.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] text-[11px] font-bold uppercase tracking-wider shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all hover:scale-[1.02] active:scale-95"
              >
                <Calendar className="w-4 h-4 stroke-[2.4]" />
                <span>Book Session</span>
              </motion.a>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Consolidated Utilities Slide-Out Drawer (Portaled to document.body) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isUtilityDrawerOpen && (
              <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
                {/* Backdrop Blur Overlay */}
                <motion.div
                  variants={backdropVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={() => setIsUtilityDrawerOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm"
                  aria-hidden="true"
                />

                {/* Slide-out Drawer Panel with Liquid Neomorphic Glass */}
                <motion.div
                  variants={drawerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={`relative w-full max-w-sm sm:max-w-md ${
                    theme === 'light'
                      ? 'bg-white/95 border-l border-black/10 text-[#0f0e11] shadow-2xl'
                      : 'liquid-glass-panel border-l border-white/15 text-[#FAF7F2]'
                  } h-full flex flex-col justify-between z-10 overflow-y-auto`}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Consolidated Utility Menu"
                >
                  {/* Drawer Header */}
                  <div>
                    <div
                      className={`p-6 border-b flex items-center justify-between ${
                        theme === 'light'
                          ? 'border-black/10 bg-black/[0.02]'
                          : 'border-white/10 bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-white/[0.06] border border-[#d4af37]/30 flex items-center justify-center p-1.5">
                          <img src="/stylux-logo.png" alt="Stylux Arena" className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <h2
                            className={`font-headline text-sm tracking-[0.16em] uppercase font-bold ${
                              theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'
                            }`}
                          >
                            STYLUX ARENA
                          </h2>
                          <p
                            className={`text-[10px] uppercase tracking-wider font-medium ${
                              theme === 'light' ? 'text-[#696355]' : 'text-[#8a8474]'
                            }`}
                          >
                            Where Style Converges
                          </p>
                        </div>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => setIsUtilityDrawerOpen(false)}
                        className={`w-8 h-8 rounded-full liquid-glass-control flex items-center justify-center cursor-pointer ${
                          theme === 'light'
                            ? 'text-[#1a191d] hover:text-[#000000]'
                            : 'text-[#8a8474] hover:text-[#FAF7F2]'
                        }`}
                        aria-label="Close menu"
                      >
                        <X className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Drawer Body Items */}
                    <div className="p-6 space-y-6">
                      {/* 1. Quick Search Trigger */}
                      <div className="space-y-2">
                        <label className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                          Search
                        </label>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setIsUtilityDrawerOpen(false);
                            setIsSearchOpen(true);
                          }}
                          className="w-full flex items-center justify-between p-3.5 liquid-glass-control rounded-xl text-left transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <Search className="w-4 h-4 text-[#d4af37] group-hover:scale-105 transition-transform" />
                            <span className="text-xs text-[#a8a192] group-hover:text-[#FAF7F2] transition-colors font-light">
                              Search jewelry, clothes, wigs...
                            </span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[#8a8474] group-hover:text-[#d4af37] group-hover:translate-x-0.5 transition-all" />
                        </motion.button>
                      </div>

                      {/* 2. Mobile Primary Navigation */}
                      <div className="lg:hidden space-y-2 pt-2 border-t border-white/5">
                        <label className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                          Atelier Navigation
                        </label>
                        <div className="flex flex-col space-y-1">
                          {navLinks.map((link) => (
                            <motion.button
                              key={link.label}
                              type="button"
                              whileTap={{ scale: 0.98 }}
                              onClick={link.action}
                              className="flex items-center justify-between py-2.5 px-3 text-xs uppercase tracking-wider text-[#FAF7F2] hover:text-[#d4af37] hover:bg-white/[0.04] rounded-lg transition-colors text-left cursor-pointer border-b border-white/5 last:border-b-0"
                            >
                              <span>{link.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 text-[#8a8474]" />
                            </motion.button>
                          ))}
                        </div>
                      </div>

                      {/* 3. Account Section */}
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <label className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                          Account
                        </label>

                        {user ? (
                          <div className="p-4 liquid-glass-panel rounded-xl space-y-3">
                            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                              <div className="w-9 h-9 rounded-lg liquid-glass-control flex items-center justify-center text-[#d4af37]">
                                <User className="w-4 h-4" />
                              </div>
                              <div className="overflow-hidden">
                                <p className="text-xs font-semibold text-[#FAF7F2] truncate">{user.name}</p>
                                <p className="text-[11px] text-[#8a8474] font-light truncate">{user.email}</p>
                              </div>
                            </div>

                            <div className="flex flex-col space-y-2">
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setIsUtilityDrawerOpen(false);
                                  navigateTo('admin');
                                }}
                                className="w-full flex items-center justify-between py-2 px-3 text-xs uppercase tracking-wider text-[#FAF7F2] hover:text-[#d4af37] hover:bg-white/[0.04] rounded-lg transition-colors cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  {isAdmin ? (
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                                  ) : (
                                    <User className="w-3.5 h-3.5 text-[#d4af37]" />
                                  )}
                                  {isAdmin ? 'Admin & Member Dashboard' : 'My Dashboard'}
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#8a8474]" />
                              </motion.button>

                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setIsUtilityDrawerOpen(false);
                                  setIsOrdersOpen(true);
                                }}
                                className="w-full flex items-center justify-between py-2 px-3 text-xs uppercase tracking-wider text-[#FAF7F2] hover:text-[#d4af37] hover:bg-white/[0.04] rounded-lg transition-colors cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <Package className="w-3.5 h-3.5 text-[#d4af37]" />
                                  My Orders
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#8a8474]" />
                              </motion.button>

                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                  setIsUtilityDrawerOpen(false);
                                  logout();
                                }}
                                className="w-full flex items-center gap-2 py-2 px-3 text-xs uppercase tracking-wider text-rose-400 hover:text-rose-300 hover:bg-white/[0.04] rounded-lg transition-colors cursor-pointer"
                              >
                                <LogOut className="w-3.5 h-3.5" />
                                <span>Sign Out</span>
                              </motion.button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 liquid-glass-panel rounded-xl space-y-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg liquid-glass-control flex items-center justify-center text-[#8a8474]">
                                <User className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-[#FAF7F2]">Guest User</p>
                                <p className="text-[11px] text-[#8a8474] font-light">Sign in to view orders and save items</p>
                              </div>
                            </div>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => {
                                setIsUtilityDrawerOpen(false);
                                setIsAuthOpen(true);
                              }}
                              className="w-full py-2.5 px-4 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer text-center rounded-lg shadow-sm"
                            >
                              Sign In / Register
                            </motion.button>
                          </div>
                        )}
                      </div>

                      {/* 4. Wishlist Section */}
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <label className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                          Saved Items
                        </label>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setIsUtilityDrawerOpen(false);
                            setIsWishlistOpen(true);
                          }}
                          className="w-full flex items-center justify-between p-3.5 liquid-glass-control rounded-xl text-left transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <Heart className="w-4 h-4 text-[#d4af37] group-hover:scale-105 transition-transform" />
                            <div>
                              <p className="text-xs font-medium text-[#FAF7F2]">Wishlist</p>
                              <p className="text-[10px] text-[#8a8474] font-light">
                                {wishlist.length} {wishlist.length === 1 ? 'item saved' : 'items saved'}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-full font-mono text-[#d4af37]">
                            View ({wishlist.length})
                          </span>
                        </motion.button>
                      </div>

                      {/* 5. Appearance / Theme Section */}
                      <div className="space-y-2 pt-2 border-t border-white/5">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                            Appearance
                          </label>
                          <span className="text-[10px] text-[#8a8474]">
                            {hasManualThemeOverride ? 'Custom' : 'System match'}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setTheme('dark')}
                            className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                              theme === 'dark' && hasManualThemeOverride
                                ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#FAF7F2]'
                                : 'liquid-glass-control text-[#d0c5af] hover:text-[#FAF7F2]'
                            }`}
                          >
                            <Moon className="w-4 h-4 mb-1 text-[#d4af37]" />
                            <span className="text-[11px] font-medium">Dark</span>
                          </motion.button>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setTheme('light')}
                            className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                              theme === 'light' && hasManualThemeOverride
                                ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#FAF7F2]'
                                : 'liquid-glass-control text-[#d0c5af] hover:text-[#FAF7F2]'
                            }`}
                          >
                            <Sun className="w-4 h-4 mb-1 text-[#d4af37]" />
                            <span className="text-[11px] font-medium">Light</span>
                          </motion.button>

                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={resetToSystemTheme}
                            className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                              !hasManualThemeOverride
                                ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#FAF7F2]'
                                : 'liquid-glass-control text-[#d0c5af] hover:text-[#FAF7F2]'
                            }`}
                          >
                            <Laptop className="w-4 h-4 mb-1 text-[#d4af37]" />
                            <span className="text-[11px] font-medium">Auto</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Drawer Footer Notice */}
                  <div className="p-6 border-t border-white/10 bg-white/[0.015] flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#d4af37] shrink-0" />
                    <div className="text-[11px] text-[#8a8474] font-light leading-relaxed">
                      Insured domestic shipping and 30-day return policy.
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
};
