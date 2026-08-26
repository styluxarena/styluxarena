import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  Star,
  Check,
  Sparkles,
} from 'lucide-react';

export const FilterControls: React.FC = () => {
  const { filters, setFilters, resetFilters, filteredProducts, formatPrice } = useShop();
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  const activeCategoryMeta = CATEGORIES_META.find((c) => c.id === filters.category) || CATEGORIES_META[0];

  const hasActiveFilters =
    filters.category !== 'all' ||
    filters.searchQuery !== '' ||
    filters.minPrice > 0 ||
    filters.maxPrice < 500 ||
    filters.minRating > 0 ||
    filters.inStockOnly ||
    filters.sortBy !== 'featured';

  return (
    <div id="catalog-products-section" className="bg-white border-b border-pink-200 py-3.5 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Category Title & Item Count */}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight font-serif-lux">
                {activeCategoryMeta.label}
              </h2>
              <span className="text-xs bg-pink-100 text-pink-700 px-2.5 py-0.5 rounded-full font-bold border border-pink-200">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {filters.searchQuery ? `Searching for "${filters.searchQuery}"` : activeCategoryMeta.description}
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-pink-50/70 border border-pink-200 px-3 py-1.5 rounded-xl text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-pink-600" />
              <label htmlFor="sort-select" className="text-slate-600 font-semibold">Sort:</label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Featured & Bestsellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isFilterPanelOpen || hasActiveFilters
                  ? 'bg-pink-600 text-white shadow-md'
                  : 'bg-pink-50/70 hover:bg-pink-100 text-slate-700 border border-pink-200'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-amber-300 ml-0.5" />
              )}
            </button>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer border border-rose-200"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}

          </div>

        </div>

        {/* Expandable Advanced Filter Panel */}
        {isFilterPanelOpen && (
          <div className="mt-4 pt-4 border-t border-pink-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in slide-in-from-top-2 duration-150 text-xs">
            
            {/* Price Filter */}
            <div className="space-y-1.5 bg-pink-50/50 p-3 rounded-xl border border-pink-200/80">
              <label className="font-bold text-slate-800 block">
                Max Price: {formatPrice(filters.maxPrice)}
              </label>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, maxPrice: parseFloat(e.target.value) }))
                }
                className="w-full accent-pink-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>$5</span>
                <span>$250</span>
                <span>$500+</span>
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="space-y-1.5 bg-pink-50/50 p-3 rounded-xl border border-pink-200/80">
              <label className="font-bold text-slate-800 block">Customer Rating</label>
              <div className="flex gap-1">
                {[0, 4, 4.5, 4.8].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setFilters((prev) => ({ ...prev, minRating: rating }))}
                    className={`flex-1 py-1 rounded-lg text-xs font-semibold flex items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                      filters.minRating === rating
                        ? 'bg-pink-600 text-white font-bold'
                        : 'bg-white text-slate-700 hover:bg-pink-100 border border-pink-200'
                    }`}
                  >
                    {rating === 0 ? (
                      'All'
                    ) : (
                      <>
                        <span>{rating}</span>
                        <Star className="w-2.5 h-2.5 fill-current" />
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="space-y-1.5 bg-pink-50/50 p-3 rounded-xl border border-pink-200/80 flex flex-col justify-between">
              <label className="font-bold text-slate-800 block">Availability</label>
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
                  }
                  className="rounded border-pink-300 text-pink-600 focus:ring-pink-500 w-4 h-4 cursor-pointer accent-pink-600"
                />
                <span className="text-xs text-slate-700 font-medium">In-Stock Only (Immediate Dispatch)</span>
              </label>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="w-full py-2 bg-pink-100 hover:bg-pink-200 text-pink-800 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-pink-300"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
