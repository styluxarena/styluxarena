import React, { useRef, useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { Product, ProductCategory } from '../types';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

interface CategoryMarqueeRowProps {
  category: {
    id: ProductCategory;
    label: string;
    countText: string;
  };
  items: Product[];
  isDarkBand: boolean;
  onSeeAll: (catId: ProductCategory) => void;
}

export const CategoryMarqueeRow: React.FC<CategoryMarqueeRowProps> = ({
  category,
  items,
  isDarkBand,
  onSeeAll,
}) => {
  const {
    theme,
    formatPrice,
    addToCart,
    selectedProduct,
    setSelectedProduct,
  } = useShop();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isManualStepping, setIsManualStepping] = useState(false);
  const stepTimerRef = useRef<number | null>(null);

  const isSelectedHere = Boolean(selectedProduct && selectedProduct.category === category.id);
  const shouldPause = isHovered || isTouching || isFocused || isSelectedHere || isManualStepping;

  // Ensure enough cards in Group A to fill ultra-wide screens before seamless duplicate wrap
  let baseRowItems = [...items];
  while (baseRowItems.length > 0 && baseRowItems.length < 7) {
    baseRowItems = [...baseRowItems, ...items];
  }

  // Gentle, calm continuous auto-scroll using native scrollLeft (compatible with manual horizontal scroll)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || baseRowItems.length === 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number;
    let lastTime = performance.now();
    let subPixelAcc = 0;

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (!shouldPause && el) {
        // Relaxed pace (~0.32px per 16.67ms frame ≈ 19px/sec)
        subPixelAcc += (dt / 16.67) * 0.32;
        if (subPixelAcc >= 1) {
          const step = Math.floor(subPixelAcc);
          subPixelAcc -= step;
          el.scrollLeft += step;

          const halfWidth = el.scrollWidth / 2;
          if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldPause, baseRowItems.length]);

  // Clean up manual step timer
  useEffect(() => {
    return () => {
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
    };
  }, []);

  const handleManualScroll = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;

    setIsManualStepping(true);
    if (stepTimerRef.current) clearTimeout(stepTimerRef.current);

    const halfWidth = el.scrollWidth / 2;
    if (direction === -1 && el.scrollLeft <= 20 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
    } else if (direction === 1 && halfWidth > 0 && el.scrollLeft >= halfWidth - 20) {
      el.scrollLeft -= halfWidth;
    }

    el.scrollBy({ left: direction * 380, behavior: 'smooth' });

    stepTimerRef.current = window.setTimeout(() => {
      setIsManualStepping(false);
    }, 650);
  };

  const renderCard = (product: Product, keySuffix: string) => {
    const discountPct =
      product.originalPrice && product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
      <article
        key={`${product.id}${keySuffix}`}
        tabIndex={0}
        onClick={() => setSelectedProduct(product)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedProduct(product);
          }
        }}
        className={`w-[168px] sm:w-[196px] lg:w-[214px] shrink-0 rounded-2xl p-2.5 sm:p-3 border flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
          theme === 'light'
            ? 'bg-white border-black/10 hover:border-[#d4af37] shadow-sm text-[#17161a]'
            : 'bg-[#16161f]/90 border-white/10 hover:border-[#d4af37]/60 shadow-md text-white'
        }`}
      >
        <div>
          <div className="relative aspect-square rounded-xl overflow-hidden bg-black/15 mb-2.5">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              draggable={false}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Circular Quick-Add '+' Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              aria-label={`Add ${product.name} to bag`}
              title="Add to Bag"
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#121216]/85 hover:bg-[#d4af37] text-white hover:text-[#121216] border border-white/15 flex items-center justify-center shadow-md transition-colors cursor-pointer active:scale-90"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          <h4 className="font-body text-xs sm:text-[13px] font-medium line-clamp-2 leading-snug group-hover:text-[#d4af37] transition-colors min-h-[2.3rem]">
            {product.name}
          </h4>
        </div>

        <div className="pt-2 space-y-0.5">
          <div className="font-mono text-sm sm:text-base font-bold text-[#d4af37]">
            {formatPrice(product.price)}
          </div>
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="flex items-center gap-1.5">
              <span
                className={`font-mono text-[10px] line-through ${
                  theme === 'light' ? 'text-black/40' : 'text-white/40'
                }`}
              >
                {formatPrice(product.originalPrice)}
              </span>
              {discountPct > 0 && (
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-500 font-mono text-[10px] font-bold">
                  -{discountPct}%
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      className={`rounded-3xl p-4 sm:p-6 border overflow-hidden transition-colors ${
        isDarkBand
          ? theme === 'light'
            ? 'bg-[#1f1f26] border-black/15 text-white'
            : 'liquid-glass border-white/15'
          : 'liquid-glass border-white/15'
      }`}
    >
      {/* Category Strip Header */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h4
            className={`font-headline text-lg sm:text-2xl font-bold truncate ${
              isDarkBand && theme === 'light' ? 'text-white' : ''
            }`}
          >
            {category.label}
          </h4>
          <p
            className={`text-[11px] sm:text-xs truncate ${
              isDarkBand && theme === 'light'
                ? 'text-white/65'
                : theme === 'light'
                ? 'text-black/60'
                : 'text-white/60'
            }`}
          >
            {category.countText}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSeeAll(category.id)}
          className={`group/seeall shrink-0 inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full font-bold text-[11px] uppercase tracking-wider cursor-pointer active:scale-95 liquid-frosted-neon-btn ${
            isDarkBand && theme === 'light'
              ? 'liquid-frosted-neon-btn--dark text-white'
              : theme === 'light'
              ? 'text-[#121216]'
              : 'text-white'
          }`}
        >
          <span className="relative z-10">See All</span>
          <span className="relative z-10 grid w-6 h-6 sm:w-7 sm:h-7 place-items-center rounded-full bg-[#d4af37] group-hover/seeall:bg-[#e5c158] text-[#121216] shadow-[0_2px_10px_rgba(212,175,55,0.45)] transition-all duration-200 group-hover/seeall:translate-x-0.5">
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        </button>
      </div>

      {/* Horizontally Scrollable Row + Edge Nav Arrows + Gentle Auto-Scroll */}
      <div
        className="relative group/row"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsTouching(true)}
        onTouchEnd={() => setIsTouching(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        {/* Left Edge Nav Button */}
        <button
          type="button"
          onClick={() => handleManualScroll(-1)}
          aria-label={`Scroll ${category.label} left`}
          className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#121216]/85 hover:bg-[#d4af37] text-white hover:text-[#121216] border border-white/20 backdrop-blur-md shadow-xl flex items-center justify-center transition-all cursor-pointer active:scale-90 opacity-90 sm:opacity-0 sm:group-hover/row:opacity-100"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          className="overflow-x-auto no-scrollbar py-1 -mx-1 px-1"
        >
          <div className="flex w-max">
            <div className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
              {baseRowItems.map((product, i) => renderCard(product, `-a-${i}`))}
            </div>
            <div className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4" aria-hidden="true">
              {baseRowItems.map((product, i) => renderCard(product, `-b-${i}`))}
            </div>
          </div>
        </div>

        {/* Right Edge Nav Button */}
        <button
          type="button"
          onClick={() => handleManualScroll(1)}
          aria-label={`Scroll ${category.label} right`}
          className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#121216]/85 hover:bg-[#d4af37] text-white hover:text-[#121216] border border-white/20 backdrop-blur-md shadow-xl flex items-center justify-center transition-all cursor-pointer active:scale-90 opacity-90 sm:opacity-0 sm:group-hover/row:opacity-100"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
