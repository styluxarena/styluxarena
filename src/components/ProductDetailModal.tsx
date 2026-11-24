import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShop } from '../context/ShopContext';
import { modalVariants, backdropVariants, buttonTapPreset } from '../utils/motion';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  ImageOff,
  Check,
  SlidersHorizontal,
  Info,
  MessageSquare,
} from 'lucide-react';

const WHATSAPP_NUMBER = '2347030343722';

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
    theme,
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [imgError, setImgError] = useState(false);
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Collapsible Sections (collapsed by default for clean mobile-first UX)
  const [showOptions, setShowOptions] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  // Reset state & pre-select defaults whenever product changes
  useEffect(() => {
    if (selectedProduct) {
      setActiveImageIndex(0);
      setQuantity(1);
      setImgError(false);
      setShowOptions(false);
      setShowDetails(false);
      setShowReviews(false);
      const defaults: Record<string, string> = {};
      selectedProduct.variants?.forEach((v) => {
        if (v.options.length > 0) defaults[v.name] = v.options[0];
      });
      setSelectedVariants(defaults);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const isWishlisted = isInWishlist(selectedProduct.id);
  const isLight = theme === 'light';

  const getSelectedVariant = (variantName: string, defaultOption: string) => {
    return selectedVariants[variantName] || defaultOption;
  };

  const handleVariantSelect = (variantName: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [variantName]: option }));
  };

  const computeVariantPrice = (): number => {
    let price = selectedProduct.price;
    const length =
      selectedVariants['Hair Length'] ||
      selectedProduct.variants?.find((v) => v.name === 'Hair Length')?.options[0];
    if (length?.includes('24 inches')) price += 40;
    else if (length?.includes('28 inches')) price += 80;
    else if (length?.includes('32 inches')) price += 120;

    const density =
      selectedVariants['Cap Size & Density'] ||
      selectedProduct.variants?.find((v) => v.name === 'Cap Size & Density')?.options[0];
    if (density?.includes('250%')) price += 50;

    return Math.max(1, price);
  };

  const currentUnitPrice = computeVariantPrice();

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity, selectedVariants, currentUnitPrice);
    setAddedAnimation(true);
    addToast({
      title: 'Added to Bag',
      message: `${quantity}x ${selectedProduct.name} added to your bag.`,
      type: 'success',
    });
    setTimeout(() => setAddedAnimation(false), 1800);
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
      title: 'Review Added',
      message: 'Thank you for sharing your feedback.',
      type: 'success',
    });
  };

  const selectedSummaryText = [
    ...(selectedProduct.variants?.map((v) => getSelectedVariant(v.name, v.options[0])) || []),
    `Qty: ${quantity}`,
  ].join(' · ');

  const whatsappProductUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello Stylux Arena! I'm interested in *${selectedProduct.name}* (${formatPrice(currentUnitPrice)}, ${selectedSummaryText}).`
  )}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 overflow-y-auto flex items-end sm:items-center justify-center p-0 sm:p-6"
        id="product-detail-modal-overlay"
      >
        {/* Backdrop */}
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Container: Mobile bottom-sheet style, Desktop centered card */}
        <motion.div
          layoutId={`product-card-${selectedProduct.id}`}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
          id="product-detail-modal"
          role="dialog"
          aria-modal="true"
          className={`relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border shadow-2xl ${
            isLight
              ? 'bg-[#faf9f6] border-black/10 text-[#17161a]'
              : 'bg-[#14141a]/95 backdrop-blur-2xl border-white/15 text-[#FAF7F2]'
          }`}
        >
          {/* Close & Wishlist Header Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 border-b border-black/5 dark:border-white/10 backdrop-blur-xl bg-inherit">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#d4af37] font-semibold">
              {selectedProduct.subCategory || selectedProduct.category}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleWishlist(selectedProduct.id)}
                aria-label="Save to wishlist"
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]'
                    : isLight
                    ? 'border-black/10 text-black/60 hover:text-black'
                    : 'border-white/15 text-white/70 hover:text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                id="close-product-modal-btn"
                aria-label="Close product modal"
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  isLight
                    ? 'border-black/10 text-black/70 hover:bg-black/5'
                    : 'border-white/15 text-white/75 hover:bg-white/10'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-6">
            {/* Top Grid: Compact Photo + Essential Info + Immediate CTA */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-start">
              {/* Photo Column */}
              <div className="md:col-span-5 space-y-2.5">
                <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-2xl overflow-hidden bg-black/15 border border-black/10 dark:border-white/10">
                  {!imgError ? (
                    <img
                      src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                      alt={selectedProduct.name}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                      <ImageOff className="w-8 h-8 opacity-40 mb-1" />
                      <span className="text-xs font-mono text-[#d4af37]">Stylux Arena</span>
                    </div>
                  )}
                </div>

                {selectedProduct.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {selectedProduct.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveImageIndex(idx);
                          setImgError(false);
                        }}
                        className={`w-12 h-12 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                          activeImageIndex === idx
                            ? 'border-[#d4af37]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Essential Decision Column */}
              <div className="md:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="font-headline text-xl sm:text-2xl font-bold leading-snug">
                    {selectedProduct.name}
                  </h2>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-black/70' : 'text-white/75'}`}>
                    {selectedProduct.tagline}
                  </p>
                </div>

                {/* Price + Rating Row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-[#d4af37]">
                      {formatPrice(currentUnitPrice)}
                    </span>
                    {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                      <span className={`font-mono text-sm line-through ${isLight ? 'text-black/40' : 'text-white/40'}`}>
                        {formatPrice(selectedProduct.originalPrice + (currentUnitPrice - selectedProduct.price))}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs">
                    <Star className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                    <span className="font-semibold">{selectedProduct.rating}</span>
                    <span className={isLight ? 'text-black/55' : 'text-white/55'}>
                      ({selectedProduct.reviewCount})
                    </span>
                  </div>
                </div>

                {/* Default Selection Bar (Expandable to Customize) */}
                <div
                  className={`rounded-2xl border overflow-hidden ${
                    isLight ? 'border-black/10 bg-black/[0.025]' : 'border-white/10 bg-white/[0.04]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setShowOptions(!showOptions)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <SlidersHorizontal className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <div className="truncate text-xs">
                        <span className={isLight ? 'text-black/60' : 'text-white/60'}>Selected: </span>
                        <strong className="font-semibold">{selectedSummaryText}</strong>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#d4af37] font-semibold flex items-center gap-1 shrink-0">
                      <span>{showOptions ? 'Hide' : 'Change'}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showOptions ? 'rotate-180' : ''}`} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {showOptions && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden border-t border-black/10 dark:border-white/10"
                      >
                        <div className="p-4 space-y-4">
                          {selectedProduct.variants?.map((v) => (
                            <div key={v.name} className="space-y-1.5">
                              <label className="text-[11px] font-mono uppercase tracking-wider opacity-70 block">
                                {v.name}
                              </label>
                              <div className="flex flex-wrap gap-1.5">
                                {v.options.map((opt) => {
                                  const isSelected = getSelectedVariant(v.name, v.options[0]) === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => handleVariantSelect(v.name, opt)}
                                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                                        isSelected
                                          ? 'bg-[#d4af37] text-[#121216] border-[#d4af37]'
                                          : isLight
                                          ? 'bg-white border-black/10 text-black/80 hover:border-black/30'
                                          : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ))}

                          <div className="flex items-center justify-between pt-1">
                            <span className="text-xs font-mono uppercase tracking-wider opacity-70">Quantity</span>
                            <div
                              className={`flex items-center rounded-full border ${
                                isLight ? 'border-black/15 bg-white' : 'border-white/15 bg-white/5'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="p-2 hover:text-[#d4af37] cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-3 text-xs font-mono font-bold">{quantity}</span>
                              <button
                                type="button"
                                onClick={() => setQuantity(quantity + 1)}
                                className="p-2 hover:text-[#d4af37] cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Primary Actions: Immediate 1-Tap Add to Bag + Checkout / WhatsApp */}
                <div className="space-y-2.5 pt-1">
                  <motion.button
                    type="button"
                    {...buttonTapPreset}
                    onClick={handleAddToCart}
                    className="w-full py-3.5 px-6 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-[#121216] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_6px_20px_rgba(212,175,55,0.3)] cursor-pointer transition-all"
                  >
                    {addedAnimation ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Bag · {formatPrice(currentUnitPrice * quantity)}</span>
                      </>
                    )}
                  </motion.button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className={`py-3 px-4 rounded-full border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isLight
                          ? 'border-black/15 bg-black/[0.04] hover:bg-black/[0.08] text-[#17161a]'
                          : 'border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white'
                      }`}
                    >
                      <span>Checkout</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#d4af37]" />
                    </button>

                    <a
                      href={whatsappProductUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`py-3 px-4 rounded-full border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                        isLight
                          ? 'border-black/15 bg-black/[0.04] hover:bg-black/[0.08] text-[#17161a]'
                          : 'border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white'
                      }`}
                    >
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Collapsible Extra Details & Reviews */}
            <div className="space-y-2.5 pt-3 border-t border-black/10 dark:border-white/10">
              {/* Collapsible Details & Care */}
              <div
                className={`rounded-2xl border overflow-hidden ${
                  isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowDetails(!showDetails)}
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Info className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Product Details &amp; Care</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {showDetails && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-black/10 dark:border-white/10"
                    >
                      <div className={`p-4 space-y-2.5 text-xs leading-relaxed ${isLight ? 'text-black/75' : 'text-white/75'}`}>
                        <p>{selectedProduct.description}</p>
                        {selectedProduct.details?.materialOrIngredients && (
                          <p>
                            <strong className="font-semibold">Material:</strong> {selectedProduct.details.materialOrIngredients}
                          </p>
                        )}
                        {selectedProduct.details?.careInstructions && (
                          <p>
                            <strong className="font-semibold">Care:</strong> {selectedProduct.details.careInstructions}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Collapsible Reviews */}
              <div
                className={`rounded-2xl border overflow-hidden ${
                  isLight ? 'border-black/10 bg-black/[0.02]' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setShowReviews(!showReviews)}
                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Customer Reviews ({selectedProduct.reviewCount})</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showReviews ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence initial={false}>
                  {showReviews && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-black/10 dark:border-white/10"
                    >
                      <div className="p-4 space-y-4">
                        <div className="space-y-2.5">
                          {selectedProduct.reviews.map((rev) => (
                            <div
                              key={rev.id}
                              className={`p-3 rounded-xl border text-xs space-y-1 ${
                                isLight ? 'border-black/10 bg-white' : 'border-white/10 bg-white/[0.03]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-semibold">{rev.userName}</span>
                                <span className="text-[10px] opacity-55">{rev.date}</span>
                              </div>
                              <p className="opacity-80">{rev.comment}</p>
                            </div>
                          ))}
                        </div>

                        <form onSubmit={handleAddReview} className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider">Leave a review</span>
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() => setNewReviewRating(star)}
                                  className="cursor-pointer"
                                >
                                  <Star
                                    className={`w-3.5 h-3.5 ${
                                      star <= newReviewRating ? 'fill-[#d4af37] text-[#d4af37]' : 'opacity-30'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          <input
                            type="text"
                            placeholder="Your name"
                            value={newReviewAuthor}
                            onChange={(e) => setNewReviewAuthor(e.target.value)}
                            className={`w-full px-3 py-2 rounded-xl border text-xs outline-none ${
                              isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                            }`}
                          />
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Write a short comment..."
                              value={newReviewComment}
                              onChange={(e) => setNewReviewComment(e.target.value)}
                              className={`flex-1 px-3 py-2 rounded-xl border text-xs outline-none ${
                                isLight ? 'border-black/15 bg-white text-black' : 'border-white/15 bg-white/5 text-white'
                              }`}
                            />
                            <button
                              type="submit"
                              className="px-4 py-2 rounded-xl bg-[#d4af37] text-[#121216] font-bold text-xs uppercase cursor-pointer"
                            >
                              Post
                            </button>
                          </div>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
