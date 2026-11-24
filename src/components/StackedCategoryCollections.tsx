import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import {
  bentoTileVariants,
  staggerContainerVariants,
  bentoHoverPreset,
  buttonTapPreset,
} from '../utils/motion';
import {
  Gem,
  Shirt,
  Crown,
  Briefcase,
  Flame,
  Droplets,
  Heart,
  ShoppingBag,
  Check,
  ArrowRight,
  Maximize2,
  Sparkles,
  ShieldCheck,
  Eye,
} from 'lucide-react';

interface CategoryConfig {
  id: ProductCategory;
  sectionId: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
}

const CATEGORY_SECTIONS: CategoryConfig[] = [
  {
    id: 'jewelry',
    sectionId: 'section-jewelry',
    badge: '18K Gold, Moissanite & Watches',
    title: 'Jewelry & Watches',
    tagline: '18K Gold Vermeil & Automatic Movements',
    description:
      'Solid 18k gold vermeil chains, moissanite tennis bracelets, and automatic watches with clean lines and durable finishes.',
    icon: Gem,
    accentColor: '#d4af37',
  },
  {
    id: 'clothing',
    sectionId: 'section-clothing',
    badge: 'Silk Dresses, Knits & Shoes',
    title: 'Clothing & Footwear',
    tagline: 'Tailored Silks, Cashmere & Leather Shoes',
    description:
      'Tailored evening dresses, soft knitwear, silk blouses, and handcrafted leather shoes made for comfortable everyday wear.',
    icon: Shirt,
    accentColor: '#d4af37',
  },
  {
    id: 'wigs',
    sectionId: 'section-wigs',
    badge: '100% Virgin Hair & HD Lace',
    title: 'Virgin Hair Wigs & Bundles',
    tagline: 'Pre-Plucked Hairlines & Invisible Melt Lace',
    description:
      'Raw virgin human hair wigs with pre-plucked natural hairlines and thin HD lace that lays flat and blends cleanly.',
    icon: Crown,
    accentColor: '#d4af37',
  },
  {
    id: 'handbags',
    sectionId: 'section-handbags',
    badge: 'Italian Leather & Totes',
    title: 'Handbags & Leather Goods',
    tagline: 'Supple Lambskin & Gold Hardware',
    description:
      'Shoulder bags, clutches, and structured leather satchels crafted with durable gold-tone hardware and suede linings.',
    icon: Briefcase,
    accentColor: '#d4af37',
  },
  {
    id: 'perfume',
    sectionId: 'section-perfume',
    badge: 'Long-Lasting Perfume Extraits',
    title: 'Perfumes & Fragrances',
    tagline: 'Oud, Amber & Vanilla Extraits',
    description:
      'Concentrated perfume extraits featuring notes of warm amber, vanilla orchid, crisp bergamot, and rich smoky oud.',
    icon: Flame,
    accentColor: '#d4af37',
  },
  {
    id: 'bodycream',
    sectionId: 'section-bodycream',
    badge: 'Natural Body Care & Shea',
    title: 'Skin & Body Care',
    tagline: 'Whipped Shea Butters & Botanical Oils',
    description:
      'Whipped Ghanaian shea butters, herbal black soaps, and dry body oils that leave skin soft and hydrated without feeling greasy.',
    icon: Droplets,
    accentColor: '#d4af37',
  },
];

interface BentoProductCardProps {
  product: Product;
  index: number;
}

