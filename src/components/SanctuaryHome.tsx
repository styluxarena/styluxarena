import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { BEAUTY_SERVICES } from '../data/services';
import { CATEGORIES_META } from '../data/products';
import { HOMEPAGE_PREVIEW_ITEMS } from '../data/portfolio';
import { HeroCurvedGallery } from './HeroCurvedGallery';
import { TestimonialsLoop } from './TestimonialsLoop';
import { LocationSection } from './LocationSection';
import { CategoryMarqueeRow } from './CategoryMarqueeRow';
import { Product } from '../types';
import {
  Clock,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Heart,
  Scissors,
  Gem,
  CheckCircle2,
  Eye,
  Play,
  Search,
  X,
} from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

export const SanctuaryHome: React.FC = () => {
  const {
    theme,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setSelectedProduct,
    activeSanctuaryTab,
    setActiveSanctuaryTab,
    navigateTo,
    openCategoryPage,
    heroConfig,
    products,
  } = useShop();

  const [serviceCategory, setServiceCategory] = useState<string>('All');
  const [serviceQuery, setServiceQuery] = useState('');
  const [boutiqueQuery, setBoutiqueQuery] = useState('');
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const titleTextRef = useRef<HTMLSpanElement>(null);
  const tabViewportRef = useRef<HTMLDivElement>(null);
  const [brandFontSize, setBrandFontSize] = useState<number | null>(null);
  const [isBrandFillReady, setIsBrandFillReady] = useState(false);
  const [isBookBtnActive, setIsBookBtnActive] = useState(false);

  const handleSelectSanctuaryTab = (tab: 'salon' | 'boutique') => {
    setActiveSanctuaryTab(tab);
    requestAnimationFrame(() => {
      tabViewportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };
  const [brandSweep, setBrandSweep] = useState<{ phase: 'enter' | 'exit'; cycle: number }>({
    phase: 'enter',
    cycle: 0,
  });

  const fitBrandTitle = () => {
    const container = titleContainerRef.current;
    const textEl = titleTextRef.current;
    if (!container || !textEl) return;

    const targetWidth = container.clientWidth;
    if (targetWidth <= 0) return;

    const currentSize = parseFloat(window.getComputedStyle(textEl).fontSize) || 64;
    const textWidth = textEl.getBoundingClientRect().width;
    // Inline logo (0.86em) + gap (0.24em) scale proportionally with brandFontSize
    const logoPlusGap = currentSize * (0.86 + 0.24);
    const currentRowWidth = logoPlusGap + textWidth;

    if (currentRowWidth > 0) {
      const nextSize = Math.max(20, Math.min(200, currentSize * (targetWidth / currentRowWidth)));
      setBrandFontSize((prev) => (prev !== null && Math.abs(prev - nextSize) < 0.4 ? prev : nextSize));
    }
  };

  useLayoutEffect(() => {
    fitBrandTitle();
  }, []);

  useEffect(() => {
    const container = titleContainerRef.current;
    if (!container) return;

    let cancelled = false;
    const observer = new ResizeObserver(() => {
      if (!cancelled) fitBrandTitle();
    });
    observer.observe(container);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) fitBrandTitle();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  // Begin the STYLUX ARENA left-to-right fill reveal only after the page & fonts have finished loading
  useEffect(() => {
    let cancelled = false;
    let delayTimer: number | null = null;

    const triggerFill = () => {
      const fontsReady =
        typeof document !== 'undefined' && document.fonts?.ready
          ? document.fonts.ready
          : Promise.resolve();

      fontsReady.then(() => {
        if (cancelled) return;
        delayTimer = window.setTimeout(() => {
          if (!cancelled) setIsBrandFillReady(true);
        }, 450);
      });
    };

    if (typeof document !== 'undefined' && document.readyState === 'complete') {
      triggerFill();
    } else if (typeof window !== 'undefined') {
      window.addEventListener('load', triggerFill, { once: true });
    }

    return () => {
      cancelled = true;
      if (delayTimer !== null) clearTimeout(delayTimer);
      if (typeof window !== 'undefined') {
        window.removeEventListener('load', triggerFill);
      }
    };
  }, []);

  // Continuous 4s interval loop: fill enters left-to-right (S -> A), then exits left-to-right (S -> A), and re-enters
  useEffect(() => {
    if (!isBrandFillReady) return;

    const intervalId = window.setInterval(() => {
      setBrandSweep((prev) =>
        prev.phase === 'enter'
          ? { phase: 'exit', cycle: prev.cycle }
          : { phase: 'enter', cycle: prev.cycle + 1 }
      );
    }, 4000);

    return () => clearInterval(intervalId);
  }, [isBrandFillReady]);

  const serviceCategories = ['All', 'Hair Install', 'Customization', 'Styling', 'Lashes & Makeup'];

  const filteredServices = BEAUTY_SERVICES.filter((s) => {
    const matchesCat =
      serviceCategory === 'All' || s.category.toLowerCase() === serviceCategory.toLowerCase();
    const q = serviceQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const filteredProducts = products.filter((p) => {
    const q = boutiqueQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      (p.subCategory || '').toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q))
    );
  });

  const renderProductCard = (product: Product, visibilityClass = 'flex') => {
    const wishlisted = isInWishlist(product.id);
    const discountPct =
      product.originalPrice && product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
      <article
        key={product.id}
        onClick={() => setSelectedProduct(product)}
        className={`liquid-glass rounded-3xl p-3 sm:p-4 flex-col justify-between group cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${visibilityClass}`}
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
            <h4 className="font-headline text-xs sm:text-sm md:text-base font-bold line-clamp-1 group-hover:text-[#d4af37] transition-colors">
              {product.name}
            </h4>
            <p
              className={`text-[11px] line-clamp-2 ${
                theme === 'light' ? 'text-black/60' : 'text-white/60'
              }`}
            >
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
              <span
                className={`font-mono text-[10px] line-through ${
                  theme === 'light' ? 'text-black/40' : 'text-white/40'
                }`}
              >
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
  };

  const renderBoutiqueShowcase = () => (
    <div id="sanctuary-boutique" className="space-y-8">
      {/* Boutique Header & Instant Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight">
            Jewelry, Watches, Wigs &amp; Clothes
          </h3>
          <p className={`text-sm max-w-xl ${theme === 'light' ? 'text-black/65' : 'text-white/65'}`}>
            Scroll any row horizontally, use the arrows, or tap <strong>See All</strong> to explore the full collection.
          </p>
        </div>

        {/* Quick Boutique Search Bar */}
        <label
          className={`flex items-center gap-2.5 h-11 px-4 rounded-full border w-full lg:w-80 transition-colors ${
            theme === 'light'
              ? 'border-black/15 bg-white/80 text-[#17161a]'
              : 'border-white/15 bg-white/[0.06] text-white'
          }`}
        >
          <Search className="w-4 h-4 text-[#d4af37] shrink-0" />
          <input
            type="text"
            value={boutiqueQuery}
            onChange={(e) => setBoutiqueQuery(e.target.value)}
            placeholder="Find earrings, watches, dresses, wigs..."
            className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:opacity-50"
          />
          {boutiqueQuery && (
            <button
              type="button"
              onClick={() => setBoutiqueQuery('')}
              className="opacity-60 hover:opacity-100 cursor-pointer"
              aria-label="Clear boutique search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </label>
      </div>

      {boutiqueQuery.trim() ? (
        filteredProducts.length === 0 ? (
          <div className="liquid-glass rounded-3xl p-8 text-center space-y-3">
            <p className="text-sm opacity-75">No products matched "{boutiqueQuery}".</p>
            <button
              type="button"
              onClick={() => setBoutiqueQuery('')}
              className="px-5 py-2 rounded-full bg-[#d4af37] text-[#121216] text-xs font-bold uppercase cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product) => renderProductCard(product))}
          </div>
        )
      ) : (
        <div className="space-y-8">
          {CATEGORIES_META.filter((c) => c.id !== 'all').map((cat, catIndex) => {
            const catItems = products.filter((p) => p.category === cat.id);
            if (catItems.length === 0) return null;
            return (
              <CategoryMarqueeRow
                key={cat.id}
                category={{ id: cat.id, label: cat.label, countText: cat.countText }}
                items={catItems}
                isDarkBand={catIndex % 2 === 1}
                onSeeAll={openCategoryPage}
              />
            );
          })}
        </div>
      )}
    </div>
  );

  const getWhatsAppServiceLink = (
    serviceTitle: string,
    priceUSD: number,
    duration: number
  ) => {
    const formattedTotal = formatPrice(priceUSD);
    const text = `Hello Stylux Arena! I would like to book a session for *${serviceTitle}* (${formattedTotal}, ${duration} mins). Please let me know your next available time.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full pb-24">
      {/* =====================================================================
          1. BOLD EDITORIAL HERO: CONTINUOUS CURVED GALLERY BACKGROUND + OVERLAY + CENTERED HERO COPY
         ===================================================================== */}
      <section
        id="hero"
        aria-label="Stylux Arena Hero"
        className="relative -mt-20 h-[310px] sm:h-[385px] lg:h-[460px] xl:h-[500px] overflow-hidden border-b border-[#d4af37]/20"
        style={{
          background:
            'radial-gradient(ellipse 88% 58% at 50% 22%, rgba(212, 175, 55, 0.17) 0%, rgba(249, 241, 212, 0.36) 40%, rgba(255, 255, 255, 0) 76%), radial-gradient(ellipse 75% 52% at 80% 68%, rgba(212, 175, 55, 0.15) 0%, rgba(255, 255, 255, 0) 74%), linear-gradient(180deg, #ffffff 0%, #fcf8ea 34%, #f7eccb 62%, #fcf9ef 86%, #ffffff 100%)',
        }}
      >
        {/* Background Layer: Continuous Symmetric Curved Scrolling Gallery */}
        <div className="absolute inset-0 z-0">
          <HeroCurvedGallery
            className="h-full"
            onCardClick={() => navigateTo('portfolio')}
          />
        </div>

        {/* Bottom-Focused Cinematic Vignette (keeps top & middle photos completely clear while giving crisp contrast to lower text) */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(180deg, rgba(12, 12, 16, 0) 0%, rgba(12, 12, 16, 0) 36%, rgba(12, 12, 16, 0.28) 56%, rgba(12, 12, 16, 0.68) 78%, rgba(12, 12, 16, 0.86) 100%)',
          }}
        />

        {/* Foreground Content Layer: Top STYLUX ARENA + Lower-Centered Hero Copy & CTAs */}
        <div className="pointer-events-none relative z-20 h-full w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 lg:pt-5 xl:pt-6 pb-4 sm:pb-6 lg:pb-7 flex flex-col justify-between">
          {/* Top of Hero: Inline Borderless Logo + High-Contrast Serif STYLUX ARENA with Left-to-Right Fill Animation */}
          <div className="w-full shrink-0 select-none">
            <div
              ref={titleContainerRef}
              style={
                brandFontSize
                  ? { gap: `${(brandFontSize * 0.24).toFixed(2)}px` }
                  : undefined
              }
              className="w-full flex items-center justify-between gap-2 sm:gap-5"
            >
              <img
                src="/stylux-logo.png"
                alt="Stylux Arena Logo"
                style={
                  brandFontSize
                    ? {
                        width: `${(brandFontSize * 0.86).toFixed(2)}px`,
                        height: `${(brandFontSize * 0.86).toFixed(2)}px`,
                      }
                    : undefined
                }
                className="w-[7vw] h-[7vw] shrink-0 object-contain"
              />

              <div className="relative inline-block">
                {/* Base Outline Layer (immediately visible on load, no fill) */}
                <span
                  ref={titleTextRef}
                  aria-hidden="true"
                  style={brandFontSize ? { fontSize: `${brandFontSize}px` } : undefined}
                  className="block font-luxury-serif font-black uppercase tracking-[0.12em] leading-[0.95] text-[7.8vw] whitespace-nowrap text-transparent [-webkit-text-stroke:1.2px_#b88a14] sm:[-webkit-text-stroke:1.75px_#b88a14]"
                >
                  STYLUX ARENA
                </span>

                {/* Animated Left-to-Right Fill Reveal Layer (continuous 4s enter/exit loop from S across to A) */}
                <motion.span
                  key={brandSweep.cycle}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{
                    clipPath: !isBrandFillReady
                      ? 'inset(0 100% 0 0)'
                      : brandSweep.phase === 'enter'
                      ? 'inset(0 0% 0 0)'
                      : 'inset(0 0% 0 100%)',
                  }}
                  transition={{ duration: 2.8, ease: [0.32, 0.08, 0.24, 1] }}
                  style={brandFontSize ? { fontSize: `${brandFontSize}px` } : undefined}
                  className="absolute inset-0 block font-luxury-serif font-black uppercase tracking-[0.12em] leading-[0.95] text-[7.8vw] whitespace-nowrap bg-gradient-to-b from-[#dbb63e] via-[#c99b1e] to-[#b28410] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(212,175,55,0.16)]"
                >
                  STYLUX ARENA
                </motion.span>
              </div>
            </div>
          </div>

          {/* Lower-Center of Hero: Headline, Description & Action Buttons positioned below portrait faces */}
          <div className="mt-auto flex flex-col items-center justify-end text-center px-1 sm:px-4">
            <div className="max-w-3xl mx-auto flex flex-col items-center">
              <div className="flex flex-col items-center space-y-2 sm:space-y-2.5 lg:space-y-3">
                {/* Editorial Headline (Bricolage Grotesque) */}
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.05 }}
                  className="font-headline text-[1.45rem] sm:text-[2.2rem] lg:text-[2.7rem] xl:text-[3.1rem] font-extrabold tracking-tight leading-[1.06] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.75),0_1px_3px_rgba(0,0,0,0.85)]"
                >
                  {heroConfig.titleLine1}{' '}
                  <span className="text-[#d4af37] [text-shadow:0_2px_14px_rgba(0,0,0,0.78),0_1px_3px_rgba(0,0,0,0.85)]">
                    {heroConfig.titleHighlight}
                  </span>
                </motion.h1>

                {/* Clear Everyday Description (Public Sans, crisp white ink with shadow) */}
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.14 }}
                  className="font-body text-[12px] sm:text-[13px] lg:text-[15px] text-white/95 leading-[1.4] sm:leading-relaxed max-w-[320px] sm:max-w-lg lg:max-w-xl font-normal line-clamp-2 sm:line-clamp-none [text-shadow:0_2px_12px_rgba(0,0,0,0.85),0_1px_2px_rgba(0,0,0,0.9)]"
                >
                  {heroConfig.subtitle}
                </motion.p>
              </div>

              {/* Signature Circular Arrow CTA + Transparent Glass Pills (Mobile shows only Book a Session with extra gutter) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="pointer-events-auto mt-4 sm:mt-4 lg:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
              >
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hello Stylux Arena! I would like to book a hair session.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setIsBookBtnActive(true)}
                  onMouseLeave={() => setIsBookBtnActive(false)}
                  onPointerDown={() => setIsBookBtnActive(true)}
                  onPointerCancel={() => setIsBookBtnActive(false)}
                  onClick={(e) => {
                    setIsBookBtnActive(true);
                    if (e.detail === 0 || (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches)) {
                      window.setTimeout(() => setIsBookBtnActive(false), 750);
                    }
                  }}
                  className={`group inline-flex items-center justify-between gap-2.5 sm:gap-3.5 h-[46px] sm:h-[54px] min-w-[152px] sm:min-w-[196px] rounded-full border transition-all duration-300 ${
                    isBookBtnActive
                      ? 'flex-row-reverse pl-5 sm:pl-6 pr-1.5 bg-black border-[#d4af37] shadow-[0_10px_28px_rgba(0,0,0,0.5)] -translate-y-0.5'
                      : 'flex-row pl-1.5 pr-5 sm:pr-6 bg-[#d4af37] border-[#b28410]/45 shadow-[0_10px_28px_rgba(212,175,55,0.38)]'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`grid h-8 w-8 sm:h-10 sm:w-10 place-items-center rounded-full shadow-sm transition-colors duration-300 ${
                      isBookBtnActive
                        ? 'bg-[#d4af37] text-[#121216]'
                        : 'bg-white text-[#121216]'
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.4]" />
                  </motion.span>
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`text-xs sm:text-sm font-extrabold tracking-wide whitespace-nowrap transition-colors duration-300 ${
                      isBookBtnActive
                        ? 'text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]'
                        : 'text-[#121216]'
                    }`}
                  >
                    {heroConfig.primaryCtaLabel}
                  </motion.span>
                </a>

                <button
                  type="button"
                  onClick={() => navigateTo('portfolio')}
                  className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/[0.08] backdrop-blur-md h-[46px] sm:h-[54px] min-w-[152px] sm:min-w-[196px] px-5 sm:px-6 text-xs sm:text-sm font-extrabold tracking-wide text-white hover:border-[#d4af37] hover:bg-white/[0.16] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(212,175,55,0.22),0_6px_20px_rgba(0,0,0,0.28)] transition-all cursor-pointer [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]"
                >
                  About Us
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. VARIANT D SEGMENTED MASTER SWITCHER (LIQUID GLASS SANCTUARY)
         ===================================================================== */}
      <section
        id="sanctuary-showcase"
        className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16 pt-12 pb-10"
      >
        <div className="flex flex-col items-center text-center space-y-5">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
              Life · Style · Refinement
            </span>
            <h2 className="font-headline text-2xl sm:text-4xl font-extrabold tracking-tight">
              Choose Your Experience
            </h2>
          </div>

          {/* Segmented Liquid Glass Pill Switcher */}
          <div
            role="tablist"
            aria-label="Sanctuary Sections"
            className="liquid-glass inline-grid grid-cols-2 gap-1.5 rounded-full p-1.5 shadow-2xl"
          >
            <button
              role="tab"
              aria-selected={activeSanctuaryTab === 'salon'}
              onClick={() => handleSelectSanctuaryTab('salon')}
              className={`relative flex items-center justify-center gap-2.5 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeSanctuaryTab === 'salon'
                  ? 'text-[#121216]'
                  : theme === 'light'
                  ? 'text-[#17161a]/70 hover:text-[#17161a]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {activeSanctuaryTab === 'salon' && (
                <motion.span
                  layoutId="sanctuaryMasterPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e5c158] shadow-[0_4px_20px_rgba(212,175,55,0.4)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Scissors className="w-4 h-4" />
                <span>Hairdressing</span>
              </span>
            </button>

            <button
              role="tab"
              aria-selected={activeSanctuaryTab === 'boutique'}
              onClick={() => handleSelectSanctuaryTab('boutique')}
              className={`relative flex items-center justify-center gap-2.5 px-5 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeSanctuaryTab === 'boutique'
                  ? 'text-[#121216]'
                  : theme === 'light'
                  ? 'text-[#17161a]/70 hover:text-[#17161a]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {activeSanctuaryTab === 'boutique' && (
                <motion.span
                  layoutId="sanctuaryMasterPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e5c158] shadow-[0_4px_20px_rgba(212,175,55,0.4)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Gem className="w-4 h-4" />
                <span>Boutique</span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DYNAMIC TAB VIEWPORT (HAIRDRESSING ATELIER VS CURATED BOUTIQUE)
         ===================================================================== */}
      <div ref={tabViewportRef} id="sanctuary-content" className="scroll-mt-24">
        <AnimatePresence mode="wait">
        {activeSanctuaryTab === 'salon' ? (
          <motion.div
            key="tab-salon"
            id="sanctuary-salon"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16"
          >
            {/* A. Hair Services Menu & Direct WhatsApp Booking */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight">
                      Hair Services &amp; Styling
                    </h3>
                    <p className={`text-sm max-w-xl ${theme === 'light' ? 'text-black/65' : 'text-white/65'}`}>
                      Tap any style below to book your appointment directly on WhatsApp.
                    </p>
                  </div>

                  {/* Quick Hair Search Bar */}
                  <label
                    className={`flex items-center gap-2.5 h-11 px-4 rounded-full border w-full lg:w-80 transition-colors ${
                      theme === 'light'
                        ? 'border-black/15 bg-white/80 text-[#17161a]'
                        : 'border-white/15 bg-white/[0.06] text-white'
                    }`}
                  >
                    <Search className="w-4 h-4 text-[#d4af37] shrink-0" />
                    <input
                      type="text"
                      value={serviceQuery}
                      onChange={(e) => setServiceQuery(e.target.value)}
                      placeholder="Find a style (wig, braids, silk press)..."
                      className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:opacity-50"
                    />
                    {serviceQuery && (
                      <button
                        type="button"
                        onClick={() => setServiceQuery('')}
                        className="opacity-60 hover:opacity-100 cursor-pointer"
                        aria-label="Clear hair search"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </label>
                </div>

                {/* Horizontal Touch-Scroll Service Category Chips */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {serviceCategories.map((cat) => {
                    const active = serviceCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setServiceCategory(cat)}
                        className={`shrink-0 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#d4af37] text-[#121216] shadow-[0_4px_16px_rgba(212,175,55,0.3)]'
                            : theme === 'light'
                            ? 'liquid-glass text-[#17161a]/75 hover:text-[#17161a]'
                            : 'liquid-glass text-white/75 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredServices.length === 0 && (
                <div className="liquid-glass rounded-3xl p-8 text-center space-y-3">
                  <p className="text-sm opacity-75">No hair styles matched "{serviceQuery}".</p>
                  <button
                    type="button"
                    onClick={() => {
                      setServiceQuery('');
                      setServiceCategory('All');
                    }}
                    className="px-5 py-2 rounded-full bg-[#d4af37] text-[#121216] text-xs font-bold uppercase cursor-pointer"
                  >
                    Show All Hair Styles
                  </button>
                </div>
              )}

              {/* Liquid Glass Service Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredServices.map((s) => (
                  <article
                    key={s.id}
                    className="liquid-glass rounded-3xl p-4 sm:p-5 flex flex-col justify-between space-y-5 group transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="space-y-4">
                      {/* Image Container */}
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black/20">
                        <img
                          src={s.image}
                          alt={s.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                        <div className="absolute top-3 right-3 px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#d4af37]/40 text-xs font-mono font-bold text-[#d4af37]">
                          {formatPrice(s.price)}
                        </div>
                      </div>

                      {/* Meta & Title */}
                      <div className="space-y-2 px-1">
                        <div
                          className={`flex items-center gap-2 text-xs font-mono ${
                            theme === 'light' ? 'text-black/60' : 'text-white/55'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>{s.durationMinutes} mins</span>
                        </div>

                        <h4 className="font-headline text-lg sm:text-xl font-bold leading-snug group-hover:text-[#d4af37] transition-colors">
                          {s.title}
                        </h4>

                        <p
                          className={`text-xs sm:text-[13px] leading-relaxed line-clamp-2 ${
                            theme === 'light' ? 'text-black/65' : 'text-white/65'
                          }`}
                        >
                          {s.description}
                        </p>
                      </div>

                      {/* Inclusions */}
                      <div className="space-y-1.5 px-1 pt-2 border-t border-white/10">
                        {s.includes.slice(0, 3).map((inc, idx) => (
                          <div
                            key={idx}
                            className={`flex items-start gap-2 text-[11px] ${
                              theme === 'light' ? 'text-black/75' : 'text-white/75'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Direct WhatsApp Booking CTA (Primary Brand Gold Fill) */}
                    <a
                      href={getWhatsAppServiceLink(s.title, s.price, s.durationMinutes)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(212,175,55,0.28)] active:scale-95 transition-all"
                    >
                      <span>Book on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            </div>

            {/* B. Curated Boutique Categories (Shown directly under Hair Services before Transformations) */}
            {renderBoutiqueShowcase()}

            {/* C. Live Styling Transformations Lookbook */}
            <div id="sanctuary-lookbook" className="liquid-glass rounded-3xl p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-headline text-2xl sm:text-3xl font-bold">
                    Live Styling Transformations
                  </h3>
                  <p className={`text-xs sm:text-sm ${theme === 'light' ? 'text-black/65' : 'text-white/65'}`}>
                    Inspect our undetectable hairline melts, dimensional balayage, and fluid silk presses in motion.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo('portfolio')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#d4af37] hover:bg-[#d4af37] hover:text-[#121216] transition-all cursor-pointer shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>About &amp; Gallery</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {HOMEPAGE_PREVIEW_ITEMS.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigateTo('portfolio')}
                    className="relative rounded-2xl overflow-hidden aspect-[4/5] border border-white/15 group cursor-pointer"
                  >
                    {item.type === 'video' ? (
                      <video
                        src={item.src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="none"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 space-y-1">
                      <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider">
                        {item.subtitle}
                      </span>
                      <h4 className="font-headline text-base font-bold text-white">{item.title}</h4>
                      <p className="text-[11px] text-white/70 line-clamp-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-boutique"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16"
          >
            {renderBoutiqueShowcase()}
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* =====================================================================
          4. TESTIMONIALS LOOP (OPPOSING DUAL-ROW CLIENT REVIEWS MARQUEE)
         ===================================================================== */}
      <TestimonialsLoop />

      {/* =====================================================================
          5. SALON PHYSICAL LOCATION (ANIMATED STOREFRONT GIF + DIRECTIONS)
         ===================================================================== */}
      <LocationSection />
    </div>
  );
};
