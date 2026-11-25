import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  Star,
  X,
  Check,
  Search,
} from 'lucide-react';

export const FilterControls: React.FC = () => {
  const { filters, setFilters, resetFilters, filteredProducts, formatPrice, setSearchQuery } = useShop();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const activeCategoryMeta = CATEGORIES_META.find((c) => c.id === filters.category) || CATEGORIES_META[0];

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.minPrice > 0 ||
    filters.maxPrice < 500 ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.sortBy !== 'featured';

  const activeFilterCount =
    (filters.searchQuery ? 1 : 0) +
    (filters.maxPrice < 500 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.sortBy !== 'featured' ? 1 : 0);

  const textureTags = [
    'Bone Straight',
    'Body Wave',
    'HD Lace',
    'Glueless Cap',
    '18K Gold',
    'Italian Leather',
    'Extrait',
    'Shea Butter',
  ];

  const handleTagToggle = (tag: string) => {
    if (filters.searchQuery === tag) {
      setSearchQuery('');
    } else {
      setSearchQuery(tag);
    }
  };

  return (
    <>
      <div
        id="catalog-products-section"
        className="bg-[#121216]/75 backdrop-blur-xl border-b border-white/10 py-4 text-[#FAF7F2] sticky top-[152px] md:top-[160px] z-20 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Category Title & Item Count */}
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-headline text-lg sm:text-xl text-[#FAF7F2] uppercase tracking-wider font-normal">
                  {activeCategoryMeta.label}
                </h2>
                <span className="text-[10px] bg-white/[0.05] backdrop-blur-md text-[#d4af37] border border-[#d4af37]/40 px-2 py-0.5 font-mono shadow-sm">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <p className="text-xs text-[#a8a192] mt-0.5 hidden sm:block font-light">
                {filters.searchQuery ? `Filtering by "${filters.searchQuery}"` : activeCategoryMeta.description}
              </p>
            </div>

            {/* Quick Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Sort Dropdown */}
              <div className="flex items-center gap-1.5 bg-white/[0.04] backdrop-blur-md border border-white/10 px-3 py-2 text-xs">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#d4af37]" />
                <label htmlFor="sort-select" className="text-[#a8a192] uppercase tracking-wider hidden sm:inline">
                  Sort:
                </label>
                <select
                  id="sort-select"
                  value={filters.sortBy}
                  onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                  className="bg-transparent text-[#FAF7F2] font-medium focus:outline-none cursor-pointer pr-1 text-xs uppercase tracking-wider"
                >
                  <option value="featured" className="bg-[#17171d]">Featured &amp; Bestsellers</option>
                  <option value="price-low" className="bg-[#17171d]">Price: Low to High</option>
                  <option value="price-high" className="bg-[#17171d]">Price: High to Low</option>
                  <option value="rating" className="bg-[#17171d]">Highest Rated</option>
                  <option value="newest" className="bg-[#17171d]">New Arrivals</option>
                </select>
              </div>

              {/* Slide-over Filter Drawer Button */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                id="open-filters-drawer-btn"
                className={`flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer border backdrop-blur-md ${
                  activeFilterCount > 0
                    ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-md'
                    : 'bg-white/[0.04] text-[#FAF7F2] hover:bg-white/[0.08] hover:border-[#d4af37]/50 border-white/10'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="bg-[#121216] text-[#d4af37] text-[10px] w-4 h-4 font-bold flex items-center justify-center font-mono">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Reset Filters */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#a8a192] hover:text-[#d4af37] bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-white/20 transition-colors cursor-pointer uppercase tracking-wider"
                  title="Reset all filters"
                >
                  <RotateCcw className="w-3 h-3 text-[#d4af37]" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Slide-Over Filters Drawer with Framer Motion */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div
            className="fixed inset-0 z-50 overflow-hidden flex justify-end"
            id="filters-drawer-portal"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Slide-in Drawer Container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="theme-dark relative w-full max-w-md bg-[#141418]/90 backdrop-blur-2xl border-l border-white/15 h-full flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] z-10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-white/[0.05] border border-[#d4af37]/40 text-[#d4af37] backdrop-blur-sm">
                    <SlidersHorizontal className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                      Filter Collection
                    </h3>
                    <p className="text-[11px] text-[#a8a192] font-light">
                      Narrow down by texture, material, price, &amp; rating
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  aria-label="Close filters drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Body - Scrollable Filters */}
              <div className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
                {/* Search Term Filter */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold block">
                    Search Keyword
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-[#a8a192]" />
                    <input
                      type="text"
                      value={filters.searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. Bone straight, 18k chain, extrait..."
                      className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 pl-9 pr-3 py-2.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#d4af37] placeholder:text-[#a8a192]/50"
                    />
                    {filters.searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-2.5 text-[#a8a192] hover:text-[#d4af37] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Texture, Lace & Material Quick Filters */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold block">
                    Popular Textures &amp; Specs
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {textureTags.map((tag) => {
                      const isSelected = filters.searchQuery.toLowerCase() === tag.toLowerCase();
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagToggle(tag)}
                          className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer flex items-center gap-1 border backdrop-blur-md ${
                            isSelected
                              ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-sm'
                              : 'bg-white/[0.04] text-[#d0c5af] hover:bg-white/[0.08] hover:border-[#d4af37]/40 border-white/10'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                          <span>{tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Range Slider */}
                <div className="space-y-2 bg-white/[0.035] backdrop-blur-md p-4 border border-white/10">
                  <div className="flex items-center justify-between">
                    <label className="text-xs uppercase tracking-wider text-[#d0c5af] font-semibold">
                      Max Price Range
                    </label>
                    <span className="font-mono font-semibold text-[#d4af37] bg-white/[0.05] px-2 py-0.5 border border-[#d4af37]/40">
                      {formatPrice(filters.maxPrice)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, maxPrice: parseFloat(e.target.value) }))
                    }
                    className="w-full accent-[#d4af37] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#a8a192] font-mono">
                    <span>{formatPrice(5)}</span>
                    <span>{formatPrice(100)}</span>
                    <span>{formatPrice(250)}</span>
                    <span>{formatPrice(500)}+</span>
                  </div>
                </div>

                {/* Minimum Rating */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold block">
                    Customer Rating
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 4, 4.5, 4.8].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setFilters((prev) => ({ ...prev, minRating: rating }))}
                        className={`py-2 text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer border backdrop-blur-md ${
                          filters.minRating === rating
                            ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-sm'
                            : 'bg-white/[0.04] text-[#d0c5af] border-white/10 hover:border-[#d4af37]/40 hover:bg-white/[0.08]'
                        }`}
                      >
                        {rating === 0 ? (
                          'Any'
                        ) : (
                          <>
                            <span>{rating}+</span>
                            <Star className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* In-Stock Toggle */}
                <div className="flex items-center justify-between p-3.5 bg-white/[0.035] backdrop-blur-md border border-white/10">
                  <div>
                    <span className="font-semibold text-[#FAF7F2] text-xs uppercase tracking-wider block">
                      In Stock Only
                    </span>
                    <span className="text-[10px] text-[#a8a192]">Hide sold out or pre-order items</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
                    }
                    className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                  />
                </div>
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-5 border-t border-white/10 bg-white/[0.02] flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-3 border border-white/10 hover:border-[#d4af37] text-[#a8a192] hover:text-[#d4af37] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer flex items-center gap-1.5 bg-white/[0.03] backdrop-blur-md"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="flex-1 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3 text-xs uppercase tracking-widest transition-all cursor-pointer text-center shadow-lg"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
