import React from 'react';
import { Search, ShoppingBag, Heart, User, ShieldAlert, Store, LogOut, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface HeaderProps {
  activeView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
  user: UserProfile | null;
  isLoggedIn: boolean;
  onLogout: () => void;
  isAdminMode: boolean;
  onToggleAdminMode: (admin: boolean) => void;
}

export default function Header({
  activeView,
  onNavigate,
  cartCount,
  wishlistCount,
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  user,
  isLoggedIn,
  onLogout,
  isAdminMode,
  onToggleAdminMode,
}: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Meat', 'Snacks'];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm" id="customer-header">
      {/* Top Banner Alert Bar */}
      <div className="bg-emerald-900 text-emerald-100 text-xs py-2 px-4 font-medium flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>Get FREE delivery on orders above ₹500! Use code <strong className="text-white font-bold bg-emerald-800/80 px-1.5 py-0.5 rounded">FREESHIP</strong></span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <span>Support: 1800-FOODMART</span>
          <span className="text-emerald-300">|</span>
          <span>Delivery Hours: 7:00 AM - 10:00 PM</span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div 
            onClick={() => { onNavigate('storefront'); onToggleAdminMode(false); }} 
            className="flex items-center space-x-2.5 cursor-pointer shrink-0"
            id="header-logo-container"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-500 flex items-center justify-center shadow-md">
              <span className="font-serif text-2xl font-black text-white">F</span>
            </div>
            <div>
              <span className="text-2xl font-serif font-black tracking-tight text-slate-800 block leading-tight">FoodMart</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 block -mt-0.5">Organic Grocer</span>
            </div>
          </div>

          {/* Real-time Interactive Product Search */}
          <div className="hidden md:flex flex-1 max-w-lg relative">
            <input
              type="text"
              placeholder="Search farm fresh groceries (e.g. Avocado, Sourdough)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeView !== 'storefront') onNavigate('storefront');
              }}
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-full text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-600 focus:bg-white transition-all text-sm shadow-inner"
              id="header-search-input"
            />
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* DEV ROLE SWITCHER */}
            <div className="flex items-center bg-slate-100 p-1.5 rounded-full border border-slate-200">
              <button
                onClick={() => onToggleAdminMode(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  !isAdminMode 
                    ? 'bg-white text-emerald-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
                id="role-buyer-btn"
                title="Switch to Customer Mode"
              >
                <Store className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Shop</span>
              </button>
              <button
                onClick={() => onToggleAdminMode(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  isAdminMode 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
                id="role-admin-btn"
                title="Switch to Admin Dashboard"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Admin</span>
              </button>
            </div>

            {/* Wishlist */}
            <button 
              onClick={() => { onToggleAdminMode(false); onNavigate('wishlist'); }} 
              className="p-2.5 hover:bg-slate-100 rounded-full text-slate-600 relative transition-all hidden sm:block cursor-pointer"
              title="My Wishlist"
              id="header-wishlist-btn"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 bg-rose-500 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow" />
              )}
            </button>

            {/* Shopping Cart Bag */}
            <button
              onClick={() => { onToggleAdminMode(false); onNavigate('cart'); }}
              className="p-2.5 hover:bg-slate-100 rounded-full text-slate-700 relative transition-all flex items-center justify-center cursor-pointer"
              id="header-cart-btn"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow"
                    id="cart-badge-count"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Profile Menu / Trigger */}
            <div className="relative">
              {isLoggedIn && user ? (
                <div className="flex items-center">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-1.5 p-1 hover:bg-slate-100 rounded-full border border-slate-200 transition-all cursor-pointer"
                    id="profile-dropdown-trigger"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shadow-sm">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500 mr-1 hidden sm:block" />
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 top-11 w-48 bg-white border border-slate-100 rounded-xl shadow-xl py-2 z-50"
                        id="profile-dropdown-menu"
                        onMouseLeave={() => setShowUserMenu(false)}
                      >
                        <div className="px-4 py-2 border-b border-slate-50">
                          <p className="text-xs text-slate-400">Signed in as</p>
                          <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                        </div>
                        <button
                          onClick={() => { onNavigate('profile'); onToggleAdminMode(false); setShowUserMenu(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <User className="w-4 h-4" />
                          <span>My Account</span>
                        </button>
                        <button
                          onClick={() => { onNavigate('wishlist'); onToggleAdminMode(false); setShowUserMenu(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />
                          <span>My Wishlist ({wishlistCount})</span>
                        </button>
                        <button
                          onClick={() => { onNavigate('cart'); onToggleAdminMode(false); setShowUserMenu(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          <span>My Cart</span>
                        </button>
                        <div className="border-t border-slate-50 my-1" />
                        <button
                          onClick={() => { onLogout(); setShowUserMenu(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => onNavigate('login')}
                  className="bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2 rounded-full flex items-center gap-1.5 transition-all shadow-sm hover:shadow cursor-pointer"
                  id="auth-trigger-btn"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Categories Tab Bar Row - ONLY in customer storefront mode */}
        {!isAdminMode && activeView === 'storefront' && (
          <div className="flex items-center justify-between border-t border-slate-100 mt-3 pt-3 overflow-x-auto whitespace-nowrap scrollbar-none" id="customer-categories-bar">
            <div className="flex space-x-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-250 cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/50 shadow-sm font-bold'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent'
                  }`}
                >
                  {cat === 'All' ? 'All Produce' : cat}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-400 font-medium pl-4 hidden sm:block">
              🚚 Farm freshness to door in <strong>30 mins</strong>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sticky Search bar (only visible on small viewports) */}
      <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-50">
        <div className="relative">
          <input
            type="text"
            placeholder="Search farm fresh groceries..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeView !== 'storefront') onNavigate('storefront');
            }}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 focus:border-emerald-600 transition-all text-sm shadow-inner"
          />
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </header>
  );
}
