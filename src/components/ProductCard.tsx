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
      className="group relative bg-white rounded-2xl border border-pink-200/80 hover:border-pink-500 transition-all duration-200 flex flex-col overflow-hidden shadow-sm hover:shadow-xl hover:shadow-pink-500/10 cursor-pointer text-left"
      id={`product-card-${product.id}`}
    >
      {/* Image Area */}
      <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-pink-50/40">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {product.isBestseller && (
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-pink-600 to-rose-500 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-full shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Bestseller</span>
            </span>
          )}
          {discountPercent && discountPercent > 0 && (
            <span className="inline-block bg-white/95 text-rose-600 font-extrabold text-[9px] px-2 py-0.5 rounded-full shadow-sm border border-rose-200">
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
          className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-transform active:scale-90 z-10 cursor-pointer ${
            isWishlisted
              ? 'bg-white text-rose-500 shadow-md'
              : 'bg-white/80 text-slate-400 hover:text-rose-500 hover:bg-white'
          }`}
          aria-label="Add to wishlist"
          title="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Quick View Overlay on Hover */}
        <div className="absolute inset-x-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="flex-1 bg-white/95 hover:bg-white text-slate-800 text-[11px] font-bold py-1.5 rounded-xl shadow-md border border-pink-200 flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            <Eye className="w-3 h-3 text-pink-600" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between space-y-2 bg-white">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider text-pink-600 truncate max-w-[110px]">
              {product.subCategory || product.category}
            </span>
            <div className="flex items-center gap-0.5 text-amber-500 font-bold">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2 leading-snug group-hover:text-pink-600 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Price & Add to Bag Row */}
        <div className="pt-1.5 border-t border-pink-100/80 flex items-center justify-between gap-1.5">
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-black text-pink-700">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-[10px] text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 shadow-sm ${
              !product.inStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-pink-600 hover:bg-pink-700 text-white active:scale-95'
            }`}
            title="Add to bag"
          >
            {justAdded ? (
              <>
                <Check className="w-3 h-3" />
                <span className="hidden sm:inline text-[10px]">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3" />
                <span className="hidden sm:inline text-[10px]">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
