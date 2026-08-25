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
  Package,
  Plus,
  Minus,
  CheckCircle,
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
  const [activeTab, setActiveTab] = useState<'specs' | 'ingredients' | 'care' | 'reviews'>('specs');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!selectedProduct) return null;

  const isWishlisted = isInWishlist(selectedProduct.id);

  // Initialize default variants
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
    setReviewSubmitted(true);
    setNewReviewAuthor('');
    setNewReviewComment('');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={() => setSelectedProduct(null)}
      id="product-detail-modal-overlay"
    >
      <div
        className="relative bg-white border border-slate-200 rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl text-slate-900 my-auto"
        onClick={(e) => e.stopPropagation()}
        id="product-detail-modal"
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-3 right-3 z-20 p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          id="close-product-detail-modal-btn"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column: Image Gallery */}
          <div className="bg-slate-50 p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
            <div className="relative aspect-square w-full rounded overflow-hidden bg-white border border-slate-200">
              <img
                src={selectedProduct.images[activeImageIndex] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="h-full w-full object-cover object-center"
              />
              {selectedProduct.isBestseller && (
                <div className="absolute top-2.5 left-2.5 bg-slate-900 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded shadow flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Bestseller
                </div>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {selectedProduct.images.length > 1 && (
              <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
                {selectedProduct.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-14 h-14 rounded overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-indigo-600 scale-105 shadow-xs'
                        : 'border-slate-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust Assurances Under Image */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200 text-slate-600 text-xs">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="text-[11px] font-medium">Insured Express Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="text-[11px] font-medium">Certified Authentic</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Config & Add to Cart */}
          <div className="p-5 sm:p-6 flex flex-col justify-between space-y-4 max-h-[85vh] overflow-y-auto">
            
            <div className="space-y-3.5">
              
              {/* Category & Ratings */}
              <div className="flex items-center justify-between">
                <span className="uppercase text-[10px] font-bold tracking-widest text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  {selectedProduct.subCategory || selectedProduct.category}
                </span>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <div className="flex items-center text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= Math.round(selectedProduct.rating) ? 'fill-amber-400' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold text-slate-900">{selectedProduct.rating.toFixed(1)}</span>
                  <span className="text-slate-400 text-[11px]">({selectedProduct.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title & Tagline */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
                  {selectedProduct.name}
                </h2>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                  {selectedProduct.tagline}
                </p>
              </div>

              {/* Price & In Stock */}
              <div className="flex items-baseline gap-2.5 py-1.5 border-y border-slate-200">
                <span className="font-bold text-xl sm:text-2xl text-indigo-600 font-mono">
                  {formatPrice(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                )}
                <span className="ml-auto text-[11px] px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold">
                  {selectedProduct.inStock ? 'In Stock' : 'Pre-order'}
                </span>
              </div>

              {/* Variants Selector */}
              {selectedProduct.variants && selectedProduct.variants.length > 0 && (
                <div className="space-y-2.5 pt-0.5">
                  {selectedProduct.variants.map((v) => {
                    const currentSelected = getSelectedVariant(v.name, v.options[0]);
                    return (
                      <div key={v.name} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-slate-700">{v.name}:</span>
                          <span className="text-indigo-600 font-semibold">{currentSelected}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {v.options.map((opt) => {
                            const isOptionActive = currentSelected === opt;
                            return (
                              <button
                                key={opt}
                                onClick={() => handleVariantSelect(v.name, opt)}
                                className={`px-2.5 py-1 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                                  isOptionActive
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Quantity Stepper */}
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs font-bold text-slate-700">Quantity:</span>
                <div className="flex items-center bg-slate-100 border border-slate-200 rounded overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-slate-900 font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-slate-500">
                  Total: <strong className="text-indigo-600 font-mono">{formatPrice(selectedProduct.price * quantity)}</strong>
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  id="modal-add-to-bag-btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  id="modal-buy-now-btn"
                >
                  <span>Instant Checkout</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className={`p-2.5 rounded border transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'bg-rose-50 text-rose-600 border-rose-300'
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:text-rose-600 hover:bg-slate-200'
                  }`}
                  title={isWishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
                  id="modal-wishlist-btn"
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600' : ''}`} />
                </button>
              </div>

              {/* Tabs: Specifications, Ingredients, Care, Reviews */}
              <div className="pt-3 border-t border-slate-200">
                <div className="flex border-b border-slate-200 gap-3 text-xs font-semibold">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'specs'
                        ? 'border-indigo-600 text-indigo-600 font-bold'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('ingredients')}
                    className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'ingredients'
                        ? 'border-indigo-600 text-indigo-600 font-bold'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Specs / Formulation
                  </button>
                  <button
                    onClick={() => setActiveTab('care')}
                    className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'care'
                        ? 'border-indigo-600 text-indigo-600 font-bold'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Origin & Care
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                      activeTab === 'reviews'
                        ? 'border-indigo-600 text-indigo-600 font-bold'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    Reviews ({selectedProduct.reviews.length})
                  </button>
                </div>

                <div className="py-2.5 text-xs text-slate-600 space-y-2 leading-relaxed">
                  {activeTab === 'specs' && (
                    <div className="space-y-2">
                      <p>{selectedProduct.description}</p>
                      {selectedProduct.details.features && (
                        <ul className="space-y-1 mt-1.5">
                          {selectedProduct.details.features.map((f, i) => (
                            <li key={i} className="flex items-center gap-1.5 text-slate-700">
                              <CheckCircle className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {activeTab === 'ingredients' && (
                    <div className="space-y-2 bg-slate-50 p-2.5 rounded border border-slate-200">
                      <div>
                        <strong className="text-slate-800 block mb-0.5">Materials / Formulation:</strong>
                        <p className="text-slate-600">{selectedProduct.details.materialOrIngredients || 'Premium grade proprietary artisan craftsmanship.'}</p>
                      </div>
                      {selectedProduct.details.volumeOrSize && (
                        <div className="pt-1.5 border-t border-slate-200">
                          <strong className="text-slate-800 block mb-0.5">Dimensions & Capacity:</strong>
                          <p className="text-slate-600">{selectedProduct.details.volumeOrSize}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'care' && (
                    <div className="space-y-2 bg-slate-50 p-2.5 rounded border border-slate-200">
                      <div>
                        <strong className="text-slate-800 block mb-0.5">Artisan Origin:</strong>
                        <p className="text-slate-600">{selectedProduct.details.origin || 'Masterfully crafted in Europe and West Africa.'}</p>
                      </div>
                      <div className="pt-1.5 border-t border-slate-200">
                        <strong className="text-slate-800 block mb-0.5">Care Instructions:</strong>
                        <p className="text-slate-600">{selectedProduct.details.careInstructions || 'Handle with luxury care.'}</p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-2.5">
                      {/* Add Review Form */}
                      <form onSubmit={handleAddReview} className="bg-slate-50 p-2.5 rounded border border-slate-200 space-y-1.5">
                        <div className="font-bold text-slate-800 text-xs">Leave a Customer Review</div>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={newReviewAuthor}
                            onChange={(e) => setNewReviewAuthor(e.target.value)}
                            required
                            className="bg-white text-slate-900 px-2 py-1 rounded text-xs border border-slate-300 flex-1"
                          />
                          <select
                            value={newReviewRating}
                            onChange={(e) => setNewReviewRating(Number(e.target.value))}
                            className="bg-white text-slate-900 font-semibold px-2 py-1 rounded text-xs border border-slate-300 cursor-pointer"
                          >
                            <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                            <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                            <option value={3}>⭐⭐⭐ (3/5)</option>
                          </select>
                        </div>
                        <textarea
                          placeholder="How did you like this item?"
                          value={newReviewComment}
                          onChange={(e) => setNewReviewComment(e.target.value)}
                          required
                          rows={2}
                          className="w-full bg-white text-slate-900 p-2 rounded text-xs border border-slate-300"
                        />
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1 rounded text-xs transition-colors cursor-pointer"
                        >
                          Submit Review
                        </button>
                        {reviewSubmitted && (
                          <span className="text-emerald-600 text-xs ml-2 font-semibold">Review posted!</span>
                        )}
                      </form>

                      {/* Review Items */}
                      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                        {selectedProduct.reviews.map((rev) => (
                          <div key={rev.id} className="bg-slate-50 p-2 rounded border border-slate-200">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-800">{rev.userName}</span>
                                {rev.verified && (
                                  <span className="text-[9px] text-emerald-700 bg-emerald-50 px-1 py-0.2 rounded font-semibold border border-emerald-200">
                                    Verified Buyer
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400">{rev.date}</span>
                            </div>
                            <div className="flex items-center text-amber-400 my-0.5">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${s <= rev.rating ? 'fill-amber-400' : 'text-slate-300'}`}
                                />
                              ))}
                            </div>
                            <p className="text-slate-600 text-xs">{rev.comment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
