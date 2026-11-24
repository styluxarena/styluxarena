import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { BEAUTY_SERVICES } from '../data/services';
import { CATEGORIES_META } from '../data/products';
import { HOMEPAGE_PREVIEW_ITEMS } from '../data/portfolio';
import { TestimonialsLoop } from './TestimonialsLoop';
import { LocationSection } from './LocationSection';
import { Product, ProductCategory } from '../types';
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
  Plus,
  Star,
} from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

export const SanctuaryHome: React.FC = () => {
  const {
    theme,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    selectedProduct,
    setSelectedProduct,
    activeSanctuaryTab,
    setActiveSanctuaryTab,
    navigateTo,
    openCategoryPage,
    heroConfig,
    products,
  } = useShop();

  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [serviceCategory, setServiceCategory] = useState<string>('All');
  const [serviceQuery, setServiceQuery] = useState('');
  const [boutiqueQuery, setBoutiqueQuery] = useState('');

  const slides = heroConfig.slides && heroConfig.slides.length > 0 ? heroConfig.slides : [];

  // Preload all hero carousel slides in background so transitions are instantaneous
  useEffect(() => {
    if (!slides || slides.length === 0) return;
    slides.forEach((slide) => {
      if (slide.image) {
        const img = new Image();
        img.src = slide.image;
      }
    });
  }, [slides]);

  // Smooth Ken Burns Slideshow Auto-Advance (Yukie Natori NYC Hero Rhythm)
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const safeSlideIdx = slides.length > 0 ? heroSlideIdx % slides.length : 0;
  const currentSlide = slides[safeSlideIdx] || {
    id: 'fallback',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1280&q=75',
    label: 'STYLUX ARENA',
    caption: 'Hairdressing Atelier & Boutique',
  };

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

  const renderRowCard = (product: Product, keySuffix = '') => {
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
            ? 'bg-white border-black/10 hover:border-[#d4af37] shadow-sm'
            : 'bg-[#16161f]/90 border-white/10 hover:border-[#d4af37]/60 shadow-md'
        }`}
      >
        <div>
          <div className="relative aspect-square rounded-xl overflow-hidden bg-black/15 mb-2.5">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Circular Quick-Add '+' Button (Jumia Style) */}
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

          <div className="flex items-center gap-1 mt-1 text-[11px]">
            <Star className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
            <span className="font-semibold">{product.rating}</span>
            <span className={theme === 'light' ? 'text-black/45' : 'text-white/45'}>
              ({product.reviewCount})
            </span>
          </div>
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

  const getWhatsAppServiceLink = (
    serviceTitle: string,
    priceUSD: number,
    duration: number
  ) => {
    const formattedTotal = formatPrice(priceUSD);
    const text = `Hello Stylux Arena! I would like to book a session for *${serviceTitle}* (${formattedTotal}, ${duration} mins). Please let me know your next available time.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const scrollToShowcase = (tab: 'salon' | 'boutique') => {
    setActiveSanctuaryTab(tab);
    window.setTimeout(() => {
      const el = document.getElementById('sanctuary-showcase');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <div className="w-full pb-24">
      {/* =====================================================================
          1. YUKIE NATORI-INSPIRED FULL-BLEED HERO OVERLAY + KEN BURNS SLIDESHOW
         ===================================================================== */}
      <section
        aria-label="Stylux Arena Hero"
        className="theme-dark relative -mt-20 pt-28 pb-16 sm:pb-24 min-h-[82vh] lg:min-h-[88vh] flex items-end overflow-hidden border-b border-white/10"
      >
        {/* Background Full-Bleed Ken Burns Slideshow */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#0c0c10]">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 1.0 }}
              animate={{ opacity: 1, scale: 1.07 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: 7.5, ease: 'linear' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.caption}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Atmospheric Minimalist Scrim Overlay for Clean Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0c10]/90 via-[#0c0c10]/55 to-[#0c0c10]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-[#0c0c10]/50" />
          {/* Subtle Brand Teal & Gold Ambient Sheen */}
          <div className="absolute -bottom-24 left-1/4 w-[520px] h-[320px] bg-[#026e73]/20 rounded-full blur-[120px] pointer-events-none" />
        </div>

        {/* Hero Overlay Content (Yukie Natori Minimalist Left-Aligned Editorial Rhythm) */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="max-w-2xl space-y-6">
            {/* Editorial Headline (Bricolage Grotesque) */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-headline text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.05] text-white"
            >
              {heroConfig.titleLine1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f7dc8d] via-[#d4af37] to-[#e5c158]">
                {heroConfig.titleHighlight}
              </span>
            </motion.h1>

            {/* Clear Everyday Description (Public Sans) */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-body text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-xl font-normal"
            >
              {heroConfig.subtitle}
            </motion.p>

            {/* Signature Yukie Natori Circular Arrow CTA + Liquid Glass Boutique Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Stylux Arena! I would like to book a hair session.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 pr-6 pl-1.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/25 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#121216] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#d4af37]">
                  <ArrowRight className="w-4 h-4" />
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-xs sm:text-sm font-bold tracking-wide text-white">
                    {heroConfig.primaryCtaLabel}
                  </span>
                  <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-wider">
                    {heroConfig.primaryCtaSubLabel}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => scrollToShowcase('salon')}
                className="liquid-glass rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition-all cursor-pointer"
              >
                See Hair Styles
              </button>

              <button
                type="button"
                onClick={() => scrollToShowcase('boutique')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-xs sm:text-sm font-medium text-white/90 hover:text-white hover:border-[#d4af37]/60 hover:bg-white/5 transition-all cursor-pointer"
              >
                <Gem className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Shop Products</span>
              </button>
            </motion.div>
          </div>

          {/* Bottom Right: Slideshow Progress Indicators */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest text-white/75">
              <span className="text-[#d4af37] font-semibold">{currentSlide.label}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/80">{currentSlide.caption}</span>
            </div>

            <div className="flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  aria-label={`Show hero slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeSlideIdx ? 'w-8 bg-[#d4af37]' : 'w-2.5 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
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
              onClick={() => setActiveSanctuaryTab('salon')}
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
                <span>Hairdressing Atelier</span>
              </span>
            </button>

            <button
              role="tab"
              aria-selected={activeSanctuaryTab === 'boutique'}
              onClick={() => setActiveSanctuaryTab('boutique')}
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
                <span>Curated Boutique</span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DYNAMIC TAB VIEWPORT (HAIRDRESSING ATELIER VS CURATED BOUTIQUE)
         ===================================================================== */}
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
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                      Salon Menu · Priced in NGN (₦)
                    </span>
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

                        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                          {s.category}
                        </div>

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

            {/* B. Live Styling Transformations Lookbook */}
            <div id="sanctuary-lookbook" className="liquid-glass rounded-3xl p-6 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                    Visual Mastery
                  </span>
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

            {/* C. Complementary Boutique Preview Strip */}
            <div className="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#d4af37]">
                  <Gem className="w-3.5 h-3.5" />
                  <span>Also At Stylux Arena</span>
                </div>
                <h3 className="font-headline text-xl sm:text-2xl font-bold">
                  Explore Fine Jewelry, Watches &amp; Apparel
                </h3>
                <p className={`text-xs sm:text-sm ${theme === 'light' ? 'text-black/65' : 'text-white/65'}`}>
                  Complete your salon glow with 18K gold vermeil earrings, automatic watches, and luxury silk outfits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToShowcase('boutique')}
                className="px-6 py-3.5 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)] cursor-pointer shrink-0 transition-all"
              >
                <span>Browse Boutique</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="tab-boutique"
            id="sanctuary-boutique"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16"
          >
            {/* Boutique Header & Instant Search */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#d4af37]">
                  Boutique Store · Priced in NGN (₦)
                </span>
                <h3 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight">
                  Jewelry, Watches, Wigs &amp; Clothes
                </h3>
                <p className={`text-sm max-w-xl ${theme === 'light' ? 'text-black/65' : 'text-white/65'}`}>
                  Browse by category below—tap <strong>See More</strong> on any collection to view every piece.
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
              /* Jumia-Style Per-Category Single-Row Continuous Auto-Scrolling Sections */
              <div className="space-y-8">
                {CATEGORIES_META.filter((c) => c.id !== 'all').map((cat, catIndex) => {
                  const catItems = products.filter((p) => p.category === cat.id);
                  if (catItems.length === 0) return null;

                  // Ensure enough cards in Group A to fill ultra-wide screens seamlessly before -50% loop
                  let baseRowItems = [...catItems];
                  while (baseRowItems.length < 7) {
                    baseRowItems = [...baseRowItems, ...catItems];
                  }

                  const isDarkBand = catIndex % 2 === 1;

                  return (
                    <section
                      key={cat.id}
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
                            {cat.label}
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
                            {cat.countText}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => openCategoryPage(cat.id)}
                          className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold text-[11px] uppercase tracking-wider shadow-sm transition-all cursor-pointer active:scale-95 ${
                            isDarkBand && theme === 'light'
                              ? 'bg-white text-[#121216] hover:bg-[#d4af37]'
                              : 'bg-[#d4af37] hover:bg-[#e5c158] text-[#121216]'
                          }`}
                        >
                          <span>See All</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Single-Row Continuous Auto-Scrolling Marquee (Pauses on Hover / Selection) */}
                      <div
                        className={`category-marquee overflow-hidden -mx-1 px-1 py-1 ${
                          selectedProduct && selectedProduct.category === cat.id ? 'is-paused' : ''
                        }`}
                      >
                        <div className="flex w-max category-track-left">
                          <div className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
                            {baseRowItems.map((product, i) =>
                              renderRowCard(product, `-a-${i}`)
                            )}
                          </div>
                          <div
                            className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
                            aria-hidden="true"
                          >
                            {baseRowItems.map((product, i) =>
                              renderRowCard(product, `-b-${i}`)
                            )}
                          </div>
                        </div>
                      </div>
                    </section>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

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