const BentoProductCard: React.FC<BentoProductCardProps> = ({ product, index }) => {
  const { formatPrice, addToCart, toggleWishlist, isInWishlist, setSelectedProduct } = useShop();
  const isWishlisted = isInWishlist(product.id);
  const [justAdded, setJustAdded] = useState(false);

  // Asymmetric Bento Grid Span Logic:
  // - Tile 0: Large hero feature tile (2 cols, 2 rows)
  // - Tile 1: Wide feature tile (2 cols, 1 row)
  // - Tile 4: Tall portrait tile (1 col, 2 rows)
  // - Others: Standard tile (1 col, 1 row)
  const isHero = index === 0;
  const isWide = index === 1;
  const isTall = index === 4;

  const spanClasses = isHero
    ? 'sm:col-span-2 sm:row-span-2'
    : isWide
    ? 'sm:col-span-2 sm:row-span-1'
    : isTall
    ? 'col-span-1 sm:row-span-2'
    : 'col-span-1 row-span-1';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      variants={bentoTileVariants}
      {...bentoHoverPreset}
      layoutId={`product-card-${product.id}`}
      onClick={() => setSelectedProduct(product)}
      onMouseMove={handleMouseMove}
      className={`group relative ${spanClasses} rounded-2xl overflow-hidden liquid-glass-bento flex flex-col justify-between cursor-pointer`}
      id={`bento-product-${product.id}`}
    >
      {/* Dynamic Cursor Spotlight Sheen */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl z-20"
        style={{
          background:
            'radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(212, 175, 55, 0.12), transparent 45%)',
        }}
      />

      {/* Top Specular Edge Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

      {/* Product Image Area */}
      <div className="relative w-full h-full flex-1 overflow-hidden bg-[#141418]">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/30 to-transparent" />

        {/* Top Badges & Wishlist Button */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20">
          <div className="flex flex-col gap-1.5">
            {product.isBestseller && (
              <span className="liquid-glass-control px-2.5 py-1 rounded-full text-[9px] uppercase tracking-widest text-[#d4af37] font-semibold flex items-center gap-1 shadow-sm">
                <Sparkles className="w-2.5 h-2.5" />
                <span>Best Seller</span>
              </span>
            )}
            {product.isNew && !product.isBestseller && (
              <span className="liquid-glass-control px-2.5 py-1 rounded-full text-[9px] uppercase tracking-widest text-[#FAF7F2] font-semibold shadow-sm">
                New Arrival
              </span>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleWishlistToggle}
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              isWishlisted
                ? 'bg-[#d4af37] text-[#121216] shadow-md'
                : 'liquid-glass-control text-[#FAF7F2] hover:text-[#d4af37]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </motion.button>
        </div>

        {/* Inspect Indicator on Hover */}
        <div className="absolute top-3.5 right-14 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <div className="w-8 h-8 rounded-full liquid-glass-control text-[#FAF7F2] flex items-center justify-center">
            <Eye className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* Bento Bottom Information Overlay */}
      <div className="relative z-10 p-5 bg-gradient-to-t from-[#0e0e12] via-[#0e0e12]/95 to-transparent flex flex-col justify-end">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold block">
              {product.subCategory || product.category}
            </span>
            <span className="text-[10px] text-[#8a8474] font-mono">
              In Stock
            </span>
          </div>

          <h3
            className={`font-headline ${
              isHero ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            } text-[#FAF7F2] font-normal group-hover:text-[#d4af37] transition-colors leading-snug mb-1.5 line-clamp-1`}
          >
            {product.name}
          </h3>

          {(isHero || isWide) && (
            <p className="text-xs text-[#8a8474] font-light leading-relaxed line-clamp-2 mb-3">
              {product.description}
            </p>
          )}
        </div>

        {/* Pricing & Quick Add Row */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-semibold text-[#d4af37] tracking-wider">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#8a8474] line-through font-light">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={handleQuickAdd}
            className="px-3.5 py-1.5 rounded-lg liquid-glass-control text-[#FAF7F2] hover:text-[#d4af37] text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {justAdded ? (
              <>
                <Check className="w-3 h-3 text-[#d4af37]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3" />
                <span>Quick Add</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export const StackedCategoryCollections: React.FC = () => {
  return (
    <div id="collections" className="w-full bg-[#121216]">
      {CATEGORY_SECTIONS.map((sectionConfig, sectionIndex) => {
        const categoryProducts = PRODUCTS.filter((p) => p.category === sectionConfig.id);
        const IconComponent = sectionConfig.icon;

        if (categoryProducts.length === 0) return null;

        return (
          <section
            key={sectionConfig.id}
            id={sectionConfig.sectionId}
            className={`w-full py-20 lg:py-24 border-t border-white/5 relative ${
              sectionIndex % 2 === 0 ? 'bg-[#0e0e12]' : 'bg-[#121216]'
            }`}
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 pb-6 border-b border-white/5 gap-6">
                <div className="max-w-2xl">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold flex items-center gap-2 mb-2.5">
                    <IconComponent className="w-3.5 h-3.5" />
                    <span>{sectionConfig.badge}</span>
                  </span>
                  <h2 className="font-headline text-2xl sm:text-4xl lg:text-5xl text-[#FAF7F2] font-normal tracking-tight mb-3">
                    {sectionConfig.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8a8474] font-light leading-relaxed">
                    {sectionConfig.description}
                  </p>
                </div>

                {/* Section Quick Summary Bar */}
                <div className="flex items-center gap-3 liquid-glass-panel px-4 py-2 rounded-xl shrink-0 w-fit">
                  <ShieldCheck className="w-4 h-4 text-[#d4af37]" />
                  <span className="text-xs text-[#FAF7F2] font-medium tracking-wider uppercase">
                    {categoryProducts.length} Pieces Available
                  </span>
                </div>
              </div>

              {/* Asymmetric Bento Grid Layout for Category Products */}
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-flow-dense grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 auto-rows-[300px] sm:auto-rows-[340px] md:auto-rows-[360px]"
              >
                {categoryProducts.map((product, idx) => (
                  <BentoProductCard key={product.id} product={product} index={idx} />
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
