import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  Star,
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
    <div id="catalog-products-section" className="bg-white border-b border-pink-200 py-4 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5">
          
          {/* Category Title & Item Count */}
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight uppercase">
                {activeCategoryMeta.label}
              </h2>
              <span className="text-xs bg-pink-100 text-pink-700 border border-pink-300 px-2.5 py-0.5 rounded-full font-mono font-bold">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {filters.searchQuery ? `Search results for "${filters.searchQuery}"` : activeCategoryMeta.description}
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-pink-50 border border-pink-200 px-3 py-1.5 rounded-xl text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-pink-600" />
              <label htmlFor="sort-select" className="text-slate-600 font-bold">Sort:</label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Featured & Bestsellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isFilterPanelOpen || hasActiveFilters
                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                  : 'bg-pink-50 hover:bg-pink-100 text-slate-700 border border-pink-200'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-yellow-300 ml-0.5 animate-pulse" />
              )}
            </button>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:text-pink-600 hover:bg-pink-50 transition-colors cursor-pointer border border-pink-200"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3 text-pink-500" />
                <span>Reset</span>
              </button>
            )}

          </div>

        </div>

        {/* Expandable Advanced Filter Panel */}
        {isFilterPanelOpen && (
          <div className="mt-4 pt-4 border-t border-pink-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 animate-in slide-in-from-top-2 duration-150 text-xs">
            
            {/* Price Filter */}
            <div className="space-y-1.5 bg-pink-50/60 p-3 rounded-2xl border border-pink-200">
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
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>$5</span>
                <span>$250</span>
                <span>$500+</span>
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="space-y-1.5 bg-pink-50/60 p-3 rounded-2xl border border-pink-200">
              <label className="font-bold text-slate-800 block">Minimum Rating</label>
              <div className="flex gap-1">
                {[0, 4, 4.5, 4.8].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setFilters((prev) => ({ ...prev, minRating: rating }))}
                    className={`flex-1 py-1 rounded-lg text-xs font-bold flex items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                      filters.minRating === rating
                        ? 'bg-pink-600 text-white shadow-sm'
                        : 'bg-white text-slate-600 hover:text-pink-600 border border-pink-200'
                    }`}
                  >
                    {rating === 0 ? (
                      'All'
                    ) : (
                      <>
                        <span>{rating}</span>
                        <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* In-Stock Toggle */}
            <div className="space-y-1.5 bg-pink-50/60 p-3 rounded-2xl border border-pink-200 flex flex-col justify-between">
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
                <span className="text-xs font-semibold text-slate-700">In Stock Items Only</span>
              </label>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button
                onClick={resetFilters}
                className="w-full py-2.5 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-pink-300 shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5 text-pink-600" />
                <span>Reset All Filters</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
