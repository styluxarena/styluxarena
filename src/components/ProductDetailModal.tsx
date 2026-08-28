import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Truck,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Plus,
  Minus,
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
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'specs' | 'care' | 'reviews'>('specs');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  if (!selectedProduct) return null;

  const isWishlisted = isInWishlist(selectedProduct.id);

  const getSelectedVariant = (variantName: string, defaultOption: string) => {
    return selectedVariants[variantName] || defaultOption;
  };

  const handleVariantSelect = (variantName: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [variantName]: option }));
  };

  const handleAddToCart = () => {
    const finalVariants: Record<string, string> = { ...selectedVariants };
    if (selectedProduct.variants) {
      selectedProduct.variants.forEach((v) => {
        if (!finalVariants[v.name] && v.options.length > 0) {
          finalVariants[v.name] = v.options[0];
        }
      });
    }
    addToCart(selectedProduct, quantity, finalVariants);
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
  };

  const discountPercent =
    selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price
      ? Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)
      : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={() => setSelectedProduct(null)}
      id="product-detail-modal-overlay"
    >
      <div
        className="relative bg-white border border-pink-200 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
        id="product-detail-modal"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-pink-100/80 text-pink-700 hover:text-white hover:bg-pink-600 transition-colors cursor-pointer"
          id="close-product-modal-btn"
          aria-label="Close product modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-8 max-h-[90vh] overflow-y-auto">
          
          {/* Left Column: Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-pink-50 border border-pink-200 shadow-inner">
              <img
                src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center"
              />
              {discountPercent && (
                <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                  Save {discountPercent}%
                </span>
              )}
            </div>

            {/* Thumbnail selector */}
            {selectedProduct.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-pink-500 ring-2 ring-pink-500/30 scale-95'
                        : 'border-pink-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Assurance Badges */}
            <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-pink-50/80 border border-pink-200">
                <Truck className="w-4 h-4 text-pink-600 shrink-0" />
                <span className="font-semibold">Fast Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-pink-50/80 border border-pink-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">100% Virgin Hair</span>
              </div>
            </div>
          </div>

          {/* Right Column: Info & Actions */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-pink-700 uppercase tracking-wider bg-pink-100 px-3 py-1 rounded-full border border-pink-300">
                  {selectedProduct.brand || selectedProduct.category}
                </span>

                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(selectedProduct.rating) ? 'fill-yellow-400' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 ml-1">{selectedProduct.rating}</span>
                  <span className="text-xs text-slate-500">({selectedProduct.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {selectedProduct.name}
              </h2>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 p-3.5 bg-pink-50/70 rounded-2xl border border-pink-200">
                <span className="text-2xl sm:text-3xl font-black text-pink-600">
                  {formatPrice(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-sm text-slate-400 line-through font-semibold">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                )}
                {discountPercent && (
                  <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-md border border-emerald-300">
                    Save {formatPrice(selectedProduct.originalPrice! - selectedProduct.price)}
                  </span>
                )}
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {selectedProduct.description}
              </p>

              {/* Variants Selector */}
              {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-pink-100">
                  {selectedProduct.variants.map((variant) => {
                    const currentSelected = getSelectedVariant(variant.name, variant.options[0]);
                    return (
                      <div key={variant.name} className="space-y-1.5">
                        <div className="text-xs font-bold text-slate-700 flex justify-between">
                          <span>{variant.name}:</span>
                          <span className="text-pink-600 font-extrabold">{currentSelected}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {variant.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleVariantSelect(variant.name, opt)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                currentSelected === opt
                                  ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md shadow-pink-500/20'
                                  : 'bg-pink-50 text-slate-700 border border-pink-200 hover:border-pink-400'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 pt-2">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center bg-pink-50 border border-pink-200 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 rounded-lg hover:bg-pink-100 text-slate-700 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-black text-slate-900 font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 rounded-lg hover:bg-pink-100 text-slate-700 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-pink-100">
              <div className="flex gap-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 hover:from-pink-600 hover:to-rose-700 text-white font-extrabold py-3.5 px-4 rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-pink-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(selectedProduct)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    isWishlisted
                      ? 'bg-pink-50 border-pink-500 text-pink-600 shadow-sm'
                      : 'bg-pink-50/50 border-pink-200 text-slate-400 hover:text-pink-600 hover:border-pink-300'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-pink-600 text-pink-600' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98"
              >
                <span>Instant Checkout</span>
                <ChevronRight className="w-4 h-4 text-pink-400" />
              </button>
            </div>

          </div>

        </div>

        {/* Tab Details (Specs, Care, Reviews) */}
        <div className="border-t border-pink-100 bg-pink-50/40 p-5 sm:p-8">
          <div className="flex border-b border-pink-200 gap-6 mb-4 overflow-x-auto no-scrollbar">
            {[
              { id: 'specs', label: 'Specifications & Materials' },
              { id: 'care', label: 'Care Instructions' },
              { id: 'reviews', label: `Customer Reviews (${selectedProduct.reviewCount})` },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`pb-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap uppercase tracking-wider ${
                  activeTab === t.id
                    ? 'border-pink-500 text-pink-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'specs' && (
            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProduct.specs?.material && (
                  <p>• <strong className="font-bold text-slate-900">Material:</strong> {selectedProduct.specs.material}</p>
                )}
                {selectedProduct.specs?.origin && (
                  <p>• <strong className="font-bold text-slate-900">Origin:</strong> {selectedProduct.specs.origin}</p>
                )}
                {selectedProduct.specs?.weight && (
                  <p>• <strong className="font-bold text-slate-900">Weight:</strong> {selectedProduct.specs.weight}</p>
                )}
                {selectedProduct.specs?.density && (
                  <p>• <strong className="font-bold text-slate-900">Density:</strong> {selectedProduct.specs.density}</p>
                )}
              </div>
              {selectedProduct.specs?.features && (
                <div className="space-y-1 pt-1">
                  <p className="font-bold text-slate-900">Key Features:</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-700">
                    {selectedProduct.specs.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'care' && (
            <div className="text-xs text-slate-700 leading-relaxed bg-white p-4 rounded-2xl border border-pink-200">
              <p className="font-bold text-pink-600 mb-1">Recommended Care Guidelines:</p>
              <p>{selectedProduct.specs?.careInstructions || 'Store in a cool, dry place on a wig stand. Wash gently with sulfate-free shampoo.'}</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="space-y-2.5 max-h-44 overflow-y-auto pr-1">
                {selectedProduct.reviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-3.5 rounded-2xl border border-pink-200 space-y-1 shadow-xs">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{rev.userName}</span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-700">{rev.comment}</p>
                  </div>
                ))}
              </div>

              {/* Add review form */}
              <form onSubmit={handleAddReview} className="bg-white p-4 rounded-2xl border border-pink-200 space-y-2">
                <div className="text-xs font-bold text-slate-900">Write a Review:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    className="bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                    required
                  />
                  <select
                    value={newReviewRating}
                    onChange={(e) => setNewReviewRating(Number(e.target.value))}
                    className="bg-pink-50/50 border border-pink-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                  >
                    <option value={5}>5 Stars - Flawless Quality</option>
                    <option value={4}>4 Stars - Great</option>
                    <option value={3}>3 Stars - Average</option>
                  </select>
                </div>
                <textarea
                  placeholder="Share your thoughts about this item..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  rows={2}
                  className="w-full bg-pink-50/50 border border-pink-200 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-pink-500"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold rounded-xl text-xs hover:from-pink-600 hover:to-rose-700 cursor-pointer shadow-sm"
                >
                  Submit Review
                </button>
              </form>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
