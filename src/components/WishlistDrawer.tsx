import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { drawerVariants, backdropVariants, buttonTapPreset } from '../utils/motion';
import {
  X,
  Heart,
  ShoppingBag,
  Trash2,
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

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistedProducts.forEach((p) => {
      addToCart(p, 1);
    });
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden flex justify-end"
          id="wishlist-drawer-overlay"
        >
          {/* Backdrop Fade */}
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Drawer Slide-in */}
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="theme-dark relative w-full max-w-md bg-[#141418]/90 backdrop-blur-2xl border-l border-white/15 h-full flex flex-col justify-between shadow-[0_24px_64px_rgba(0,0,0,0.7)] text-[#FAF7F2] z-10"
            onClick={(e) => e.stopPropagation()}
            id="wishlist-drawer"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#d4af37] fill-[#d4af37]" />
                <h2 className="font-headline text-base text-[#FAF7F2] uppercase tracking-wider font-normal">
                  Saved Wishlist
                </h2>
                <span className="bg-white/[0.05] text-[#d4af37] text-xs px-2.5 py-0.5 border border-[#d4af37]/40 font-mono shadow-sm">
                  {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsWishlistOpen(false)}
                className="p-1 text-[#a8a192] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                id="close-wishlist-btn"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-white/[0.01]">
              {wishlistedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-16 h-16 bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#a8a192]">
                    <Heart className="w-8 h-8 text-[#a8a192]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headline text-lg text-[#FAF7F2] font-normal">No favorites saved yet</h3>
                    <p className="text-xs text-[#a8a192] max-w-xs font-light">
                      Tap the bookmark icon on any piece to save it to your private portfolio.
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    {...buttonTapPreset}
                    onClick={() => {
                      setIsWishlistOpen(false);
                      setCategory('all');
                      const el = document.getElementById('catalog');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs px-6 py-3 transition-colors cursor-pointer uppercase tracking-widest mt-2 shadow-md"
                  >
                    Explore Collection
                  </motion.button>
                </div>
              ) : (
                <AnimatePresence>
                  {wishlistedProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-white/[0.035] hover:bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-white/20 p-3.5 flex gap-3.5 items-center overflow-hidden transition-all shadow-sm"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        onClick={() => {
                          setSelectedProduct(product);
                          setIsWishlistOpen(false);
                        }}
                        className="w-16 h-16 object-cover bg-[#1e1e24] shrink-0 border border-white/10 cursor-pointer"
                      />

                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] uppercase tracking-wider text-[#d4af37] block font-semibold">
                          {product.category}
                        </span>
                        <h4
                          onClick={() => {
                            setSelectedProduct(product);
                            setIsWishlistOpen(false);
                          }}
                          className="font-headline text-xs sm:text-sm text-[#FAF7F2] truncate cursor-pointer hover:text-[#d4af37] transition-colors font-normal"
                        >
                          {product.name}
                        </h4>
                        <div className="text-xs text-[#d4af37] font-semibold mt-0.5">
                          {formatPrice(product.price)}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(product, 1)}
                          className="p-2 bg-[#d4af37] text-[#121216] hover:bg-[#e5c158] transition-colors cursor-pointer shadow-sm"
                          title="Move to bag"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                        </motion.button>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.92 }}
                          onClick={() => toggleWishlist(product.id)}
                          className="p-2 text-[#a8a192] hover:text-rose-400 transition-colors cursor-pointer"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {wishlistedProducts.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-white/[0.02]">
                <motion.button
                  type="button"
                  {...buttonTapPreset}
                  onClick={handleMoveAllToCart}
                  className="w-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3.5 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-[0.2em] text-xs shadow-lg"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Move All to Shopping Bag</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
