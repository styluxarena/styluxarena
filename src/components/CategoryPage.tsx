import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import { ProductCategory } from '../types';
import { ArrowLeft, Search, X, Heart, Eye, ShoppingBag } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const {
    products,
    activeCategoryPage,
    openCategoryPage,
    navigateTo,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct,
    theme,
  } = useShop();

  const [query, setQuery] = useState('');
  const isLight = theme === 'light';

  const catMeta =
    CATEGORIES_META.find((c) => c.id === activeCategoryPage) || CATEGORIES_META[0];

  const categoryProducts = products.filter((p) => {
    const matchesCat = activeCategoryPage === 'all' || p.category === activeCategoryPage;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      (p.subCategory || '').toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 py-8 sm:py-12 pb-28 min-h-screen space-y-8">
      {/* Back Breadcrumb & Category Switcher */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => navigateTo('home', 'sanctuary-boutique')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#d4af37] hover:underline cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Boutique Categories</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              {catMeta.countText} · {categoryProducts.length} Items
            </span>
            <h1 className="font-headline text-3xl sm:text-5xl font-extrabold tracking-tight">
              {catMeta.label}
            </h1>
            <p className={`text-sm max-w-xl ${isLight ? 'text-black/65' : 'text-white/65'}`}>
              {catMeta.description}
            </p>
          </div>

          {/* Search inside this category */}
          <label
            className={`flex items-center gap-2.5 h-11 px-4 rounded-full border w-full lg:w-80 ${
              isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/[0.06] text-white'
            }`}
          >
            <Search className="w-4 h-4 text-[#d4af37] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search in ${catMeta.label}...`}
              className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:opacity-50"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="opacity-60 hover:opacity-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </label>
        </div>

        {/* Horizontal Category Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 pt-2">
          {CATEGORIES_META.filter((c) => c.id !== 'all').map((cat) => {
            const active = activeCategoryPage === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => openCategoryPage(cat.id as ProductCategory)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#d4af37] text-[#121216] shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                    : isLight
                    ? 'liquid-glass text-[#17161a]/75 hover:text-[#17161a]'
                    : 'liquid-glass text-white/75 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full Category Grid */}
      {categoryProducts.length === 0 ? (
        <div className="liquid-glass rounded-3xl p-10 text-center space-y-3">
          <p className="text-sm opacity-75">No products matched "{query}".</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="px-5 py-2.5 rounded-full bg-[#d4af37] text-[#121216] text-xs font-bold uppercase cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {categoryProducts.map((product) => {
            const wishlisted = isInWishlist(product.id);
            const discountPct =
              product.originalPrice && product.originalPrice > product.price
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

            return (
              <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="liquid-glass rounded-3xl p-3 sm:p-4 flex flex-col justify-between group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/25 mb-3">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer ${
                        wishlisted
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/45 text-white/80 hover:bg-black/70 hover:text-white'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                    </button>

                    {discountPct > 0 && (
                      <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#d4af37] text-[#121216] text-[10px] font-mono font-bold">
                        -{discountPct}%
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 px-0.5">
                    <h2 className="font-headline text-xs sm:text-sm md:text-base font-bold line-clamp-1 group-hover:text-[#d4af37] transition-colors">
                      {product.name}
                    </h2>
                    <p className={`text-[11px] line-clamp-2 ${isLight ? 'text-black/60' : 'text-white/60'}`}>
                      {product.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-3.5 px-0.5 flex items-center justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="font-mono text-sm sm:text-base font-bold text-[#d4af37]">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className={`font-mono text-[10px] line-through ${isLight ? 'text-black/40' : 'text-white/40'}`}>
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProduct(product);
                      }}
                      aria-label="Quick view"
                      className="hidden sm:flex w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 items-center justify-center transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      aria-label={`Add ${product.name} to bag`}
                      className="h-9 px-3 sm:px-3.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer active:scale-95"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Add</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
