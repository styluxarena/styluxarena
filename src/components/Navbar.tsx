import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CURRENCIES, CATEGORIES_META } from '../data/products';
import {
  ShoppingBag,
  Heart,
  Search,
  PackageCheck,
  X,
  Menu,
  Sparkles,
  ChevronDown,
  User,
  LogOut,
  Scissors,
  Gift,
  ShieldCheck,
  Phone,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    currency,
    setCurrency,
    formatPrice,
    cartSubtotal,
    filters,
    setSearchQuery,
    setCategory,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsOrdersOpen,
    setIsBookingOpen,
    setIsGiftCardsOpen,
    setIsPolicyOpen,
    setIsContactOpen,
    orders,
    user,
    setIsAuthOpen,
    logout,
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const activeCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const handleNavClick = (action: () => void) => {
    action();
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-pink-200 text-slate-900 shadow-sm transition-all">
      {/* Top Glam Sparkle Bar */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 text-white text-[11px] py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
        <span>
          {user ? `Welcome back, ${user.name}!` : 'Welcome to Enhanced Beauty by June!'} Raw Virgin Hair Wigs & Luxury Glam Boutique
        </span>
        <span className="hidden md:inline text-pink-200">|</span>
        <span className="hidden sm:inline font-bold text-amber-200">Use Code WELCOME15 for 15% OFF</span>
        <span className="hidden md:inline text-pink-200">|</span>
        <span className="hidden lg:inline text-white/90">Free Worldwide Express Delivery on orders $30+</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-6">
          
          {/* Brand Logo matching the reference image */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group cursor-pointer flex flex-col items-center sm:items-start"
              id="brand-logo-btn"
            >
              <div className="flex items-baseline gap-1">
                <span className="font-script text-2xl sm:text-3xl text-pink-600 group-hover:text-pink-500 transition-colors leading-none tracking-normal">
                  Enhanced
                </span>
                <span className="font-serif-lux text-xs sm:text-sm font-bold tracking-[0.25em] text-pink-950 uppercase">
                  BEAUTY
                </span>
              </div>
              <span className="font-script text-[11px] sm:text-xs text-rose-500 -mt-1 tracking-wider self-center sm:self-start">
                by June
              </span>
            </button>
          </div>

          {/* Navigation Links matching the reference screenshot */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold uppercase tracking-widest text-slate-700">
            <button
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'all' && !filters.searchQuery
                  ? 'border-pink-600 text-pink-600 font-extrabold'
                  : 'border-transparent text-slate-700'
              }`}
            >
              HOME
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="h-16 flex items-center gap-1 border-b-2 border-transparent text-pink-600 hover:text-pink-700 hover:border-pink-500 font-extrabold transition-all cursor-pointer group"
            >
              <Scissors className="w-3.5 h-3.5 text-pink-500 group-hover:rotate-12 transition-transform" />
              <span>BOOK ONLINE</span>
            </button>

            <button
              onClick={() => {
                setCategory('wigs');
                const catEl = document.getElementById('catalog-products-section');
                catEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'wigs'
                  ? 'border-pink-600 text-pink-600 font-extrabold'
                  : 'border-transparent text-slate-700'
              }`}
            >
              SHOP WIGS
            </button>

            <button
              onClick={() => {
                setCategory('clothing');
                const catEl = document.getElementById('catalog-products-section');
                catEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'clothing'
                  ? 'border-pink-600 text-pink-600 font-extrabold'
                  : 'border-transparent text-slate-700'
              }`}
            >
              APPARELS
            </button>

            <button
              onClick={() => setIsGiftCardsOpen(true)}
              className="h-16 flex items-center gap-1 border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5 text-pink-500" />
              <span>GIFT CARDS</span>
            </button>

            <button
              onClick={() => setIsPolicyOpen(true)}
              className="h-16 flex items-center border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              POLICY
            </button>

            <button
              onClick={() => setIsContactOpen(true)}
              className="h-16 flex items-center border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              CONTACT
            </button>
          </nav>

          {/* Right Action Utilities (Login, Orders, Wishlist, Bag) */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:text-pink-600 rounded-lg hover:bg-pink-50 border border-pink-200 transition-colors cursor-pointer"
                aria-label="Select currency"
              >
                <span>{activeCurrency.symbol}</span>
                <span>{activeCurrency.code}</span>
                <ChevronDown className="w-3 h-3 text-slate-500" />
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-44 bg-white border border-pink-200 rounded-xl shadow-xl py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-1 text-[10px] font-bold text-pink-900 uppercase tracking-wider border-b border-pink-100">
                    Select Currency
                  </div>
                  {CURRENCIES.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setCurrency(curr.code as any);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-semibold flex items-center justify-between hover:bg-pink-50 transition-colors cursor-pointer ${
                        currency === curr.code ? 'text-pink-600 font-bold bg-pink-50/70' : 'text-slate-700'
                      }`}
                    >
                      <span>{curr.name}</span>
                      <span className="font-mono text-slate-400 font-bold">{curr.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Button as seen in reference: "Log In/Sign Up" */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                >
                  <div className="w-5 h-5 rounded-full bg-pink-600 text-white flex items-center justify-center text-[10px]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[80px] truncate hidden md:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3 h-3 text-pink-500" />
                </button>

                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-pink-200 rounded-xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-xs">
                    <div className="px-3 py-2 border-b border-pink-100">
                      <div className="font-bold text-slate-900">{user.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                      <div className="mt-1 inline-block px-1.5 py-0.5 text-[9px] font-bold bg-pink-100 text-pink-700 rounded-full">
                        {user.memberTier}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsOrdersOpen(true);
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-slate-700 hover:bg-pink-50 hover:text-pink-600 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <PackageCheck className="w-4 h-4 text-pink-500" />
                      <span>My Orders & Bookings</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsGiftCardsOpen(true);
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-slate-700 hover:bg-pink-50 hover:text-pink-600 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Gift className="w-4 h-4 text-pink-500" />
                      <span>My Gift Cards</span>
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 flex items-center gap-2 transition-colors cursor-pointer border-t border-pink-100 mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="text-xs font-bold text-slate-700 hover:text-pink-600 px-2 sm:px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap"
                id="login-signup-btn"
              >
                Log In/Sign Up
              </button>
            )}

            {/* Wishlist Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-slate-700 hover:text-pink-600 hover:bg-pink-50 rounded-full transition-colors cursor-pointer hidden sm:flex"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-pink-500 text-white font-bold text-[10px] rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Pink Shopping Bag Icon as seen in screenshot */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 sm:p-2.5 text-pink-600 hover:text-pink-700 hover:bg-pink-50 rounded-full transition-transform active:scale-95 cursor-pointer flex items-center"
              aria-label="Shopping bag"
              id="shopping-bag-btn"
            >
              <div className="relative">
                <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
                <span className="absolute -top-1.5 -right-1.5 min-w-4.5 h-4.5 px-1 bg-pink-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
                  {cartCount}
                </span>
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-pink-600 hover:bg-pink-50 rounded-lg lg:hidden transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-pink-200 px-4 py-5 space-y-4 animate-in slide-in-from-top-2 duration-200 shadow-xl max-h-[80vh] overflow-y-auto">
          
          <div className="space-y-1 text-sm font-bold uppercase tracking-wider text-slate-800">
            <button
              onClick={() => handleNavClick(() => { setCategory('all'); setSearchQuery(''); })}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>HOME</span>
              <span className="text-xs text-pink-400">All Collections</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsBookingOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-lg bg-pink-50 text-pink-600 transition-colors flex items-center justify-between font-extrabold"
            >
              <div className="flex items-center gap-2">
                <Scissors className="w-4 h-4" />
                <span>BOOK ONLINE</span>
              </div>
              <span className="text-[10px] bg-pink-600 text-white px-2 py-0.5 rounded-full">VIP Salon</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setCategory('wigs'))}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>SHOP WIGS & HAIR</span>
              <span className="text-xs text-slate-400">HD Lace & Virgin</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setCategory('clothing'))}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>APPARELS & GOWNS</span>
              <span className="text-xs text-slate-400">Silks & Robes</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsGiftCardsOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-pink-500" />
                <span>GIFT CARDS</span>
              </div>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsPolicyOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-500" />
                <span>POLICY & GUARANTEE</span>
              </div>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsContactOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-500" />
                <span>CONTACT CONCIERGE</span>
              </div>
            </button>
          </div>

          <div className="pt-3 border-t border-pink-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-600">Currency:</span>
            <div className="flex gap-1.5">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCurrency(c.code as any)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                    currency === c.code ? 'bg-pink-600 text-white' : 'bg-pink-50 text-slate-700'
                  }`}
                >
                  {c.code} ({c.symbol})
                </button>
              ))}
            </div>
          </div>

        </div>
      )}
    </header>
  );
};
