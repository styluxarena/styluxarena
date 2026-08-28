import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Scissors,
  ShoppingBag,
  Heart,
  Star,
  Gem,
  Flame,
  Shirt,
  Droplets,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { setCategory, setIsBookingOpen, setIsChatOpen } = useShop();

  const handleShopCollection = () => {
    setCategory('all');
    const el = document.getElementById('catalog-products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShopWigs = () => {
    setCategory('wigs');
    const el = document.getElementById('catalog-products-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero-showcase"
      className="relative overflow-hidden bg-gradient-to-b from-[#ff1379] via-[#ff2a85] to-[#ff1a7a] text-white pt-6 pb-12 sm:pb-16 shadow-2xl border-b-4 border-pink-300/40"
    >
      {/* Full High-Definition Stylux Background Banner with Maximum Clarity & Vibrancy */}
      <img
        src="/stylux.png"
        alt="Stylux Arena Hero Banner"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none opacity-95 brightness-105 contrast-105"
      />
      {/* Soft Glam Glow Accent Overlays (Keeping stylux.png fully crisp and visible) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#ff1379]/40 via-transparent to-pink-900/20 pointer-events-none" />

      {/* Floating Sparkles Background */}
      <div className="absolute top-8 left-1/4 text-white/80 animate-sparkle pointer-events-none">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="absolute top-20 right-1/4 text-yellow-200 animate-sparkle pointer-events-none delay-1000">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="absolute bottom-12 left-1/3 text-pink-200 animate-sparkle pointer-events-none delay-500">
        <Sparkles className="w-4 h-4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top Metallic Chrome Title / Brand & Button Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-6 sm:mb-8">
          
          {/* Chrome 3D Style Header */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/40 text-white text-xs font-bold backdrop-blur-md shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            <span className="tracking-widest uppercase text-[11px]">THE GLAM LUXURY BOUTIQUE & SALON</span>
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            <span className="chrome-text block filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.7)]">
              STYLUX ARENA
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-pink-100 max-w-xl mx-auto font-medium leading-relaxed drop-shadow-sm">
            100% Raw Virgin Human Hair Wigs • 18K Solid Jewelry • Niche Fragrances • Bespoke Salon Installs
          </p>

          {/* Iconic Double-Border "SHOP COLLECTION" Button (As in Reference Image) */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={handleShopCollection}
              id="hero-shop-collection-btn"
              className="glam-double-btn px-8 sm:px-12 py-3 sm:py-3.5 rounded-none text-white font-extrabold text-xs sm:text-sm tracking-[0.25em] uppercase transition-all duration-300 cursor-pointer flex items-center gap-2 active:scale-95"
            >
              <span>SHOP COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              id="hero-book-salon-btn"
              className="bg-white/95 hover:bg-white text-pink-600 font-extrabold text-xs sm:text-sm tracking-wider uppercase px-6 sm:px-8 py-3 sm:py-3.5 rounded-none shadow-xl hover:shadow-2xl transition-all duration-200 cursor-pointer flex items-center gap-2 active:scale-95 border border-pink-200"
            >
              <Scissors className="w-4 h-4 text-pink-600" />
              <span>BOOK SALON</span>
            </button>
          </div>
        </div>

        {/* 3-Card Lookbook Banner Layout (Matching User Reference Image) */}
        <div className="relative mt-4 max-w-5xl mx-auto flex items-center justify-center">
          
          {/* Left Tilted Polaroid Card */}
          <div 
            onClick={() => setCategory('wigs')}
            className="hidden md:block w-52 lg:w-60 transform -rotate-6 hover:rotate-0 transition-transform duration-300 z-10 -mr-6 cursor-pointer shrink-0"
          >
            <div className="polaroid-torn-card rounded-sm transform hover:scale-105 transition-all">
              <div className="relative aspect-[3/4] overflow-hidden bg-pink-100">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                  alt="Braids & Glam Styling"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-[11px] text-yellow-300 font-extrabold uppercase tracking-wider block">
                    Raw Hair & Braids
                  </span>
                  <span className="text-[9px] text-white font-medium">100% Virgin Hair</span>
                </div>
              </div>
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-slate-800 uppercase tracking-widest">
                  GLAMOUR LOOKS ✨
                </span>
              </div>
            </div>
          </div>

          {/* Center Main Model Showcase (Tufted Pink Vibe & Glam Portrait) */}
          <div className="relative z-20 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-4 border-white/90 bg-gradient-to-b from-pink-400 to-pink-600 p-2 sm:p-2.5">
              
              <div className="relative aspect-[4/4.5] rounded-xl overflow-hidden bg-pink-950">
                <img
                  src="/stylux.png"
                  alt="Stylux Arena Wigs & Glam Showcase"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-pink-500/10 pointer-events-none" />

                {/* Floating Stylux Official Badge */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-pink-700 px-3.5 py-1 rounded-full border border-pink-300 flex items-center gap-1.5 text-xs font-black shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  <span className="uppercase tracking-wider">Stylux Official</span>
                </div>

                {/* Top Right Pink Chat Badge from Screenshot */}
                <button
                  onClick={() => setIsChatOpen(true)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-pink-500 hover:bg-pink-600 text-white flex items-center justify-center shadow-lg border border-white/60 transition-transform active:scale-95 cursor-pointer"
                  title="Live Beauty Chat"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                </button>

                {/* Bottom Model Card Info */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md text-slate-900 p-3 sm:p-3.5 rounded-xl border border-pink-200 shadow-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1 text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-[10px] text-slate-700 font-bold ml-1">5.0 (650+ Reviews)</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-pink-600 uppercase tracking-wide">
                      HD Swiss Film Lace Wigs
                    </h4>
                    <p className="text-[10px] text-slate-600 font-medium">
                      Glueless install • Pre-plucked clean hairline
                    </p>
                  </div>

                  <button
                    onClick={handleShopWigs}
                    className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md transition-all cursor-pointer shrink-0 active:scale-95"
                  >
                    <span>Shop Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Tilted Polaroid Card */}
          <div 
            onClick={() => setCategory('perfume')}
            className="hidden md:block w-52 lg:w-60 transform rotate-6 hover:rotate-0 transition-transform duration-300 z-10 -ml-6 cursor-pointer shrink-0"
          >
            <div className="polaroid-torn-card rounded-sm transform hover:scale-105 transition-all">
              <div className="relative aspect-[3/4] overflow-hidden bg-pink-100">
                <img
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
                  alt="Lip Gloss & Makeup Glam"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-center">
                  <span className="text-[11px] text-pink-300 font-extrabold uppercase tracking-wider block">
                    Glow & Fragrance
                  </span>
                  <span className="text-[9px] text-white font-medium">Designer Luxury Scents</span>
                </div>
              </div>
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-slate-800 uppercase tracking-widest">
                  BEAUTY ESSENTIALS 💖
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Department Badges */}
        <div className="mt-8 pt-6 border-t border-white/20">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
              <span>Explore Departments</span>
            </span>
            <span className="text-[11px] text-pink-100 hidden sm:inline font-medium">
              Virgin Human Hair, Designer Jewelry, Luxury Perfumes & Salon Care
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5">
            {[
              { id: 'wigs', label: 'Virgin Wigs', icon: <Sparkles className="w-4 h-4" />, desc: 'HD Lace Frontals' },
              { id: 'jewelry', label: 'Fine Jewelry', icon: <Gem className="w-4 h-4" />, desc: '18K Gold Chains' },
              { id: 'perfume', label: 'Perfumes', icon: <Flame className="w-4 h-4" />, desc: 'Designer Extraits' },
              { id: 'clothing', label: 'Apparel & Fits', icon: <Shirt className="w-4 h-4" />, desc: 'Silk & Glamour' },
              { id: 'haircare', label: 'Lace & Edges', icon: <Droplets className="w-4 h-4" />, desc: 'Mousse & Glues' },
              { id: 'all', label: 'All Catalog', icon: <ShoppingBag className="w-4 h-4" />, desc: 'View Full Shop' },
            ].map((dep) => (
              <button
                key={dep.id}
                onClick={() => {
                  setCategory(dep.id as any);
                  const el = document.getElementById('catalog-products-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/15 hover:bg-white/25 border border-white/30 hover:border-white/60 rounded-xl p-3 text-left transition-all duration-200 group flex flex-col justify-between h-20 cursor-pointer shadow-md backdrop-blur-md"
              >
                <div className="text-yellow-300 group-hover:scale-110 transition-transform origin-left">
                  {dep.icon}
                </div>
                <div>
                  <div className="font-bold text-xs text-white truncate group-hover:text-yellow-200 transition-colors uppercase tracking-wide">
                    {dep.label}
                  </div>
                  <div className="text-[10px] text-pink-100 truncate">
                    {dep.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
