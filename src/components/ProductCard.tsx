import React, { useState } from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Sparkles,
  Check,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatPrice, addToCart, toggleWishlist, isInWishlist, setSelectedProduct } = useShop();
  const isWishlisted = isInWishlist(product.id);
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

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

  return (
    <div
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-white rounded-2xl border border-pink-200/90 hover:border-pink-500 transition-all duration-300 flex flex-col overflow-hidden shadow-sm hover:shadow-xl hover:shadow-pink-500/10 cursor-pointer text-left"
      id={`product-card-${product.id}`}
    >
      {/* Image Area */}
      <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-pink-50">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.isBestseller && (
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md shadow-pink-500/30">
              <Sparkles className="w-2.5 h-2.5 text-yellow-200 fill-yellow-200" />
              <span>Bestseller</span>
            </span>
          )}
          {discountPercent && discountPercent > 0 && (
            <span className="inline-block bg-yellow-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full shadow-md">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Floating Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all active:scale-90 z-10 cursor-pointer shadow-md ${
            isWishlisted
              ? 'bg-pink-600 text-white shadow-pink-500/40'
              : 'bg-white/90 text-slate-400 hover:text-pink-600 hover:bg-white border border-pink-200'
          }`}
          aria-label="Add to wishlist"
          title="Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-white text-white' : ''}`} />
        </button>

        {/* Quick View Overlay on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="flex-1 bg-white/95 hover:bg-white text-pink-700 text-xs font-bold py-2 rounded-xl backdrop-blur-md shadow-lg border border-pink-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer uppercase tracking-wider"
          >
            <Eye className="w-3.5 h-3.5 text-pink-600" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2.5 bg-white">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-extrabold uppercase tracking-wider text-pink-600 text-[10px] truncate max-w-[120px]">
              {product.subCategory || product.category}
            </span>
            <div className="flex items-center gap-1 text-slate-700">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-xs">{product.rating}</span>
              <span className="text-[10px] text-slate-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 leading-snug group-hover:text-pink-600 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Price & Add to Bag Row */}
        <div className="pt-2 border-t border-pink-100 flex items-center justify-between gap-1.5">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-[11px] text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shrink-0 shadow-sm uppercase tracking-wider ${
              !product.inStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-pink-50 hover:bg-pink-600 text-pink-600 hover:text-white border border-pink-200 hover:border-pink-600 active:scale-95'
            }`}
            title="Add to bag"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[11px]">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[11px]">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
