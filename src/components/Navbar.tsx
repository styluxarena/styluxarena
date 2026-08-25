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
  ShieldCheck,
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
    orders,
    user,
    setIsAuthOpen,
    logout,
  } = useShop();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const activeCurrency = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 text-slate-900 shadow-xs">
      {/* High-density top status bar */}
      <div className="bg-slate-900 text-slate-200 text-[11px] py-1 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 text-indigo-400" />
        <span>Wholesale Direct Warehouse Sale: Everything Under $30 • Slashed Up To 90% OFF</span>
        <span className="hidden md:inline text-slate-500">|</span>
        <span className="hidden md:inline text-slate-300">Free Express Delivery on orders over $30</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="text-left group cursor-pointer flex items-center gap-2"
              id="brand-logo-btn"
            >
              <span className="text-xl font-bold tracking-tighter text-indigo-600 group-hover:text-indigo-700 transition-colors">
                STYLUX
              </span>
              <span className="px-1.5 py-0.5 text-[9px] uppercase font-bold tracking-widest bg-indigo-50 text-indigo-700 rounded border border-indigo-200">
                ARENA
              </span>
            </button>

            {/* Quick Navigation Links */}
            <nav className="hidden lg:flex items-center gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <button
                onClick={() => { setCategory('all'); setSearchQuery(''); }}
                className={`h-14 flex items-center border-b-2 transition-colors cursor-pointer ${
                  filters.category === 'all' ? 'text-indigo-600 border-indigo-600 font-bold' : 'border-transparent hover:text-slate-900'
                }`}
              >
                All Departments
              </button>
              <button
                onClick={() => setCategory('jewelry')}
                className={`h-14 flex items-center border-b-2 transition-colors cursor-pointer ${
                  filters.category === 'jewelry' ? 'text-indigo-600 border-indigo-600 font-bold' : 'border-transparent hover:text-slate-900'
                }`}
              >
                Jewelry
              </button>
              <button
                onClick={() => setCategory('perfume')}
                className={`h-14 flex items-center border-b-2 transition-colors cursor-pointer ${
                  filters.category === 'perfume' ? 'text-indigo-600 border-indigo-600 font-bold' : 'border-transparent hover:text-slate-900'
                }`}
              >
                Fragrances
              </button>
              <button
                onClick={() => setCategory('bodycream')}
                className={`h-14 flex items-center border-b-2 transition-colors cursor-pointer ${
                  filters.category === 'bodycream' ? 'text-indigo-600 border-indigo-600 font-bold' : 'border-transparent hover:text-slate-900'
                }`}
              >
                Skincare
              </button>
              <button
                onClick={() => setCategory('drink')}
                className={`h-14 flex items-center border-b-2 transition-colors cursor-pointer ${
                  filters.category === 'drink' ? 'text-indigo-600 border-indigo-600 font-bold' : 'border-transparent hover:text-slate-900'
                }`}
              >
                Beverages
              </button>
            </nav>
          </div>

          {/* Search Input (High Density) */}
          <div className="hidden md:flex flex-1 max-w-sm mx-2">
            <div className="relative w-full">
              <input
                type="text"
                value={filters.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wigs, perfumes, jewelry, creams..."
                className="w-full bg-slate-100 text-slate-900 text-xs rounded-md pl-8 pr-7 py-1.5 border border-transparent focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-400"
                id="search-input-desktop"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              {filters.searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1.5 text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                id="currency-toggle-btn"
                aria-expanded={isCurrencyDropdownOpen}
              >
                <span className="text-indigo-600 font-bold">{activeCurrency.symbol}</span>
                <span>{activeCurrency.code}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isCurrencyDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-200 rounded-md shadow-lg z-40 py-1 overflow-hidden">
                    <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                      Select Currency
                    </div>
                    {CURRENCIES.map((c) => (
                      <button
                        key={c.code}
                        onClick={() => {
                          setCurrency(c.code as any);
                          setIsCurrencyDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between transition-colors ${
                          c.code === currency
                            ? 'bg-indigo-50 text-indigo-600 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-4 font-bold text-indigo-600">{c.symbol}</span>
                          <span>{c.name}</span>
                        </span>
                        {c.code === currency && <span className="text-indigo-600 text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* User Login / Profile Button */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer border border-slate-200"
                    id="user-profile-menu-btn"
                    aria-expanded={isUserDropdownOpen}
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt=""
                        className="w-5 h-5 rounded-full object-cover border border-indigo-300"
                      />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="max-w-[70px] sm:max-w-[90px] truncate text-xs font-bold text-slate-900">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="hidden sm:inline-block px-1 py-0.2 text-[8px] uppercase font-bold bg-indigo-100 text-indigo-700 rounded">
                      {user.memberTier}
                    </span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </button>

                  {isUserDropdownOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setIsUserDropdownOpen(false)}
                      />
                      <div className="absolute right-0 mt-1.5 w-56 bg-white border border-slate-200 rounded-md shadow-lg z-40 py-1.5 text-xs animate-in fade-in zoom-in-95 duration-150">
                        <div className="px-3 py-2 border-b border-slate-100">
                          <div className="font-bold text-slate-900 truncate">{user.name}</div>
                          <div className="text-[11px] text-slate-500 truncate">{user.email}</div>
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            <span>{user.provider === 'google' ? 'Google Authenticated' : 'Verified Member'}</span>
                          </div>
                        </div>

                        <div className="py-1">
                          <button
                            onClick={() => {
                              setIsOrdersOpen(true);
                              setIsUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-1.5 hover:bg-slate-50 flex items-center justify-between text-slate-700 transition-colors cursor-pointer"
                          >
                            <span>My Orders & Tracking</span>
                            <span className="font-mono text-indigo-600 font-bold text-[10px]">{orders.length}</span>
                          </button>
                          <button
                            onClick={() => {
                              setIsWishlistOpen(true);
                              setIsUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-1.5 hover:bg-slate-50 flex items-center justify-between text-slate-700 transition-colors cursor-pointer"
                          >
                            <span>Saved Wishlist</span>
                            <span className="font-mono text-rose-500 font-bold text-[10px]">{wishlist.length}</span>
                          </button>
                        </div>

                        <div className="pt-1 border-t border-slate-100">
                          <button
                            onClick={() => {
                              logout();
                              setIsUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-1.5 text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setIsAuthOpen(true)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer border border-slate-200"
                    id="nav-login-btn"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Log In</span>
                  </button>
                </div>
              )}
            </div>

            {/* Orders Tracker Button */}
            <button
              onClick={() => setIsOrdersOpen(true)}
              className="relative p-1.5 text-slate-600 hover:text-indigo-600 rounded hover:bg-slate-100 transition-colors"
              title="My Orders & Tracking"
              id="orders-toggle-btn"
              aria-label="View My Orders"
            >
              <PackageCheck className="w-4 h-4" />
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[9px] font-bold rounded-full h-3.5 min-w-3.5 px-0.5 flex items-center justify-center">
                  {orders.length}
                </span>
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-1.5 text-slate-600 hover:text-rose-600 rounded hover:bg-slate-100 transition-colors"
              title="Wishlist"
              id="wishlist-toggle-btn"
              aria-label="View Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold rounded-full h-3.5 min-w-3.5 px-0.5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-3 py-1.5 rounded-md transition-colors cursor-pointer"
              id="cart-toggle-btn"
              aria-label="View Shopping Bag"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-indigo-600 text-white text-[9px] font-extrabold rounded-full h-3.5 min-w-3.5 px-0.5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold font-mono">
                {cartSubtotal > 0 ? formatPrice(cartSubtotal) : 'Bag'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded hover:bg-slate-100 transition-colors"
              id="mobile-menu-toggle-btn"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-2">
          <div className="relative w-full">
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search wigs, perfumes, jewelry, creams..."
              className="w-full bg-slate-100 text-slate-900 text-xs rounded-md pl-8 pr-8 py-1.5 border border-slate-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
              id="search-input-mobile"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
            {filters.searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 py-2.5 space-y-2.5">
            {/* Mobile Auth Button */}
            <div className="bg-slate-50 p-2 rounded border border-slate-200">
              {user ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-xs text-slate-900">{user.name}</div>
                      <div className="text-[10px] text-slate-500">{user.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-xs text-rose-600 font-bold hover:underline"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setIsAuthOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-1.5 rounded text-xs transition-colors"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Log In / Create Account</span>
                  </button>
                </div>
              )}
            </div>

            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Quick Categories</div>
            <div className="grid grid-cols-2 gap-1">
              {CATEGORIES_META.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setCategory(cat.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left px-2.5 py-1.5 text-xs rounded transition-colors ${
                    filters.category === cat.id
                      ? 'bg-indigo-50 text-indigo-600 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

