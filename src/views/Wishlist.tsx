import React, { useState } from 'react';
import { ShoppingCart, Trash2, Heart, ArrowRight, Sparkles, Check, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface WishlistProps {
  wishlist: string[];
  products: Product[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onNavigateToCatalog: () => void;
}

export default function Wishlist({
  wishlist,
  products,
  onToggleWishlist,
  onAddToCart,
  onNavigateToCatalog,
}: WishlistProps) {
  const [addedPopup, setAddedPopup] = useState<string | null>(null);

  // Get products that are currently wishlisted
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAddToCartWithEffect = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedPopup(product.id);
    setTimeout(() => {
      setAddedPopup(null);
    }, 1500);
  };

  return (
    <div className="pb-16 max-w-7xl mx-auto space-y-8 animate-fade-in" id="wishlist-view-container">
      <div>
        <h1 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Saved for Later</h1>
        <p className="text-sm text-slate-500">Bookmark your favorite farm-fresh items to easily check their status and add them to your cart</p>
      </div>

      <AnimatePresence mode="wait">
        {wishlistedProducts.length === 0 ? (
          <motion.div
            key="empty-wishlist"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-inner flex flex-col items-center justify-center space-y-4 max-w-2xl mx-auto"
          >
            <div className="p-4 bg-rose-50 rounded-full text-rose-500">
              <Heart className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-lg text-slate-800">Your wishlist is empty</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">
                Explore our certified organic produce catalog and tap the bookmark or heart icon to save fresh harvests for later.
              </p>
            </div>
            <button
              onClick={onNavigateToCatalog}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Explore Produce</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="wishlist-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            id="wishlist-products-grid"
          >
            {wishlistedProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layout
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative aspect-square bg-slate-50 overflow-hidden">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Remove button */}
                  <button
                    onClick={() => onToggleWishlist(prod.id)}
                    className="absolute top-3.5 right-3.5 p-2 bg-white/95 backdrop-blur rounded-full text-rose-500 hover:bg-rose-50 shadow transition-colors cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  {/* Badge */}
                  {prod.badge && (
                    <span className="absolute top-3.5 left-3.5 bg-emerald-600 text-white font-bold tracking-wide uppercase text-[9px] px-2.5 py-1 rounded-full shadow-sm">
                      {prod.badge}
                    </span>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">{prod.category}</span>
                    <h3 className="font-bold text-slate-800 text-sm group-hover:text-emerald-700 transition-colors line-clamp-2 leading-tight">
                      {prod.name}
                    </h3>
                  </div>

                  {/* Cost & Action footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-4 shrink-0">
                    <div>
                      <span className="block text-lg font-serif font-black text-slate-900 leading-none">₹{prod.price}</span>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase mt-0.5">/{prod.unit}</span>
                    </div>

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
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
