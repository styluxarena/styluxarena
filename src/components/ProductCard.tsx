import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import {
  Heart,
  ShoppingBag,
  Check,
  ImageOff,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatPrice, addToCart, toggleWishlist, isInWishlist, setSelectedProduct } = useShop();
  const isWishlisted = isInWishlist(product.id);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => {
      setIsAdding(false);
    }, 400);
    setTimeout(() => {
      setJustAdded(false);
    }, 1800);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-white/[0.035] hover:bg-white/[0.07] backdrop-blur-xl border border-white/10 hover:border-[#d4af37]/60 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer text-left transform hover:-translate-y-1"
      id={`product-card-${product.id}`}
    >
      {/* 4:5 Aspect Ratio Image Area */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1e1e24]/60">
        {!imgError ? (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#1e1e24] text-[#8a8474]">
            <ImageOff className="w-8 h-8 text-[#8a8474] mb-2" />
            <span className="text-[10px] font-semibold text-[#d4af37] uppercase tracking-wider text-center">
              Stylux Haute Collection
            </span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.isBestseller && (
            <span className="bg-[#121216]/80 backdrop-blur-md border border-[#d4af37]/50 text-[#d4af37] font-semibold text-[9px] uppercase tracking-[0.16em] px-2.5 py-0.5 shadow-sm">
              Curator Choice
            </span>
          )}
          {product.isNew && !product.isBestseller && (
            <span className="bg-[#121216]/80 backdrop-blur-md border border-white/20 text-[#FAF7F2] font-semibold text-[9px] uppercase tracking-[0.16em] px-2.5 py-0.5 shadow-sm">
              New Arrival
            </span>
          )}
        </div>

        {/* Wishlist Button Overlay */}
        <button
          type="button"
          onClick={handleWishlistToggle}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center transition-all cursor-pointer backdrop-blur-md ${
            isWishlisted
              ? 'bg-[#d4af37] text-[#121216] shadow-md'
              : 'bg-[#121216]/75 text-[#FAF7F2] hover:text-[#d4af37] hover:bg-[#121216]/90 border border-white/15 shadow-sm'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Bottom Ribbon */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#121216]/95 via-[#121216]/80 to-transparent backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isAdding}
            className="w-full py-2 bg-[#d4af37] text-[#121216] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#e5c158] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
          >
            {justAdded ? (
              <>
                <Check className="w-3 h-3" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Card Metadata Content */}
      <div className="p-4 flex flex-col flex-grow justify-between border-t border-white/10 bg-white/[0.015]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#d4af37] font-semibold block mb-1">
            {product.category}
          </span>
          <h3 className="font-headline text-sm sm:text-base text-[#FAF7F2] line-clamp-1 font-normal group-hover:text-[#d4af37] transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-[#a8a192] font-light line-clamp-1 mt-1">
            {product.tagline}
          </p>
        </div>

        <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#d4af37] tracking-wider">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#8a8474] line-through font-light">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-[10px] text-[#a8a192] uppercase tracking-wider font-light">
            In Stock
          </span>
        </div>
      </div>
    </motion.div>
  );
};
