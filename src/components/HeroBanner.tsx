import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  Sparkles,
  Scissors,
  ShoppingBag,
  Heart,
  Star,
  CheckCircle,
  Gem,
  Flame,
  Shirt,
  Droplets,
  ArrowRight,
} from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { setCategory, setIsBookingOpen, applyCoupon } = useShop();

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
      id="glam-hero-showcase"
      className="relative overflow-hidden bg-gradient-to-b from-[#ff80bf] via-[#ff4d94] to-[#f43f5e] text-white pt-6 pb-12 sm:pb-16 shadow-2xl"
    >
      {/* Decorative Silk Satin Ambient Glow & Sparkles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.35),transparent_65%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pink-300/40 via-transparent to-transparent pointer-events-none" />
      
      {/* Ambient Floating Sparkles */}
      <div className="absolute top-6 left-1/4 text-white/40 animate-pulse hidden sm:block">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute top-12 right-1/4 text-white/40 animate-pulse delay-300 hidden sm:block">
        <Sparkles className="w-10 h-10" />
      </div>
      <div className="absolute bottom-8 left-10 text-white/30 animate-pulse delay-700 hidden lg:block">
        <Sparkles className="w-6 h-6" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main 3D Bubble Headline Section */}
        <div className="text-center max-w-4xl mx-auto space-y-2 mb-4 sm:mb-6">
          
          {/* 3D Bubble Chrome Text matching the screenshot: "Enhance your Beauty with me" */}
          <div className="inline-block transform hover:scale-[1.02] transition-transform duration-300 cursor-default select-none py-1">
            <h1 className="bubble-3d-text text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05] italic font-bold">
              Enhance your
              <br />
              Beauty with me
            </h1>
          </div>

          {/* Frosted Glass Call-to-Action Box matching the screenshot */}
          <div className="pt-3 sm:pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleShopCollection}
              id="hero-shop-collection-btn"
              className="bg-pink-500/50 hover:bg-pink-500/80 backdrop-blur-md text-white font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase px-8 sm:px-12 py-3 rounded-lg border-2 border-white/80 hover:border-white shadow-xl shadow-pink-900/30 hover:scale-105 transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <span>SHOP COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsBookingOpen(true)}
              id="hero-book-online-btn"
              className="bg-white/95 hover:bg-white text-pink-600 font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase px-6 sm:px-8 py-3 rounded-lg shadow-xl shadow-pink-900/30 hover:scale-105 transition-all duration-200 cursor-pointer flex items-center gap-2 border-2 border-pink-200"
            >
              <Scissors className="w-4 h-4 text-pink-500" />
              <span>BOOK APPOINTMENT</span>
            </button>
          </div>
        </div>

        {/* 3-Panel Visual Composition matching screenshot */}
        <div className="relative mt-4 sm:mt-6 max-w-5xl mx-auto flex items-center justify-center">
          
          {/* Left Tilted Polaroid Frame */}
          <div className="hidden md:block w-52 lg:w-64 transform -rotate-8 hover:rotate-0 transition-transform duration-300 z-10 -mr-8 polaroid-frame cursor-pointer shrink-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded bg-pink-100">
              <img
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=700&q=80"
                alt="Goddess Hair & Braids Styling"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-black/40 backdrop-blur-md text-white p-1.5 rounded text-center">
                <span className="font-script text-base text-pink-200 block">Virgin HD Lace</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-pink-100">Bone Straight 30"</span>
              </div>
            </div>
            <div className="mt-2 text-center">
              <span className="text-[11px] font-bold text-slate-800 tracking-wider uppercase font-serif-lux">
                Signature Melt Install
              </span>
            </div>
          </div>

          {/* Center Main Glam Image matching the center model holding gloss */}
          <div className="relative z-20 w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto transform hover:scale-[1.01] transition-transform duration-300">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/90 bg-gradient-to-t from-pink-900/60 to-transparent">
              <img
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=900&q=80"
                alt="Enhanced Beauty Master Stylist June Glamour"
                className="w-full aspect-[4/4.5] object-cover object-top"
              />

              {/* Floating Glam Badges on Center Model */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-pink-700 px-3 py-1.5 rounded-full shadow-lg border border-pink-200 flex items-center gap-1.5 text-xs font-bold animate-float">
                <Sparkles className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                <span>100% Raw Virgin Hair</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md text-slate-900 p-3 sm:p-4 rounded-2xl shadow-xl border border-pink-200 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                    <span className="text-[10px] text-slate-600 font-bold ml-1">5.0 (480+ Reviews)</span>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                    High Definition Invisible Frontal Units
                  </h4>
                  <p className="text-[10px] text-pink-600 font-medium">
                    Pre-plucked & bleached micro-knots • Ready to wear
                  </p>
                </div>

                <button
                  onClick={handleShopWigs}
                  className="bg-pink-600 hover:bg-pink-700 text-white p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md transition-colors cursor-pointer shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Shop Wigs</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Tilted Polaroid Frame */}
          <div className="hidden md:block w-52 lg:w-64 transform rotate-8 hover:rotate-0 transition-transform duration-300 z-10 -ml-8 polaroid-frame cursor-pointer shrink-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded bg-pink-100">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80"
                alt="Luxury Lip Gloss & Fragrance Glamour"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-black/40 backdrop-blur-md text-white p-1.5 rounded text-center">
                <span className="font-script text-base text-pink-200 block">Gloss & Glow</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-pink-100">High-Shine Botanicals</span>
              </div>
            </div>
            <div className="mt-2 text-center">
              <span className="text-[11px] font-bold text-slate-800 tracking-wider uppercase font-serif-lux">
                Haute Scents & Gloss
              </span>
            </div>
          </div>

        </div>

        {/* Quick Boutique Department Switches */}
        <div className="mt-8 pt-6 border-t border-white/20">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs uppercase font-bold tracking-widest text-pink-100 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Explore Boutique Collections</span>
            </span>
            <span className="text-[11px] text-white/80 hidden sm:inline">
              Virgin Wigs, Apparels, Fragrances, Skincare & Fine Jewelry
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {[
              { id: 'wigs', label: 'Luxury Wigs', icon: <Sparkles className="w-4 h-4" />, desc: 'HD Melt & Virgin Hair' },
              { id: 'clothing', label: 'Apparels & Robes', icon: <Shirt className="w-4 h-4" />, desc: 'Silk Gowns & Lounge' },
              { id: 'perfume', label: 'Haute Scents', icon: <Flame className="w-4 h-4" />, desc: 'Chanel & Kayali Ouds' },
              { id: 'jewelry', label: '18K Jewelry', icon: <Gem className="w-4 h-4" />, desc: 'Vermeil & Moissanite' },
              { id: 'bodycream', label: 'Skin Glaze', icon: <Droplets className="w-4 h-4" />, desc: 'Body Creams & Oils' },
              { id: 'handbags', label: 'Designer Bags', icon: <ShoppingBag className="w-4 h-4" />, desc: 'Lambskin Totes' },
            ].map((dep) => (
              <button
                key={dep.id}
                onClick={() => {
                  setCategory(dep.id as any);
                  const el = document.getElementById('catalog-products-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 hover:border-white rounded-xl p-2.5 text-left transition-all group flex flex-col justify-between h-20 cursor-pointer shadow-lg"
              >
                <div className="text-amber-200 group-hover:scale-110 transition-transform origin-left">
                  {dep.icon}
                </div>
                <div>
                  <div className="font-bold text-xs text-white truncate">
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
