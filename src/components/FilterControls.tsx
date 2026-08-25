import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES_META } from '../data/products';
import {
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  Star,
  Check,
} from 'lucide-react';

export const FilterControls: React.FC = () => {
  const { filters, setFilters, resetFilters, filteredProducts, products, formatPrice } = useShop();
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
    <div className="bg-white border-b border-slate-200 py-2.5 text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Category Title & Item Count */}
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {activeCategoryMeta.label}
              </h2>
              <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold border border-slate-200">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {filters.searchQuery ? `Searching for "${filters.searchQuery}"` : activeCategoryMeta.description}
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-indigo-600" />
              <label htmlFor="sort-select" className="text-slate-500 font-semibold">Sort:</label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-transparent text-slate-900 font-semibold focus:outline-none cursor-pointer pr-1"
              >
                <option value="featured">Featured & Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>

            {/* In-Stock Toggle */}
            <button
              onClick={() => setFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly }))}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                filters.inStockOnly
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              id="in-stock-toggle-btn"
            >
              <div
                className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                  filters.inStockOnly
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : 'border-slate-400 bg-white'
                }`}
              >
                {filters.inStockOnly && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span>In Stock</span>
            </button>

            {/* Advanced Filters Expand Button */}
            <button
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                isFilterPanelOpen || filters.minPrice > 0 || filters.maxPrice < 50 || filters.minRating > 0
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              id="filter-panel-toggle-btn"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              <span>Filters</span>
              {(filters.minPrice > 0 || filters.maxPrice < 50 || filters.minRating > 0) && (
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              )}
            </button>

            {/* Reset Filters */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                title="Reset all filters"
                id="reset-filters-btn"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}

          </div>
        </div>

        {/* Collapsible Filter Panel */}
        {isFilterPanelOpen && (
          <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-3.5 rounded border border-slate-200">
            
            {/* Price Range */}
            <div>
              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Price Cap: {formatPrice(filters.maxPrice)}
              </div>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
                  }
                  className="w-full accent-indigo-600 bg-slate-200 h-1.5 rounded cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5 text-xs">
                  {[5, 10, 15, 25, 50].map((cap) => (
                    <button
                      key={cap}
                      onClick={() => setFilters((prev) => ({ ...prev, maxPrice: cap }))}
                      className={`px-2 py-0.5 rounded border text-[10px] font-semibold ${
                        filters.maxPrice === cap
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      ≤{formatPrice(cap)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Minimum Rating */}
            <div>
              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Minimum Rating
              </div>
              <div className="flex items-center gap-1.5">
                {[0, 4, 4.5, 4.8].map((ratingVal) => (
                  <button
                    key={ratingVal}
                    onClick={() => setFilters((prev) => ({ ...prev, minRating: ratingVal }))}
                    className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold border transition-colors ${
                      filters.minRating === ratingVal
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Star className={`w-3 h-3 ${filters.minRating === ratingVal ? 'fill-white' : 'fill-amber-400 text-amber-400'}`} />
                    <span>{ratingVal === 0 ? 'All' : `${ratingVal}+`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active Filters Summary */}
            <div className="flex flex-col justify-between">
              <div className="text-xs text-slate-600">
                Displaying <strong className="text-indigo-600 font-bold">{filteredProducts.length}</strong> of {products.length} catalog items.
              </div>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={resetFilters}
                  className="w-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 py-1.5 rounded text-xs font-semibold transition-colors"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsFilterPanelOpen(false)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 rounded text-xs transition-colors"
                >
                  Done
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
