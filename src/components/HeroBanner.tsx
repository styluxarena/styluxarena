import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShieldCheck,
  Truck,
  Sparkles,
  RefreshCw,
  Award,
  ArrowRight,
} from 'lucide-react';

export const HeroBanner: React.FC = () => {
  const { setCategory } = useShop();

  return (
    <section className="bg-slate-50 border-b border-slate-200 text-slate-900 py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-3.5 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              <span>Direct-from-Artisan Provisions & Luxury Essentials</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Luxury Wigs, Fine Jewelry, Perfumes, <br />
              <span className="text-indigo-600">Apparel & Curated Skincare.</span>
            </h1>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-xl">
              100% Raw virgin human hair wigs, gala evening gowns, cashmere sweaters, VVS moissanite jewelry, Chanel & Kayali perfumes, crisp poplin shirts, and silk nightwears.
            </p>

            {/* Quick Action Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => setCategory('wigs')}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-2 rounded text-xs transition-colors cursor-pointer"
                id="hero-shop-wigs-btn"
              >
                <span>Luxury Wigs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCategory('clothing')}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold px-3 py-2 rounded text-xs transition-colors cursor-pointer"
                id="hero-shop-clothing-btn"
              >
                <span>Gowns & Apparel</span>
              </button>

              <button
                onClick={() => setCategory('jewelry')}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold px-3 py-2 rounded text-xs transition-colors cursor-pointer"
                id="hero-shop-jewelry-btn"
              >
                <span>Fine Jewelry</span>
              </button>

              <button
                onClick={() => setCategory('perfume')}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold px-3 py-2 rounded text-xs transition-colors cursor-pointer"
                id="hero-shop-perfume-btn"
              >
                <span>Perfumes</span>
              </button>

              <button
                onClick={() => setCategory('bodycream')}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-semibold px-3 py-2 rounded text-xs transition-colors cursor-pointer"
                id="hero-shop-creams-btn"
              >
                <span>Creams & Skincare</span>
              </button>
            </div>
          </div>

          {/* Feature Showcase Grid Cards (High Density) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-2 sm:gap-3">
            
            <div className="bg-white border border-slate-200 rounded p-3 space-y-1 hover:border-indigo-300 transition-colors shadow-2xs">
              <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Award className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-slate-900 text-xs">100% Certified Authentic</div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Gold vermeil, freshwater pearls, and genuine Italian leather.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded p-3 space-y-1 hover:border-indigo-300 transition-colors shadow-2xs">
              <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Truck className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-slate-900 text-xs">Express Insured Freight</div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Temperature-safe handling for fresh drinks and cosmetics.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded p-3 space-y-1 hover:border-indigo-300 transition-colors shadow-2xs">
              <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-slate-900 text-xs">Organic Formulations</div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Raw Ghana shea, cold-pressed oils, natural herbal extracts.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded p-3 space-y-1 hover:border-indigo-300 transition-colors shadow-2xs">
              <div className="w-7 h-7 rounded bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <RefreshCw className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-slate-900 text-xs">30-Day Guaranteed Returns</div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Hassle-free sizing exchanges on shoes, clothing & watches.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
