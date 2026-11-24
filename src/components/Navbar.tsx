import React, { useState, useEffect } from 'react';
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
} from 'lucide-react';
import {
  drawerVariants,
  backdropVariants,
  buttonTapPreset,
} from '../utils/motion';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    setIsSearchOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsOrdersOpen,
    user,
    setIsAuthOpen,
    logout,
    currentView,
    navigateTo,
    theme,
    toggleTheme,
    setTheme,
    hasManualThemeOverride,
    resetToSystemTheme,
  } = useShop();

  const [isUtilityDrawerOpen, setIsUtilityDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 28);
  });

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
      label: 'Fine Jewelry',
      action: () => handleNavClick('home', 'section-jewelry'),
      isActive: false,
    },
    {
      label: 'Fashion Boutique',
      action: () => handleNavClick('home', 'section-clothing'),
      isActive: false,
    },
    {
      label: 'Hair Atelier',
      action: () => handleNavClick('home', 'section-wigs'),
      isActive: false,
    },
    {
      label: 'Leather Goods',
      action: () => handleNavClick('home', 'section-handbags'),
      isActive: false,
    },
    {
      label: 'Portfolio',
      action: () => handleNavClick('portfolio'),
      isActive: currentView === 'portfolio',
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        theme === 'light'
          ? isScrolled
            ? 'bg-[#ffffff]/95 backdrop-blur-2xl border-b border-black/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.06)]'
            : 'bg-[#f7f6f2]/95 backdrop-blur-xl border-b border-black/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)]'
          : isScrolled
          ? 'bg-[#121216]/92 backdrop-blur-2xl border-b border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
          : 'bg-[#121216]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.35)]'
      }`}
    >
      {/* Main Single-Row Navigation Bar (Smooth height settle on scroll) */}
      <div
        className={`w-full px-4 sm:px-6 lg:px-12 xl:px-16 flex items-center justify-between gap-6 max-w-[1440px] mx-auto transition-all duration-300 ${
          isScrolled ? 'h-14 md:h-[64px]' : 'h-16 md:h-[72px]'
        }`}
      >
        {/* Left: Single-line STYLUX ARENA brand wordmark */}
        <motion.button
          type="button"
          {...buttonTapPreset}
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 text-left cursor-pointer group whitespace-nowrap"
        >
          <div className="w-8 h-8 rounded-lg liquid-glass-control flex items-center justify-center text-[#d4af37]">
            <span className="font-headline text-sm font-semibold">S</span>
          </div>
          <span
            className={`font-headline text-base sm:text-lg lg:text-xl tracking-[0.2em] uppercase font-bold transition-colors whitespace-nowrap ${
              theme === 'light'
                ? 'text-[#0f0e11] group-hover:text-[#997b25]'
                : 'text-[#FAF7F2] group-hover:text-[#d4af37]'
            }`}
          >
            STYLUX ARENA
          </span>
        </motion.button>

        {/* Center: Primary Navigation Links ONLY with High Contrast */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[12px] xl:text-[13px] tracking-[0.16em] uppercase font-sans whitespace-nowrap">
          {navLinks.map((link) => (
            <motion.button
              key={link.label}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={link.action}
              data-active={link.isActive ? 'true' : 'false'}
              className={`relative py-1.5 transition-colors cursor-pointer group whitespace-nowrap ${
                theme === 'light'
                  ? link.isActive
                    ? 'text-[#0f0e11] font-bold'
                    : 'text-[#2a2824] hover:text-[#000000] font-semibold'
                  : link.isActive
                  ? 'text-[#FAF7F2] font-semibold'
                  : 'text-[#d0c5af] hover:text-[#FAF7F2] font-medium'
              }`}
            >
              <span>{link.label}</span>
              {/* Tactile gold underline indicator on hover or active */}
              <span
                className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#d4af37] transition-transform duration-300 origin-left ease-out ${
                  link.isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </motion.button>
          ))}
        </nav>

        {/* Right: Consolidated Utility Trigger + Theme Toggle + Shopping Bag Icon */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Browser-Aware Theme Toggle Button */}
          <motion.button
            type="button"
            id="theme-toggle-btn"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            onClick={toggleTheme}
            className={`p-2 sm:px-2.5 sm:py-2 liquid-glass-control rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
              theme === 'light'
                ? 'text-[#997B25] hover:text-[#6a5312] border-black/15 shadow-sm'
                : 'text-[#d4af37] hover:text-[#e5c158]'
            }`}
            aria-label={`Switch theme, currently in ${theme} mode`}
            title={`Theme: ${theme.toUpperCase()} (${hasManualThemeOverride ? 'User override' : 'Browser system preference'}). Click to toggle.`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#d4af37]" />
            ) : (
              <Moon className="w-4 h-4 text-[#997B25]" />
            )}
            <span
              className={`hidden xl:inline text-[10px] uppercase tracking-wider font-bold ${
                theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'
              }`}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </span>
          </motion.button>

          {/* Consolidated Utility Trigger Button */}
          <motion.button
            type="button"
            id="utility-drawer-trigger"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setIsUtilityDrawerOpen(true)}
            className={`flex items-center gap-2 py-2 px-3 sm:px-3.5 liquid-glass-control rounded-lg transition-all cursor-pointer group ${
              theme === 'light'
                ? 'text-[#1a191d] hover:text-[#000000] border-black/15 shadow-sm'
                : 'text-[#d0c5af] hover:text-[#FAF7F2]'
            }`}
            title="Open Utilities, Wishlist & Account"
            aria-label="Open Utilities, Wishlist & Account"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#d4af37] group-hover:scale-105 transition-transform" />
            <span
              className={`hidden sm:inline text-xs tracking-widest uppercase font-sans font-semibold ${
                theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'
              }`}
            >
              Menu
            </span>
            {(wishlist.length > 0 || user) && (
              <span className="w-1.5 h-1.5 bg-[#d4af37] rounded-full" />
            )}
          </motion.button>

          {/* Visible Cart Icon */}
          <motion.button
            type="button"
            id="cart-icon-btn"
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setIsCartOpen(true)}
            className={`relative p-2 sm:px-3.5 sm:py-2 flex items-center gap-2 liquid-glass-control rounded-lg transition-all cursor-pointer group ${
              theme === 'light'
                ? 'text-[#1a191d] hover:text-[#000000] border-black/15 shadow-sm'
                : 'text-[#d0c5af] hover:text-[#FAF7F2]'
            }`}
            title="Shopping Bag"
            aria-label="Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#d4af37] group-hover:scale-105 transition-transform" />
            <span
              className={`hidden sm:inline text-xs tracking-widest uppercase font-sans font-semibold ${
                theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'
              }`}
            >
              Bag
            </span>
            {cartCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#d4af37] text-[#121216] text-[10px] font-bold flex items-center justify-center font-mono shadow-sm">
                {cartCount}
              </span>
            )}
          </motion.button>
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
                        <div className="w-8 h-8 rounded-lg liquid-glass-control flex items-center justify-center text-[#d4af37]">
                          <span className="font-headline text-sm font-semibold">S</span>
                        </div>
                        <div>
                          <h2
                            className={`font-headline text-sm tracking-[0.16em] uppercase font-bold ${
                              theme === 'light' ? 'text-[#0f0e11]' : 'text-[#FAF7F2]'
                            }`}
                          >
                            Menu
                          </h2>
                          <p
                            className={`text-[10px] uppercase tracking-wider font-medium ${
                              theme === 'light' ? 'text-[#696355]' : 'text-[#8a8474]'
                            }`}
                          >
                            Navigation &amp; Account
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
