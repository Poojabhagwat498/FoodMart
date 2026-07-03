import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Product, CartItem, Order, Customer, Coupon, UserProfile } from './types';
import { PRODUCTS, INITIAL_ORDERS, INITIAL_CUSTOMERS, INITIAL_COUPONS, INITIAL_USER } from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import AdminSidebar from './components/AdminSidebar';

import Storefront from './views/Storefront';
import ProductDetail from './views/ProductDetail';
import Cart from './views/Cart';
import Login from './views/Login';
import Register from './views/Register';
import Profile from './views/Profile';
import Wishlist from './views/Wishlist';

import AdminDashboard from './views/AdminDashboard';
import AdminOrders from './views/AdminOrders';
import AdminCustomers from './views/AdminCustomers';
import AdminMarketing from './views/AdminMarketing';
import AdminCloudinary from './views/AdminCloudinary';

export default function App() {
  // Global State Engine
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Default logged in as Sarah Jenkins for the ultimate instant demo
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>([]);

  const handleToggleWishlist = (productId: string) => {
    if (!isLoggedIn) {
      setActiveView('login');
      return;
    }
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };
  
  // Navigation Routing States
  const [activeView, setActiveView] = useState<string>('storefront');
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [currentAdminView, setCurrentAdminView] = useState<string>('dashboard');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  // Cart operations
  const handleAddToCart = (product: Product, qty: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevCart, { product, quantity: qty }];
    });
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Order Placement
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    // Award loyalty points (1 point per ₹10 spent)
    const pointsAwarded = Math.round(newOrder.amount / 10);
    setCurrentUser((prev) => ({
      ...prev,
      points: prev.points + pointsAwarded
    }));
  };

  // Admin Order milestone tracking status updater
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  // Auth Operations
  const handleLoginSuccess = (email: string) => {
    setIsLoggedIn(true);
    setCurrentUser({
      name: email.split('@')[0].split('.').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      email,
      phone: '+91 98765 43210',
      memberSince: 'Just joined',
      points: 150 // Welcome bonus points!
    });
    setActiveView('storefront');
  };

  const handleRegisterSuccess = (email: string, name: string) => {
    setIsLoggedIn(true);
    setCurrentUser({
      name,
      email,
      phone: '+91 98765 43210',
      memberSince: 'Just joined',
      points: 250 // Welcome bonus points!
    });
    setActiveView('storefront');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCart([]);
    setActiveView('login');
  };

  // Promotional Codes operations
  const handleAddCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  const handleRemoveCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getRelatedProducts = (product: Product): Product[] => {
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans" id="application-root-node">
      {/* 1. COMPREHENSIVE CUSTOMER HEADER AND ROLE TOGGLE */}
      <Header
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartTotalCount}
        wishlistCount={wishlist.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        user={currentUser}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        isAdminMode={isAdminMode}
        onToggleAdminMode={(admin) => {
          setIsAdminMode(admin);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 2. DUAL LAYOUT SHELL (CUSTOMER SHOPPING vs ADMIN WORKSTATION) */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          {!isAdminMode ? (
            /* ========================================================
               CUSTOMER SPACE (Storefront, Detail, Cart, Profile, Auth)
               ======================================================== */
            <motion.div
              key="customer-viewport"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              {activeView === 'storefront' && (
                <Storefront
                  products={PRODUCTS}
                  categoryFilter={categoryFilter}
                  setCategoryFilter={setCategoryFilter}
                  searchQuery={searchQuery}
                  onProductSelect={handleProductSelect}
                  onAddToCart={handleAddToCart}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              )}

              {activeView === 'wishlist' && (
                <Wishlist
                  wishlist={wishlist}
                  products={PRODUCTS}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onNavigateToCatalog={() => {
                    setActiveView('storefront');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}

              {activeView === 'product-detail' && selectedProduct && (
                <ProductDetail
                  product={selectedProduct}
                  relatedProducts={getRelatedProducts(selectedProduct)}
                  onProductSelect={handleProductSelect}
                  onAddToCart={handleAddToCart}
                  onBackToCatalog={() => {
                    setActiveView('storefront');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />
              )}

              {activeView === 'cart' && (
                <Cart
                  cart={cart}
                  coupons={coupons}
                  onUpdateQty={handleUpdateCartQty}
                  onRemoveItem={handleRemoveCartItem}
                  onClearCart={handleClearCart}
                  onPlaceOrder={handlePlaceOrder}
                  onNavigateToCatalog={() => {
                    setActiveView('storefront');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}

              {activeView === 'login' && (
                <Login
                  onLoginSuccess={handleLoginSuccess}
                  onNavigateToRegister={() => setActiveView('register')}
                />
              )}

              {activeView === 'register' && (
                <Register
                  onRegisterSuccess={handleRegisterSuccess}
                  onNavigateToLogin={() => setActiveView('login')}
                />
              )}

              {activeView === 'profile' && isLoggedIn && (
                <Profile
                  user={currentUser}
                  orders={orders}
                  onUpdateProfile={setCurrentUser}
                  onLogout={handleLogout}
                  onNavigateToCatalog={() => {
                    setActiveView('storefront');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </motion.div>
          ) : (
            /* ========================================================
               ADMIN WORKSTATION (Dashboard, Orders, Customers, Marketing)
               ======================================================== */
            <motion.div
              key="admin-viewport"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col lg:flex-row gap-8 w-full items-start"
            >
              {/* Left Admin Side Navigation bar */}
              <AdminSidebar
                currentAdminView={currentAdminView}
                onSetAdminView={setCurrentAdminView}
                onExitAdmin={() => setIsAdminMode(false)}
                ordersCount={orders.filter(o => o.status === 'Processing').length}
                customersCount={customers.length}
              />

              {/* Dynamic Sub-view Port */}
              <div className="flex-grow w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  {currentAdminView === 'dashboard' && (
                    <motion.div
                      key="admin-dashboard"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <AdminDashboard
                        orders={orders}
                        customers={customers}
                        onSetAdminView={setCurrentAdminView}
                      />
                    </motion.div>
                  )}

                  {currentAdminView === 'orders' && (
                    <motion.div
                      key="admin-orders"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <AdminOrders
                        orders={orders}
                        onUpdateOrderStatus={handleUpdateOrderStatus}
                      />
                    </motion.div>
                  )}

                  {currentAdminView === 'customers' && (
                    <motion.div
                      key="admin-customers"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <AdminCustomers
                        customers={customers}
                      />
                    </motion.div>
                  )}

                  {currentAdminView === 'marketing' && (
                    <motion.div
                      key="admin-marketing"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <AdminMarketing
                        coupons={coupons}
                        onAddCoupon={handleAddCoupon}
                        onRemoveCoupon={handleRemoveCoupon}
                      />
                    </motion.div>
                  )}

                  {currentAdminView === 'cloudinary' && (
                    <motion.div
                      key="admin-cloudinary"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <AdminCloudinary />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. FOOTER SIGNATURE PANEL */}
      <Footer onNavigate={(view) => {
        setIsAdminMode(false);
        setActiveView(view);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />
    </div>
  );
}
