import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Heart, ArrowRight, Sparkles, Clock, ShieldCheck, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { CATEGORIES } from '../data';

interface StorefrontProps {
  products: Product[];
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  searchQuery: string;
  onProductSelect: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (productId: string) => void;
}

export default function Storefront({
  products,
  categoryFilter,
  setCategoryFilter,
  searchQuery,
  onProductSelect,
  onAddToCart,
  wishlist,
  onToggleWishlist,
}: StorefrontProps) {
  // Deal Countdown Timer
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  const [addedPopup, setAddedPopup] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter products by category & search query
  const filteredProducts = products.filter((prod) => {
    const matchesCategory = categoryFilter === 'All' || prod.category === categoryFilter;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(id);
  };

  const handleAddToCartWithEffect = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedPopup(product.id);
    setTimeout(() => {
      setAddedPopup(null);
    }, 1500);
  };

  // Format time padding
  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="space-y-12 pb-16" id="storefront-view">
      {/* 1. HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 text-white shadow-xl" id="storefront-hero">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          {/* Left Text */}
          <div className="space-y-6 max-w-xl md:text-left text-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-800/60 border border-emerald-700/60 rounded-full text-xs font-bold text-emerald-300 uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Orchard Harvest of the Week</span>
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight">
              Freshness Delivered <br className="hidden sm:inline" />To Your <span className="text-emerald-400">Doorstep.</span>
            </h1>
            <p className="text-emerald-100/80 text-base sm:text-lg">
              No middle cold storage. We harvest organic crops daily and dispatch straight to your kitchen table within minutes. Fully certified pesticide-free.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                onClick={() => setCategoryFilter('All')}
                className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-full transition-all flex items-center gap-2 shadow-lg hover:shadow-emerald-500/20 shadow-emerald-500/10 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Shop Catalog</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
              <a
                href="#how-it-works"
                className="px-6 py-3.5 border border-emerald-700 hover:border-emerald-500 hover:bg-emerald-800/30 text-white font-semibold rounded-full transition-all text-sm cursor-pointer"
              >
                How It Works
              </a>
            </div>

            {/* Micro badges */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-emerald-800/50">
              <div>
                <span className="block text-2xl font-bold font-serif text-emerald-400">100%</span>
                <span className="text-xs text-emerald-200/60 font-medium">Bio-Organic Certified</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-emerald-400">30 Min</span>
                <span className="text-xs text-emerald-200/60 font-medium">Hyperlocal Delivery</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-emerald-400">14K+</span>
                <span className="text-xs text-emerald-200/60 font-medium">Subscribed Families</span>
              </div>
            </div>
          </div>

          {/* Right Floating Banner Image */}
          <div className="relative w-full max-w-sm shrink-0 md:block hidden">
            <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* Main veggie render */}
            <motion.img
              initial={{ y: 10 }}
              animate={{ y: -10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 3.5, ease: 'easeInOut' }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6JGAd9ahhFTq3S4HBnYfhRqk6QesOj7WU5ame7Nqwn1IukKJdG1z7adnbIaqeGJo4LCx8EObDTAi7Kcb6uRBJVnnk0NL02OdfwTKsVSUgKoNvklJetPH-JDed1lIzo52Hu2ukl1lhlQgDgxOCl23lknml3J5vw2_C7txcqMTbQONmH3-2OU9Dn-LN1HXUArvranySZDo6VVoOBJGB56LXhO8j_Xw2kGv8RdakU6I6TFvAKwPhd0oJ"
              alt="Farm Veggies"
              className="w-full h-auto object-contain rounded-3xl drop-shadow-2xl relative z-10"
            />

            {/* Delivery floating capsule */}
            <motion.div
              initial={{ x: -10 }}
              animate={{ x: 10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 -left-6 bg-white/95 backdrop-blur text-slate-800 p-3 rounded-2xl shadow-xl flex items-center space-x-2.5 z-20 border border-emerald-100"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                <Clock className="w-4 h-4 animate-spin-slow" />
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Estimated Time</span>
                <span className="block text-xs font-extrabold text-slate-800">30 Min Delivery</span>
              </div>
            </motion.div>

            {/* Quality pill */}
            <motion.div
              initial={{ x: 10 }}
              animate={{ x: -10 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 4.5, ease: 'easeInOut' }}
              className="absolute -bottom-4 -right-4 bg-emerald-500 text-slate-950 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 z-20 font-bold text-xs"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Pesticide Free Guaranteed</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC CATEGORIES GRID */}
      <section className="space-y-4" id="storefront-categories-grid">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-serif font-black text-slate-800 tracking-tight">Explore Fresh Departments</h2>
            <p className="text-sm text-slate-500">Pick from our premium, handselected departments from partners farms</p>
          </div>
          <button 
            onClick={() => setCategoryFilter('All')} 
            className="text-emerald-700 text-sm font-semibold hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <span>View All Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              onClick={() => setCategoryFilter(cat.name)}
              className={`group p-4 bg-white rounded-2xl border text-center transition-all duration-300 cursor-pointer flex flex-col items-center gap-3 ${
                categoryFilter === cat.name
                  ? 'border-emerald-600 bg-emerald-50/20 shadow-md translate-y-[-4px]'
                  : 'border-slate-100 hover:border-slate-200 hover:shadow-md hover:translate-y-[-2px]'
              }`}
            >
              <div className="w-20 h-20 rounded-full overflow-hidden bg-slate-100 relative shadow-inner">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div>
                <span className="block font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors">{cat.name}</span>
                <span className="text-[10px] text-slate-400 font-medium">Farm fresh options</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WEEKLY ORGANIC DEALS (COUNTDOWN BAR) */}
      <section className="p-8 rounded-3xl bg-amber-50 border border-amber-200/60 grid grid-cols-1 md:grid-cols-2 items-center gap-8 shadow-sm" id="storefront-weekly-deals">
        <div className="space-y-4 text-center md:text-left">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-200/50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800 uppercase tracking-wide">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>Flash Deal</span>
          </span>
          <h2 className="text-3xl font-serif font-bold text-slate-800 leading-tight">Weekly Organic Citrus & Produce Deal</h2>
          <p className="text-slate-600 text-sm max-w-md">
            Save up to 35% on coastal harvests. These prices are strictly limited and will refresh as soon as the current shipment is fully allocated.
          </p>

          {/* Countdown Clock UI */}
          <div className="flex justify-center md:justify-start items-center space-x-3 pt-2">
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-xl px-3 py-2 rounded-xl shadow shadow-inner">
                {pad(timeLeft.hours)}
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Hours</span>
            </div>
            <span className="text-slate-800 font-bold text-xl mb-5">:</span>
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-xl px-3 py-2 rounded-xl shadow shadow-inner">
                {pad(timeLeft.minutes)}
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Mins</span>
            </div>
            <span className="text-slate-800 font-bold text-xl mb-5">:</span>
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-xl px-3 py-2 rounded-xl shadow shadow-inner">
                {pad(timeLeft.seconds)}
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Secs</span>
            </div>
          </div>
        </div>

        {/* Promo veggies preview on right */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvM9gDFpLmb0Gm8WU_wEXi-DLbPZP9SSzaX-A-k8uS1Ne7NEmL1EAseU1FltMM8OLpvyya9k9_LYqie35SOpfoaltlwMSToJpfK1fRnkSpN-LTBHYpdEGFd3-0TOQ55YJl-OMRho7U6cqLmvmW5tDZtDYkPg1_mO-MP6CruaHOUQPewT39UyS2yisu0QqN2-50IP-Na735s6emtpr2JXdlJKbgtKZlGIlJJx5UcaRJBa8C98vIR1Q3"
            alt="Organic deals produce"
            className="w-full max-w-xs object-contain drop-shadow-xl rounded-2xl relative z-10 hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS GRID */}
      <section className="space-y-6" id="featured-products-catalog">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-serif font-black text-slate-800 tracking-tight">
              Featured {categoryFilter === 'All' ? 'Farm Products' : `${categoryFilter} Catalog`}
            </h2>
            <p className="text-sm text-slate-500">Live stock updates direct from cold packing centers in Silicon Valley</p>
          </div>
          <div className="text-xs text-slate-400 font-semibold self-start sm:self-auto bg-slate-100 px-3 py-1.5 rounded-full">
            Showing <strong className="text-slate-700">{filteredProducts.length}</strong> items
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-100 shadow-inner">
            <p className="text-slate-400 text-base font-semibold mb-2">No fresh products found matching your search</p>
            <p className="text-slate-400 text-xs">Try selecting 'All Produce' or modifying your search terms.</p>
            <button
              onClick={() => setCategoryFilter('All')}
              className="mt-4 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-full shadow transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                onClick={() => onProductSelect(prod)}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/80 overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative aspect-square bg-slate-50 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Heart / Wishlist toggler */}
                  <button
                    onClick={(e) => toggleWishlist(prod.id, e)}
                    className="absolute top-3.5 right-3.5 p-2 bg-white/90 backdrop-blur rounded-full text-slate-500 hover:text-rose-500 hover:bg-white shadow transition-colors cursor-pointer"
                    title={wishlist.includes(prod.id) ? "Remove from wishlist" : "Save for later"}
                  >
                    <Heart className={`w-4 h-4 ${wishlist.includes(prod.id) ? 'text-rose-500 fill-rose-500' : ''}`} />
                  </button>

                  {/* Badges */}
                  {prod.badge && (
                    <span className="absolute top-3.5 left-3.5 bg-emerald-600 text-white font-bold tracking-wide uppercase text-[9px] px-2.5 py-1 rounded-full shadow-sm">
                      {prod.badge}
                    </span>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">{prod.category}</span>
                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors line-clamp-2 leading-tight">
                      {prod.name}
                    </h3>
                    
                    {/* Star ratings */}
                    <div className="flex items-center space-x-1">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < Math.floor(prod.rating) ? 'fill-amber-400' : 'text-slate-200'}`} 
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold">({prod.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Cost & Add to Cart button */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-4 shrink-0">
                    <div>
                      <span className="block text-lg font-serif font-black text-slate-900 leading-none">₹{prod.price}</span>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase mt-0.5">/{prod.unit}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(prod.id);
                        }}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                          wishlist.includes(prod.id)
                            ? 'bg-rose-50 border-rose-200 text-rose-600'
                            : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50/50'
                        }`}
                        title={wishlist.includes(prod.id) ? 'Saved' : 'Save for later'}
                      >
                        <Heart className={`w-4 h-4 ${wishlist.includes(prod.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => handleAddToCartWithEffect(prod, e)}
                        className="px-3.5 py-2.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white rounded-xl transition-all font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm relative overflow-hidden"
                      >
                        <AnimatePresence mode="wait">
                          {addedPopup === prod.id ? (
                            <motion.div
                              key="added"
                              initial={{ y: 20 }}
                              animate={{ y: 0 }}
                              exit={{ y: -20 }}
                              className="flex items-center gap-1"
                            >
                              <Check className="w-4 h-4 text-emerald-300" />
                              <span>Added</span>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="cart"
                              initial={{ y: 20 }}
                              animate={{ y: 0 }}
                              exit={{ y: -20 }}
                              className="flex items-center gap-1.5"
                            >
                              <ShoppingCart className="w-4 h-4 shrink-0" />
                              <span>Add</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 5. CUSTOMER REVIEWS SECTION */}
      <section className="space-y-6" id="customer-reviews-bento">
        <div>
          <h2 className="text-2xl font-serif font-black text-slate-800 tracking-tight">Our Customers Are Loving FoodMart</h2>
          <p className="text-sm text-slate-500">Read verified reviews from local Silicon Valley and Oakland families</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-100 text-amber-800 rounded-full flex items-center justify-center font-bold text-sm">
                MK
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Manish Kapoor</h4>
                <span className="text-[10px] text-slate-400 block font-medium">Verified Plus Member</span>
              </div>
            </div>
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "The Artisanal Sourdough is truly amazing. We receive it warm most mornings! Also, their customer service is quick and responsive."
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-rose-100 text-rose-800 rounded-full flex items-center justify-center font-bold text-sm">
                AL
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Ananya L.</h4>
                <span className="text-[10px] text-slate-400 block font-medium">Verified Plus Member</span>
              </div>
            </div>
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "Our kids love the Organic Hass Avocados. They are perfectly ripe every single delivery. We highly recommend FoodMart's organic subscription."
            </p>
          </div>

          <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center font-bold text-sm">
                RM
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-800">Rohan Mehta</h4>
                <span className="text-[10px] text-slate-400 block font-medium">Verified regular buyer</span>
              </div>
            </div>
            <div className="flex text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "Outstanding quality. Since switching to FoodMart, our vegetables last twice as long in the crisper drawer. Zero-delivery option is so worth it."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
