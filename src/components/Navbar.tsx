import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CURRENCIES } from '../data/products';
import {
  ShoppingBag,
  Heart,
  PackageCheck,
  Menu,
  Sparkles,
  ChevronDown,
  LogOut,
  Scissors,
  Gift,
  ShieldCheck,
  Phone,
  X,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    currency,
    setCurrency,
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
    <header className="sticky top-0 z-40 bg-white/95 text-slate-900 backdrop-blur-md border-b border-pink-200 shadow-sm transition-all">
      {/* Top Announcement Banner */}
      <div className="bg-gradient-to-r from-[#ff1379] via-[#ff2d87] to-[#ff4d9d] text-white text-xs py-1.5 px-4 text-center font-bold tracking-wide flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300 animate-pulse" />
        <span>
          {user ? `Welcome back, ${user.name}!` : '✨ Welcome to Stylux Arena!'} Free Fast Shipping on Orders Over $30
        </span>
        <span className="hidden sm:inline font-extrabold bg-white text-pink-600 px-2.5 py-0.5 rounded-full text-[11px] ml-1 shadow-sm uppercase">
          CODE: GLOW10 FOR 10% OFF
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4 sm:gap-6">
          
          {/* Brand Logo */}
          <div className="flex items-center">
            <button
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group cursor-pointer flex items-center gap-2.5"
              id="brand-logo-btn"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-[#ff1379] via-[#ff4396] to-pink-300 p-0.5 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center text-pink-600 group-hover:text-pink-500">
                  <Scissors className="w-5 h-5" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-2xl tracking-tight bg-gradient-to-r from-pink-600 via-rose-600 to-pink-500 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity uppercase font-sans">
                  STYLUX ARENA
                </span>
                <span className="text-[10px] text-pink-500 font-extrabold tracking-widest uppercase -mt-1">
                  Luxury Wigs & Hair Bar
                </span>
              </div>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-bold uppercase tracking-wider text-slate-700">
            <button
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'all' && !filters.searchQuery
                  ? 'border-pink-500 text-pink-600 font-black'
                  : 'border-transparent text-slate-700'
              }`}
            >
              All Products
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              className="h-16 flex items-center gap-1.5 border-b-2 border-transparent text-pink-600 hover:text-pink-700 hover:border-pink-500 font-black transition-all cursor-pointer group"
            >
              <Scissors className="w-3.5 h-3.5 text-pink-500 group-hover:rotate-12 transition-transform" />
              <span>Book Salon</span>
            </button>

            <button
              onClick={() => {
                setCategory('wigs');
                const catEl = document.getElementById('catalog-products-section');
                catEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'wigs'
                  ? 'border-pink-500 text-pink-600 font-black'
                  : 'border-transparent text-slate-700'
              }`}
            >
              Virgin Wigs
            </button>

            <button
              onClick={() => {
                setCategory('jewelry');
                const catEl = document.getElementById('catalog-products-section');
                catEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'jewelry'
                  ? 'border-pink-500 text-pink-600 font-black'
                  : 'border-transparent text-slate-700'
              }`}
            >
              Jewelry
            </button>

            <button
              onClick={() => {
                setCategory('perfume');
                const catEl = document.getElementById('catalog-products-section');
                catEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`h-16 flex items-center border-b-2 transition-all cursor-pointer hover:text-pink-600 ${
                filters.category === 'perfume'
                  ? 'border-pink-500 text-pink-600 font-black'
                  : 'border-transparent text-slate-700'
              }`}
            >
              Perfumes
            </button>

            <button
              onClick={() => setIsGiftCardsOpen(true)}
              className="h-16 flex items-center gap-1.5 border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5 text-pink-500" />
              <span>Gift Cards</span>
            </button>

            <button
              onClick={() => setIsPolicyOpen(true)}
              className="h-16 flex items-center border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              Policies
            </button>

            <button
              onClick={() => setIsContactOpen(true)}
              className="h-16 flex items-center border-b-2 border-transparent hover:text-pink-600 hover:border-pink-500 transition-all cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Utilities (Currency, Auth, Wishlist, Bag) */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            
            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-pink-600 rounded-xl border border-pink-200 bg-pink-50/60 hover:bg-pink-100/60 transition-colors cursor-pointer"
                aria-label="Select currency"
              >
                <span className="text-pink-600 font-extrabold">{activeCurrency.symbol}</span>
                <span>{activeCurrency.code}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-44 bg-white border border-pink-200 rounded-2xl shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-1 text-[10px] font-extrabold text-pink-600 uppercase tracking-wider border-b border-pink-100">
                    Select Currency
                  </div>
                  {CURRENCIES.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setCurrency(curr.code as any);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-semibold flex items-center justify-between hover:bg-pink-50 transition-colors cursor-pointer ${
                        currency === curr.code ? 'text-pink-600 font-bold bg-pink-50/80' : 'text-slate-700'
                      }`}
                    >
                      <span>{curr.name}</span>
                      <span className="font-mono text-slate-400">{curr.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Auth Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold flex items-center justify-center text-[10px] shadow-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[85px] truncate hidden md:inline">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {isUserDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-pink-200 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-xs text-slate-800">
                    <div className="px-4 py-2 border-b border-pink-100">
                      <div className="font-bold text-slate-900">{user.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                      <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold bg-pink-100 text-pink-700 border border-pink-300 rounded-full uppercase tracking-wider">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>{user.memberTier} VIP Member</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsOrdersOpen(true);
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-slate-700 hover:bg-pink-50 hover:text-pink-600 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <PackageCheck className="w-4 h-4 text-pink-500" />
                      <span>My Orders & Bookings</span>
                    </button>

                    <button
                      onClick={() => {
                        setIsGiftCardsOpen(true);
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-slate-700 hover:bg-pink-50 hover:text-pink-600 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Gift className="w-4 h-4 text-pink-500" />
                      <span>Gift Cards & Balance</span>
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        setIsUserDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-pink-600 hover:bg-pink-50 flex items-center gap-2 transition-colors cursor-pointer border-t border-pink-100 mt-1 font-bold"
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
                className="text-xs font-bold text-pink-600 hover:text-white px-3.5 py-2 border border-pink-300 hover:bg-pink-600 rounded-xl bg-pink-50 transition-all cursor-pointer whitespace-nowrap shadow-sm active:scale-95"
                id="login-signup-btn"
              >
                Sign In
              </button>
            )}

            {/* Wishlist Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-slate-700 hover:text-pink-600 hover:bg-pink-50 rounded-xl transition-colors cursor-pointer hidden sm:flex border border-pink-100"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-pink-600" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-pink-600 text-white font-bold text-[10px] rounded-full flex items-center justify-center shadow-md">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white rounded-xl transition-transform active:scale-95 cursor-pointer flex items-center shadow-md shadow-pink-500/25"
              aria-label="Shopping bag"
              id="shopping-bag-btn"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-3 -right-3 min-w-5 h-5 px-1 bg-white text-pink-600 font-black text-[10px] rounded-full flex items-center justify-center ring-2 ring-pink-500 shadow-md">
                  {cartCount}
                </span>
              </div>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-pink-600 hover:bg-pink-50 rounded-xl lg:hidden transition-colors cursor-pointer border border-pink-200"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-pink-200 px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200 shadow-2xl max-h-[80vh] overflow-y-auto text-slate-800">
          
          <div className="space-y-1 text-xs font-bold uppercase tracking-wider text-slate-700">
            <button
              onClick={() => handleNavClick(() => { setCategory('all'); setSearchQuery(''); })}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>All Products Catalog</span>
              <span className="text-[10px] text-pink-500 font-sans">Full Store</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsBookingOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-xl bg-pink-50 text-pink-600 border border-pink-200 transition-colors flex items-center justify-between font-black"
            >
              <div className="flex items-center gap-2">
                <Scissors className="w-4 h-4 text-pink-600" />
                <span>Book Salon Appointment</span>
              </div>
              <span className="text-[9px] bg-pink-600 text-white font-bold px-2 py-0.5 rounded-full">Slots Open</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setCategory('wigs'))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>Virgin Hair & HD Wigs</span>
              <span className="text-[10px] text-pink-500 font-medium">100% Human Hair</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setCategory('jewelry'))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>Jewelry & Tennis Chains</span>
              <span className="text-[10px] text-slate-400">18k Gold</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setCategory('perfume'))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <span>Perfumes & Fragrances</span>
              <span className="text-[10px] text-slate-400">Extraits</span>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsGiftCardsOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-pink-500" />
                <span>Gift Cards & Store Balance</span>
              </div>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsPolicyOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-pink-500" />
                <span>Store & Salon Policies</span>
              </div>
            </button>

            <button
              onClick={() => handleNavClick(() => setIsContactOpen(true))}
              className="w-full text-left py-2.5 px-3 rounded-xl hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink-500" />
                <span>Contact & Salon Location</span>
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
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    currency === c.code ? 'bg-pink-600 text-white shadow-sm' : 'bg-pink-50 text-slate-700'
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
