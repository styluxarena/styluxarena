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
      className="group relative bg-white rounded border border-slate-200 hover:border-indigo-400 transition-all flex flex-col overflow-hidden shadow-2xs hover:shadow-sm cursor-pointer text-left"
      id={`product-card-${product.id}`}
    >
      {/* Image Area */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {product.isBestseller && (
            <span className="inline-flex items-center gap-1 bg-slate-900 text-white font-bold text-[9px] uppercase px-1.5 py-0.5 rounded shadow-xs">
              <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
              Bestseller
            </span>
          )}
          {discountPercent && (
            <span className="inline-flex items-center bg-rose-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded shadow-xs">
              -{discountPercent}%
            </span>
          )}
          {product.isNew && !product.isBestseller && (
            <span className="inline-flex items-center bg-indigo-600 text-white font-bold text-[9px] uppercase px-1.5 py-0.5 rounded shadow-xs">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2 right-2 p-1.5 rounded bg-white/90 border border-slate-200 transition-all z-10 ${
            isWishlisted
              ? 'bg-rose-50 border-rose-300 text-rose-600'
              : 'text-slate-400 hover:text-rose-600 hover:bg-white'
          }`}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          id={`wishlist-btn-${product.id}`}
          aria-label="Toggle wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
        </button>

        {/* Quick View Hover Button */}
        <div className="absolute inset-x-2 bottom-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="w-full bg-slate-900/95 hover:bg-slate-900 text-white text-[11px] font-bold py-1.5 px-2 rounded flex items-center justify-center gap-1 shadow transition-transform active:scale-95 cursor-pointer"
            id={`quick-view-btn-${product.id}`}
          >
            <Eye className="w-3 h-3 text-indigo-400" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-3 flex flex-col flex-1 justify-between gap-2">
        
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="uppercase tracking-wider font-bold text-[9px] text-indigo-600">
              {product.subCategory || product.category}
            </span>
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-700 text-[11px]">{product.rating.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-indigo-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Tagline / Subtitle */}
          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 leading-snug">
            {product.tagline}
          </p>

          {/* Variant Indicators */}
          {product.variants && product.variants.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5 overflow-hidden">
              {product.variants.map((v) => (
                <span
                  key={v.name}
                  className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.2 rounded border border-slate-200 font-medium truncate"
                >
                  {v.options.length} {v.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1">
              <span className="font-bold text-xs sm:text-sm text-indigo-600 font-mono">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[10px] text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[9px] text-emerald-600 font-bold">
              {product.inStock ? 'Ready to ship' : 'Pre-order'}
            </span>
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            disabled={isAdding}
            className={`p-1.5 rounded transition-all active:scale-90 cursor-pointer flex items-center justify-center ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-900 hover:bg-indigo-600 text-white'
            }`}
            title="Add to bag"
            id={`add-to-cart-btn-${product.id}`}
            aria-label="Add to bag"
          >
            {justAdded ? (
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            ) : (
              <ShoppingBag className="w-3.5 h-3.5" />
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
