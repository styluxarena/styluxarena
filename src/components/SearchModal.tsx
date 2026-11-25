import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { ProductCategory, Product } from '../types';
import {
  modalVariants,
  backdropVariants,
  buttonTapPreset,
  pillTapPreset,
} from '../utils/motion';
import {
  Search,
  X,
  ArrowRight,
  Sparkles,
  Crown,
  Gem,
  Flame,
  Shirt,
  Briefcase,
  Droplets,
} from 'lucide-react';

const SUBSTANTIVE_CATEGORIES: { id: ProductCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All Items', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'wigs', label: 'Luxury Wigs', icon: <Crown className="w-3.5 h-3.5" /> },
  { id: 'jewelry', label: 'Jewelry', icon: <Gem className="w-3.5 h-3.5" /> },
  { id: 'perfume', label: 'Perfumes', icon: <Flame className="w-3.5 h-3.5" /> },
  { id: 'clothing', label: 'Clothing', icon: <Shirt className="w-3.5 h-3.5" /> },
  { id: 'handbags', label: 'Handbags', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { id: 'bodycream', label: 'Body Creams', icon: <Droplets className="w-3.5 h-3.5" /> },
];

const TRENDING_SEARCHES = [
  'Bone Straight HD Wig',
  '18k Gold Tennis Chain',
  'Glueless Bob',
  'Oud Fragrance',
  'Silk Evening Gown',
  'Shea Butter',
];

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    products,
    formatPrice,
    setSelectedProduct,
    setSearchQuery,
    setCategory,
  } = useShop();

  const [localQuery, setLocalQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<ProductCategory>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setLocalQuery('');
      setSelectedCat('all');
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isSearchOpen]);

  const searchResults = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (selectedCat !== 'all' && p.category !== selectedCat) return false;
      if (!q) return true;
      const matchName = p.name.toLowerCase().includes(q);
      const matchTagline = p.tagline?.toLowerCase().includes(q);
      const matchDesc = p.description?.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchSub = (p.subCategory || '').toLowerCase().includes(q);
      const matchTags = p.tags.some((t) => t.toLowerCase().includes(q));
      return matchName || matchTagline || matchDesc || matchCategory || matchSub || matchTags;
    });
  }, [products, localQuery, selectedCat]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsSearchOpen(false);
  };

  const handleViewAllInStore = () => {
    setSearchQuery(localQuery.trim());
    setCategory(selectedCat);
    setIsSearchOpen(false);
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrendingClick = (term: string) => {
    setLocalQuery(term);
    inputRef.current?.focus();
  };

  if (!isSearchOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4"
        role="dialog"
        aria-modal="true"
        aria-label="Search catalog products"
      >
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setIsSearchOpen(false)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Card */}
        <motion.div
          ref={containerRef}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="theme-dark relative w-full max-w-2xl bg-[#141418]/90 backdrop-blur-2xl text-[#FAF7F2] shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-white/20 overflow-hidden flex flex-col max-h-[85vh] z-10"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-white/[0.02]">
            <Search className="w-5 h-5 text-[#d4af37] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleViewAllInStore();
                }
              }}
              placeholder="Search wigs, jewelry, clothing, perfumes, bags..."
              className="w-full bg-transparent text-sm sm:text-base font-light text-[#FAF7F2] placeholder:text-[#a8a192]/60 focus:outline-none"
              aria-label="Search all products"
            />
            {localQuery && (
              <button
                type="button"
                onClick={() => {
                  setLocalQuery('');
                  inputRef.current?.focus();
                }}
                className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                aria-label="Clear search input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-[#a8a192] bg-white/[0.04] px-2 py-1 border border-white/10 shrink-0">
              <span>ESC</span>
            </div>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="p-1.5 text-[#a8a192] hover:text-[#FAF7F2] sm:hidden cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Substantive Category Pills Filter */}
          <div className="px-5 py-3 border-b border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar bg-white/[0.015]">
            {SUBSTANTIVE_CATEGORIES.map((cat) => {
              const isActive = selectedCat === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs uppercase tracking-wider font-semibold whitespace-nowrap transition-all cursor-pointer border backdrop-blur-md ${
                    isActive
                      ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-sm'
                      : 'bg-white/[0.04] text-[#a8a192] hover:text-[#FAF7F2] hover:bg-white/[0.08] border-white/10'
                  }`}
                >
                  <span className={isActive ? 'text-[#121216]' : 'text-[#d4af37]'}>{cat.icon}</span>
                  <span>{cat.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Results Area */}
          <div className="overflow-y-auto p-5 space-y-4 flex-1 bg-white/[0.01]">
            {!localQuery.trim() && (
              <div className="space-y-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Popular Curations</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_SEARCHES.map((term) => (
                      <motion.button
                        key={term}
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleTrendingClick(term)}
                        className="px-3 py-1.5 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#d4af37]/40 border border-white/10 text-xs text-[#d0c5af] hover:text-[#FAF7F2] transition-all cursor-pointer uppercase tracking-wider font-light backdrop-blur-sm"
                      >
                        {term}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#a8a192] font-semibold mb-3">
                    Featured Collection Highlights
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {products.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => handleSelectProduct(p)}
                        className="p-2.5 bg-white/[0.035] hover:bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-[#d4af37]/50 flex items-center gap-3 cursor-pointer group transition-all"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 object-cover bg-[#1e1e24] shrink-0 border border-white/10"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-headline text-xs text-[#FAF7F2] truncate group-hover:text-[#d4af37] transition-colors font-normal">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#d4af37] font-semibold mt-0.5">
                            {formatPrice(p.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {localQuery.trim() && searchResults.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-widest text-[#a8a192] font-semibold mb-2">
                  {searchResults.length} {searchResults.length === 1 ? 'Match' : 'Matches'} Found
                </div>
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectProduct(product)}
                    className="p-3 bg-white/[0.035] hover:bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-[#d4af37]/50 flex items-center justify-between gap-3 cursor-pointer group transition-all shadow-sm"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-14 h-14 object-cover bg-[#1e1e24] shrink-0 border border-white/10"
                      />
                      <div className="min-w-0">
                        <span className="text-[9px] uppercase tracking-wider text-[#d4af37] font-semibold block">
                          {product.category}
                        </span>
                        <h4 className="font-headline text-xs sm:text-sm text-[#FAF7F2] truncate group-hover:text-[#d4af37] transition-colors font-normal">
                          {product.name}
                        </h4>
                        <p className="text-[11px] text-[#a8a192] truncate font-light mt-0.5">
                          {product.tagline}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-semibold text-[#d4af37]">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {localQuery.trim() && searchResults.length === 0 && (
              <div className="p-8 text-center space-y-2">
                <p className="font-headline text-base text-[#FAF7F2] font-normal">
                  No matching pieces found for &ldquo;{localQuery}&rdquo;
                </p>
                <p className="text-xs text-[#a8a192] font-light">
                  Try adjusting keywords or selecting another department category.
                </p>
              </div>
            )}
          </div>

          {/* Footer Action */}
          {localQuery.trim() && (
            <div className="p-4 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
              <span className="text-xs text-[#a8a192] font-light">
                Press <kbd className="font-mono text-[#FAF7F2] bg-white/[0.04] px-1.5 py-0.5 border border-white/10">Enter</kbd> to view full results
              </span>
              <motion.button
                type="button"
                {...buttonTapPreset}
                onClick={handleViewAllInStore}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer shadow-md"
              >
                <span>View All In Catalog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
