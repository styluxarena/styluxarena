import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { modalVariants, backdropVariants, buttonTapPreset } from '../utils/motion';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  ChevronRight,
  Plus,
  Minus,
  ImageOff,
  Check,
} from 'lucide-react';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsCheckoutOpen,
    addToast,
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'specs' | 'care' | 'reviews'>('specs');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [imgError, setImgError] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  if (!selectedProduct) return null;

  const isWishlisted = isInWishlist(selectedProduct.id);

  const getSelectedVariant = (variantName: string, defaultOption: string) => {
    return selectedVariants[variantName] || defaultOption;
  };

  const handleVariantSelect = (variantName: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [variantName]: option }));
  };

  const computeVariantPrice = (): number => {
    let price = selectedProduct.price;
    const length = selectedVariants['Hair Length'] || (selectedProduct.variants?.find(v => v.name === 'Hair Length')?.options[0]);
    if (length?.includes('24 inches')) price += 40;
    else if (length?.includes('28 inches')) price += 80;
    else if (length?.includes('32 inches')) price += 120;

    const density = selectedVariants['Cap Size & Density'] || (selectedProduct.variants?.find(v => v.name === 'Cap Size & Density')?.options[0]);
    if (density?.includes('250%')) price += 50;

    return Math.max(1, price);
  };

  const currentUnitPrice = computeVariantPrice();

  const handleAddToCart = () => {
    const finalVariants: Record<string, string> = { ...selectedVariants };
    if (selectedProduct.variants) {
      selectedProduct.variants.forEach((v) => {
        if (!finalVariants[v.name] && v.options.length > 0) {
          finalVariants[v.name] = v.options[0];
        }
      });
    }
    addToCart(selectedProduct, quantity, finalVariants, currentUnitPrice);
    setAddedAnimation(true);
    addToast({
      title: 'Added to Bag',
      message: `${quantity}x ${selectedProduct.name} added to your shopping bag.`,
      type: 'success',
    });
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewComment.trim()) return;

    selectedProduct.reviews.unshift({
      id: 'rev-' + Date.now(),
      userName: newReviewAuthor.trim(),
      rating: newReviewRating,
      date: 'Just now',
      comment: newReviewComment.trim(),
      verified: true,
    });
    selectedProduct.reviewCount += 1;
    setNewReviewAuthor('');
    setNewReviewComment('');
    addToast({
      title: 'Review Logged',
      message: 'Thank you for your review.',
      type: 'success',
    });
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
        id="product-detail-modal-overlay"
      >
        {/* Backdrop Fade */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-[#0b0b0e]/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Content with Liquid Neomorphic Glass */}
        <motion.div
          layoutId={`product-card-${selectedProduct.id}`}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative liquid-glass-panel rounded-2xl max-w-4xl w-full overflow-hidden text-[#FAF7F2] my-auto z-10"
          onClick={(e) => e.stopPropagation()}
          id="product-detail-modal"
        >
          {/* Close Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setSelectedProduct(null)}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full liquid-glass-control text-[#a8a192] hover:text-[#FAF7F2] flex items-center justify-center transition-all cursor-pointer"
            id="close-product-modal-btn"
            aria-label="Close product modal"
          >
            <X className="w-4 h-4" />
          </motion.button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            {/* Left Column: Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1e1e24]/60 border border-white/10">
                {!imgError ? (
                  <img
                    src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center transition-all duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-[#1e1e24] text-[#8a8474]">
                    <ImageOff className="w-10 h-10 text-[#8a8474] mb-2" />
                    <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">
                      Stylux Haute Collection
                    </span>
                  </div>
                )}

                {/* Badge */}
                <div className="absolute top-3 left-3 z-10">
                  {selectedProduct.isBestseller ? (
                    <span className="bg-[#121216]/80 backdrop-blur-md border border-[#d4af37]/50 text-[#d4af37] font-semibold text-[10px] uppercase tracking-widest px-3 py-1 shadow-sm">
                      Curator Choice
                    </span>
                  ) : selectedProduct.isNew ? (
                    <span className="bg-[#121216]/80 backdrop-blur-md border border-white/20 text-[#FAF7F2] font-semibold text-[10px] uppercase tracking-widest px-3 py-1 shadow-sm">
                      New Arrival
                    </span>
                  ) : null}
                </div>
              </div>

              {/* Thumbnails */}
              {selectedProduct.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {selectedProduct.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveImageIndex(idx);
                        setImgError(false);
                      }}
                      className={`relative w-14 h-14 overflow-hidden border transition-all cursor-pointer shrink-0 backdrop-blur-sm ${
                        activeImageIndex === idx
                          ? 'border-[#d4af37] shadow-sm'
                          : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/25'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Details & Actions */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs text-[#d4af37] font-semibold uppercase tracking-widest mb-1">
                  <span>{selectedProduct.subCategory || selectedProduct.category}</span>
                  <span className="text-[#a8a192] font-mono font-normal">
                    In Stock ({selectedProduct.stockCount} units)
                  </span>
                </div>

                <h1 className="font-headline text-xl sm:text-2xl text-[#FAF7F2] leading-tight font-normal">
                  {selectedProduct.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-[#d4af37]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(selectedProduct.rating)
                            ? 'fill-[#d4af37] text-[#d4af37]'
                            : 'text-[#2a292e]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#FAF7F2]">{selectedProduct.rating}</span>
                  <span className="text-xs text-[#a8a192]">({selectedProduct.reviewCount} reviews)</span>
                </div>

                {/* Price */}
                <div className="mt-4 flex items-baseline gap-2 flex-wrap">
                  <span className="font-mono text-2xl font-semibold text-[#d4af37]">
                    {formatPrice(currentUnitPrice)}
                  </span>
                  {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-sm text-[#8a8474] line-through font-mono font-light">
                      {formatPrice(selectedProduct.originalPrice + (currentUnitPrice - selectedProduct.price))}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#a8a192] mt-3 leading-relaxed font-light">
                  {selectedProduct.description}
                </p>

                {/* Variants */}
                {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                  <div className="space-y-3 mt-4 pt-3 border-t border-white/10">
                    {selectedProduct.variants.map((v) => (
                      <div key={v.name} className="space-y-1.5">
                        <label className="text-xs text-[#d0c5af] uppercase tracking-wider block font-medium">
                          {v.name}: <span className="text-[#d4af37] font-semibold">{getSelectedVariant(v.name, v.options[0])}</span>
                        </label>
                        <div className="flex flex-wrap gap-1.5">
                          {v.options.map((opt) => {
                            const isSelected = getSelectedVariant(v.name, v.options[0]) === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleVariantSelect(v.name, opt)}
                                className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer border backdrop-blur-md ${
                                  isSelected
                                    ? 'bg-[#d4af37] text-[#121216] border-[#d4af37] shadow-sm'
                                    : 'bg-white/[0.04] text-[#d0c5af] hover:text-[#FAF7F2] hover:bg-white/[0.08] border-white/10'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quantity */}
                <div className="flex items-center gap-3 pt-4">
                  <span className="text-xs uppercase tracking-wider text-[#a8a192]">Quantity:</span>
                  <div className="flex items-center bg-white/[0.04] backdrop-blur-md border border-white/10">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1.5 text-[#a8a192] hover:text-[#d4af37] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </motion.button>
                    <span className="px-3 text-xs font-mono font-medium text-[#FAF7F2]">{quantity}</span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1.5 text-[#a8a192] hover:text-[#d4af37] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-4 border-t border-white/10">
                <div className="flex gap-2">
                  <motion.button
                    type="button"
                    {...buttonTapPreset}
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold py-3.5 px-4 text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    {addedAnimation ? (
                      <>
                        <Check className="w-4 h-4 text-[#121216]" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => toggleWishlist(selectedProduct.id)}
                    className={`p-3.5 border transition-all cursor-pointer backdrop-blur-md ${
                      isWishlisted
                        ? 'bg-white/[0.08] border-[#d4af37] text-[#d4af37] shadow-sm'
                        : 'bg-white/[0.04] border-white/10 text-[#a8a192] hover:text-[#d4af37] hover:border-white/20'
                    }`}
                    aria-label="Toggle wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#d4af37]' : ''}`} />
                  </motion.button>
                </div>

                <motion.button
                  type="button"
                  {...buttonTapPreset}
                  onClick={handleBuyNow}
                  className="w-full bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-md border border-white/15 text-[#FAF7F2] font-semibold py-3.5 px-4 text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Instant Checkout</span>
                  <ChevronRight className="w-4 h-4 text-[#d4af37]" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Tab Details */}
          <div className="border-t border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="flex border-b border-white/10 gap-6 mb-4 overflow-x-auto no-scrollbar">
              {[
                { id: 'specs', label: 'Specifications & Materials' },
                { id: 'care', label: 'Care Instructions' },
                { id: 'reviews', label: `Reviews (${selectedProduct.reviewCount})` },
              ].map((t) => {
                const isTabActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id as any)}
                    className={`pb-2 text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer whitespace-nowrap border-b-2 ${
                      isTabActive
                        ? 'text-[#d4af37] border-[#d4af37]'
                        : 'text-[#a8a192] border-transparent hover:text-[#FAF7F2]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'specs' && (
              <div className="space-y-3 text-xs text-[#a8a192] font-light">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProduct.details?.materialOrIngredients && (
                    <p>• <strong className="text-[#FAF7F2] font-normal">Material:</strong> {selectedProduct.details.materialOrIngredients}</p>
                  )}
                  {selectedProduct.details?.origin && (
                    <p>• <strong className="text-[#FAF7F2] font-normal">Origin:</strong> {selectedProduct.details.origin}</p>
                  )}
                  {selectedProduct.details?.volumeOrSize && (
                    <p>• <strong className="text-[#FAF7F2] font-normal">Size / Specs:</strong> {selectedProduct.details.volumeOrSize}</p>
                  )}
                </div>

                {selectedProduct.details?.features && (
                  <div className="space-y-1 pt-1">
                    <p className="text-[#FAF7F2] font-normal">Key Features:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      {selectedProduct.details.features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'care' && (
              <div className="text-xs text-[#a8a192] font-light leading-relaxed bg-white/[0.035] backdrop-blur-md p-4 border border-white/10">
                <p className="text-[#d4af37] uppercase tracking-wider font-semibold mb-1">Recommended Atelier Care:</p>
                <p>{selectedProduct.details?.careInstructions || 'Store in a climate-controlled room. Clean gently with pH-neutral solutions.'}</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="space-y-2.5 max-h-44 overflow-y-auto pr-1">
                  {selectedProduct.reviews.map((rev) => (
                    <div key={rev.id} className="bg-white/[0.035] backdrop-blur-md p-3.5 border border-white/10 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#FAF7F2]">{rev.userName}</span>
                        <span className="text-[10px] text-[#a8a192]">{rev.date}</span>
                      </div>
                      <div className="flex text-[#d4af37]">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#d4af37] text-[#d4af37]" />
                        ))}
                      </div>
                      <p className="text-xs text-[#a8a192] font-light">{rev.comment}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddReview} className="bg-white/[0.035] backdrop-blur-md p-4 border border-white/10 space-y-2">
                  <div className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold">Write an Atelier Review:</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="bg-white/[0.04] backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#d4af37]"
                      required
                    />
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="bg-white/[0.04] backdrop-blur-md border border-white/10 px-3 py-1.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#d4af37] cursor-pointer"
                    >
                      <option value={5} className="bg-[#17171d]">5 Stars - Collector Grade</option>
                      <option value={4} className="bg-[#17171d]">4 Stars - Excellent</option>
                      <option value={3} className="bg-[#17171d]">3 Stars - Satisfactory</option>
                    </select>
                  </div>
                  <textarea
                    placeholder="Share your impressions..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    rows={2}
                    className="w-full bg-white/[0.04] backdrop-blur-md border border-white/10 p-2.5 text-xs text-[#FAF7F2] focus:outline-none focus:border-[#d4af37]"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-semibold text-xs uppercase tracking-widest cursor-pointer shadow-md"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
