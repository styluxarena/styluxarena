import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    formatPrice,
    setSelectedProduct,
  } = useShop();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistedProducts.forEach((p) => {
      addToCart(p, 1);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-xs flex justify-end"
      onClick={() => setIsWishlistOpen(false)}
      id="wishlist-drawer-overlay"
    >
      <div
        className="w-full max-w-md bg-white border-l border-slate-200 h-full flex flex-col justify-between shadow-2xl text-slate-900"
        onClick={(e) => e.stopPropagation()}
        id="wishlist-drawer"
      >
        {/* Header */}
        <div className="p-3.5 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-600 fill-rose-600" />
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Saved Wishlist</h2>
            <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded font-bold border border-slate-200">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            onClick={() => setIsWishlistOpen(false)}
            className="p-1 rounded bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            id="close-wishlist-btn"
            aria-label="Close wishlist"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {wishlistedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-12 h-12 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                <Heart className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">No saved items</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Click the heart icon on any jewelry, fragrance, fashion piece, or beverage to save it.
                </p>
              </div>
            </div>
          ) : (
            wishlistedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-slate-200 rounded p-2.5 flex gap-2.5 items-center hover:border-slate-300 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedProduct(product);
                  setIsWishlistOpen(false);
                }}
              >
                {/* Thumbnail */}
                <div className="w-14 h-14 rounded overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-start justify-between">
                    <h4 className="font-bold text-slate-900 text-xs truncate">
                      {product.name}
                    </h4>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="text-slate-400 hover:text-rose-600 p-0.5 transition-colors"
                      title="Remove from saved"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-[10px] text-slate-400 capitalize">
                    {product.subCategory || product.category}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-bold text-xs text-indigo-600 font-mono">
                      {formatPrice(product.price)}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product, 1);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistedProducts.length > 0 && (
          <div className="p-3.5 border-t border-slate-200 bg-slate-50 space-y-2">
            <button
              onClick={handleMoveAllToCart}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Move All to Bag</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
