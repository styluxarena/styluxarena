import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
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
    setCategory,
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
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
      onClick={() => setIsWishlistOpen(false)}
      id="wishlist-drawer-overlay"
    >
      <div
        className="w-full max-w-md bg-white border-l border-pink-200 h-full flex flex-col justify-between shadow-2xl text-slate-900 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
        id="wishlist-drawer"
      >
        {/* Header */}
        <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-pink-50/50">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-600 fill-pink-600" />
            <h2 className="font-extrabold text-base text-slate-900 uppercase">Your Saved Wishlist</h2>
            <span className="bg-pink-100 text-pink-700 text-xs px-2.5 py-0.5 rounded-full font-bold border border-pink-200">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <button
            onClick={() => setIsWishlistOpen(false)}
            className="p-1.5 rounded-xl bg-white text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
            id="close-wishlist-btn"
            aria-label="Close wishlist"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fffbfc]">
          {wishlistedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-400">
                <Heart className="w-8 h-8 text-pink-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900">No favorites saved yet</h3>
                <p className="text-xs text-slate-500 max-w-xs">
                  Tap the heart icon on any wig, jewelry, or perfume to save items to your wishlist.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsWishlistOpen(false);
                  setCategory('all');
                }}
                className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-bold text-xs px-5 py-2.5 rounded-2xl transition-all cursor-pointer shadow-md mt-2 uppercase tracking-wider"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            wishlistedProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  setSelectedProduct(product);
                  setIsWishlistOpen(false);
                }}
                className="bg-white border border-pink-200 hover:border-pink-500 rounded-2xl p-3 flex gap-3 items-center cursor-pointer transition-all shadow-xs"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-14 h-14 object-cover rounded-xl bg-pink-50 shrink-0 border border-pink-100"
                />

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-xs text-slate-900 truncate">
                    {product.name}
                  </h4>
                  <div className="text-[11px] text-pink-600 font-mono font-extrabold mt-0.5">
                    {formatPrice(product.price)}
                  </div>
                  <div className="text-[9px] text-pink-600 font-bold uppercase tracking-wider mt-0.5">
                    {product.category}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="p-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-bold transition-all shadow-sm cursor-pointer"
                    title="Add to cart"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-slate-400 hover:text-pink-600 border border-pink-200 transition-colors cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistedProducts.length > 0 && (
          <div className="p-4 border-t border-pink-100 bg-white space-y-2">
            <button
              onClick={handleMoveAllToCart}
              className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-500/25 active:scale-98 transition-all cursor-pointer"
            >
              <span>Move All to Bag</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
