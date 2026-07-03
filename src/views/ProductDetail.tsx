import React, { useState } from 'react';
import { Star, ShieldAlert, Truck, Sparkles, Plus, Minus, Heart, ChevronLeft, Send, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
  onProductSelect: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBackToCatalog: () => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

interface Review {
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export default function ProductDetail({
  product,
  relatedProducts,
  onProductSelect,
  onAddToCart,
  onBackToCatalog,
  wishlist,
  onToggleWishlist,
}: ProductDetailProps) {
  const [activeTab, setActiveTab] = useState<'desc' | 'nutrition' | 'ingredients'>('desc');
  const [quantity, setQuantity] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState<'standard' | 'bulk'>( 'standard');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Simulated reviews list
  const [reviews, setReviews] = useState<Review[]>([
    { name: 'Sarah Jenkins', rating: 5, date: 'Oct 12, 2023', comment: 'Absolutely fresh and sweet! Kids loved it.' },
    { name: 'David Miller', rating: 4, date: 'Oct 09, 2023', comment: 'Very high quality, triple washed is so convenient.' }
  ]);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);

  // Clever thumbnail simulation: different zoom/filters of the main image
  const thumbnailStyles = [
    { filter: 'none', label: 'Main Angle' },
    { filter: 'brightness(1.05) contrast(1.02)', label: 'Bright Close' },
    { filter: 'saturate(1.1) brightness(0.98)', label: 'Detail Focus' },
    { filter: 'contrast(0.98) hue-rotate(5deg)', label: 'Alternative Light' }
  ];

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewComment) return;

    const review: Review = {
      name: newReviewName,
      rating: newReviewRating,
      date: 'Just now',
      comment: newReviewComment
    };

    setReviews([review, ...reviews]);
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setShowReviewSuccess(true);
    setTimeout(() => setShowReviewSuccess(false), 3000);
  };

  const currentPrice = selectedUnit === 'bulk' ? product.price * 3.5 : product.price;
  const currentUnit = selectedUnit === 'bulk' ? `Family Pack (${product.unit === 'unit' ? '5 Units' : '3.5 lbs'})` : product.unit;

  return (
    <div className="pb-16 space-y-12" id="product-detail-view">
      {/* Breadcrumb Navigation */}
      <button
        onClick={onBackToCatalog}
        className="flex items-center gap-1.5 text-slate-500 hover:text-emerald-700 text-sm font-semibold transition-colors bg-transparent border-none p-0 cursor-pointer"
        id="detail-back-button"
      >
        <ChevronLeft className="w-4.5 h-4.5" />
        <span>Back to Produce Catalog</span>
      </button>

      {/* Main Split Info Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-sm" id="detail-card-container">
        {/* Left Side: Thumbnail Grid and Main View */}
        <div className="space-y-4">
          <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 relative shadow-inner">
            <img
              src={product.images && product.images.length > 0 ? product.images[selectedImageIndex] : product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-350"
              style={{ filter: (!product.images || product.images.length === 0) ? thumbnailStyles[selectedImageIndex].filter : 'none' }}
              id="detail-main-image"
              referrerPolicy="no-referrer"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-emerald-600 text-white font-extrabold text-[10px] uppercase tracking-wide px-3 py-1 rounded-full shadow">
                {product.badge}
              </span>
            )}
          </div>

          {/* Real or Simulated Thumbnails Carousel */}
          <div className="grid grid-cols-4 gap-3">
            {(product.images && product.images.length > 0 ? product.images : Array(4).fill(product.image)).map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`aspect-square rounded-xl overflow-hidden border-2 bg-slate-50 relative transition-all cursor-pointer ${
                  selectedImageIndex === idx ? 'border-emerald-600 ring-2 ring-emerald-500/10' : 'border-slate-100 hover:border-slate-200'
                }`}
                title={product.images && product.images.length > 0 ? `View angle ${idx + 1}` : thumbnailStyles[idx].label}
              >
                <img
                  src={imgUrl}
                  alt="thumbnail"
                  className="w-full h-full object-cover pointer-events-none"
                  style={{ filter: (!product.images || product.images.length === 0) ? thumbnailStyles[idx].filter : 'none' }}
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Copywriting & Shopping Controls */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 uppercase tracking-wider">
              {product.category} Section
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* Ratings and Reviews counts */}
            <div className="flex items-center space-x-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4.5 h-4.5 ${i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-800">{product.rating}</span>
              <span className="text-slate-300">|</span>
              <span className="text-xs text-slate-400 font-bold">{reviews.length} Verified Orchard Reviews</span>
            </div>

            {/* Detailed price display */}
            <div className="py-2.5">
              <span className="text-3xl font-serif font-black text-slate-900">₹{currentPrice}</span>
              <span className="text-sm text-slate-400 font-semibold uppercase tracking-wider"> /{currentUnit}</span>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Bullet list of features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-slate-50">
              <div className="flex items-center space-x-2.5 text-xs text-slate-600">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Free 30-Min Local Shipping</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs text-slate-600">
                <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Quality Pesticide-Free</span>
              </div>
            </div>

            {/* Toggle unit selections */}
            <div className="space-y-2.5 pt-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Select Purchase Unit</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedUnit('standard')}
                  className={`flex-1 py-3 px-4 rounded-xl border text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    selectedUnit === 'standard'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  By Unit / lb (₹{product.price})
                </button>
                <button
                  onClick={() => setSelectedUnit('bulk')}
                  className={`flex-1 py-3 px-4 rounded-xl border text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    selectedUnit === 'bulk'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Family Bulk Pack (₹{(product.price * 3.5).toFixed(0)})
                </button>
              </div>
            </div>
          </div>

          {/* Action Quantities Toggler and Buy triggers */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3 pt-6 border-t border-slate-100">
            {/* Quantity adjustments */}
            <div className="flex items-center justify-between border border-slate-200 rounded-xl px-4 py-2 shrink-0 bg-slate-50 sm:w-32">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="text-slate-500 hover:text-slate-800 cursor-pointer p-1"
                title="Decrease"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-slate-800 text-sm font-mono">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="text-slate-500 hover:text-slate-800 cursor-pointer p-1"
                title="Increase"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart triggers */}
            <button
              onClick={() => onAddToCart(product, quantity)}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
              id="detail-add-to-cart-btn"
            >
              <span>Add to Basket</span>
              <span className="text-xs bg-emerald-700 px-2 py-0.5 rounded-full font-extrabold">₹{(currentPrice * quantity).toFixed(0)}</span>
            </button>

            {/* Favorite button */}
            <button
              onClick={() => onToggleWishlist(product.id)}
              className="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
              title={wishlist.includes(product.id) ? "Remove from wishlist" : "Save for later"}
            >
              <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs description, Nutrition, Ingredients */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="detail-tabs-section">
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <button
            onClick={() => setActiveTab('desc')}
            className={`px-6 py-4 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
              activeTab === 'desc' ? 'bg-white text-emerald-800 border-b-2 border-emerald-600 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Produce Description
          </button>
          <button
            onClick={() => setActiveTab('nutrition')}
            className={`px-6 py-4 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
              activeTab === 'nutrition' ? 'bg-white text-emerald-800 border-b-2 border-emerald-600 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Nutrition Facts
          </button>
          <button
            onClick={() => setActiveTab('ingredients')}
            className={`px-6 py-4 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
              activeTab === 'ingredients' ? 'bg-white text-emerald-800 border-b-2 border-emerald-600 font-black' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Ingredients List
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'desc' && (
              <motion.div
                key="desc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 text-sm text-slate-600"
              >
                <p>{product.description}</p>
                <p>
                  Sourced straight from certified organic fields. Hand-graded to guarantee there are no bruises or major blemishes, before packaging in a protective cornstarch-based, compostable basket.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-emerald-50/30 border border-emerald-50 rounded-xl space-y-1">
                    <span className="block font-bold text-slate-800 text-xs uppercase tracking-wide">Approximate Weight</span>
                    <span className="text-slate-500 text-sm">{product.approxWeight || '0.75 lbs'}</span>
                  </div>
                  <div className="p-4 bg-emerald-50/30 border border-emerald-50 rounded-xl space-y-1">
                    <span className="block font-bold text-slate-800 text-xs uppercase tracking-wide">Storage Tips</span>
                    <span className="text-slate-500 text-sm">Store in a cool dry drawer or wrap lightly in parchment.</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'nutrition' && (
              <motion.div
                key="nutrition"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto bg-white border-2 border-slate-900 p-6 rounded"
              >
                <h3 className="text-2xl font-black font-serif border-b-8 border-slate-900 pb-1 text-slate-900">Nutrition Facts</h3>
                <div className="text-sm text-slate-800 border-b-2 border-slate-900 py-1.5 flex justify-between">
                  <span>Serving Size:</span>
                  <span className="font-bold">{product.nutrition.servingSize}</span>
                </div>
                <div className="text-3xl font-black font-serif border-b-4 border-slate-900 py-2 text-slate-900">
                  Calories <span className="float-right">{product.nutrition.calories}</span>
                </div>
                <div className="text-xs font-bold text-right border-b border-slate-200 py-1">% Daily Value *</div>
                
                <div className="text-sm text-slate-800 border-b border-slate-200 py-1.5">
                  <strong className="font-bold text-slate-900">Total Fat</strong> {product.nutrition.totalFat}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-200 pl-4 py-1.5">
                  Saturated Fat {product.nutrition.saturatedFat}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-200 pl-4 py-1.5">
                  Monounsaturated Fat {product.nutrition.monounsaturatedFat}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-200 py-1.5">
                  <strong className="font-bold text-slate-900">Cholesterol</strong> {product.nutrition.cholesterol}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-200 py-1.5">
                  <strong className="font-bold text-slate-900">Sodium</strong> {product.nutrition.sodium}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-200 py-1.5">
                  <strong className="font-bold text-slate-900">Total Carbohydrate</strong> {product.nutrition.totalCarbs}
                </div>
                <div className="text-sm text-slate-800 border-b border-slate-900 pl-4 py-1.5">
                  Dietary Fiber {product.nutrition.fiber}
                </div>
                <p className="text-[10px] text-slate-400 mt-3 font-medium leading-tight">
                  * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000 calories a day is used for general nutrition advice.
                </p>
              </motion.div>
            )}

            {activeTab === 'ingredients' && (
              <motion.div
                key="ingredients"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2 text-sm text-slate-600"
              >
                <h4 className="font-bold text-slate-800 uppercase text-xs tracking-wider">Certified Organic Declaration</h4>
                <p className="italic font-serif text-slate-800 text-base">{product.ingredients}</p>
                <p className="pt-4 text-xs text-slate-400">
                  Produced in facility that processes nuts, wheat, and dairy. Contains absolutely no added chemicals, artificial preservatives, synthetic wax Coatings, or food dyes.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Reviews Submission and Listing section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* Write review form */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4 md:col-span-1">
          <h3 className="text-lg font-serif font-bold text-slate-900">Write an Orchard Review</h3>
          <p className="text-xs text-slate-500">Share your culinary experience with this harvest with other local members.</p>
          
          {showReviewSuccess && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>Review successfully published!</span>
            </div>
          )}

          <form onSubmit={handleAddReview} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1" htmlFor="rev-name">Your Name</label>
              <input
                type="text"
                id="rev-name"
                required
                className="block w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                placeholder="Ex. Priya S."
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Star Rating</label>
              <div className="flex text-amber-300 gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setNewReviewRating(star)}
                    className="hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star className={`w-5 h-5 ${star <= newReviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1" htmlFor="rev-comments">Culinary Experience</label>
              <textarea
                id="rev-comments"
                required
                rows={3}
                className="block w-full py-2 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                placeholder="Describe texture, flavor, sweetness..."
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-bold rounded-lg transition-all text-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Submit Review</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Existing reviews */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-lg font-serif font-bold text-slate-900">{reviews.length} Customer Reviews</h3>
          <div className="space-y-4">
            {reviews.map((rev, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 bg-emerald-50 text-emerald-800 font-bold rounded-full flex items-center justify-center text-xs">
                      {rev.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-bold text-xs text-slate-800">{rev.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold">{rev.date}</span>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed italic">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products Grid: "You might also like" */}
      <section className="space-y-6 pt-6 border-t border-slate-100">
        <div>
          <h2 className="text-xl font-serif font-bold text-slate-900">You Might Also Like</h2>
          <p className="text-xs text-slate-500">Fresh organic additions to complement your grocery list selections</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.slice(0, 4).map((prod) => (
            <div
              key={prod.id}
              onClick={() => onProductSelect(prod)}
              className="group bg-white rounded-2xl border border-slate-100 p-3 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-3 relative">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">{prod.category}</span>
                <h4 className="font-bold text-slate-800 text-xs line-clamp-1 group-hover:text-emerald-700 transition-colors">{prod.name}</h4>
                <span className="block font-serif font-black text-slate-900 text-sm">₹{prod.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
