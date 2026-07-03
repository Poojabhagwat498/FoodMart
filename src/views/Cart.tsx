import React, { useState } from 'react';
import { ShoppingBag, Trash2, Tag, ArrowRight, ShieldCheck, Check, Sparkles, AlertCircle, RefreshCw, X, CreditCard, Landmark, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Product, Order, Coupon } from '../types';

interface CartProps {
  cart: CartItem[];
  coupons: Coupon[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
  onNavigateToCatalog: () => void;
}

export default function Cart({
  cart,
  coupons,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  onNavigateToCatalog,
}: CartProps) {
  // Coupon State
  const [promoCode, setPromoCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Checkout modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [address, setAddress] = useState('Flat 402, Oakwood Residency, Silicon Valley');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card'>('UPI');
  const [upiId, setUpiId] = useState('sarah@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Dynamic free shipping goal (₹500 threshold)
  const shippingThreshold = 500;
  const freeShipping = subtotal >= shippingThreshold;
  const rawShippingCost = subtotal > 0 ? 50 : 0;
  const shippingCost = freeShipping || (appliedCoupon && appliedCoupon.code === 'FREESHIP') ? 0 : rawShippingCost;
  
  // Tax 5%
  const tax = Math.round(subtotal * 0.05);

  // Discount from coupon
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.code === 'FRESH150' && subtotal >= 1500) {
      discount = 150;
    } else if (appliedCoupon.code === 'ORGANIC20') {
      // 20% capped at ₹300
      discount = Math.min(300, Math.round(subtotal * 0.2));
    }
  }

  const grandTotal = Math.max(0, subtotal + shippingCost + tax - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    if (!promoCode) return;

    const matched = coupons.find((c) => c.code.toUpperCase() === promoCode.toUpperCase() && c.status === 'Active');
    if (!matched) {
      setPromoError('Invalid or expired coupon code.');
      return;
    }

    if (matched.code === 'FRESH150' && subtotal < 1500) {
      setPromoError('FRESH150 requires a minimum spend of ₹1,500.');
      return;
    }

    setAppliedCoupon(matched);
    setPromoSuccess(`Coupon "${matched.code}" applied successfully!`);
    setPromoCode('');
  };

  const handleRemovePromo = () => {
    setAppliedCoupon(null);
    setPromoSuccess('');
    setPromoError('');
  };

  const handleOpenCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutOpen(true);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `#ORD-${randomNum}`;

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      setCreatedOrderId(orderId);

      // Create high fidelity Order Object to feed the Admin Panel state!
      const newOrder: Order = {
        id: orderId,
        date: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
        customerName: 'Sarah Jenkins',
        avatarText: 'SJ',
        paymentMethod,
        amount: grandTotal,
        status: 'Processing',
        items: cart.map(item => ({
          id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
          unit: item.product.unit,
          image: item.product.image
        })),
        shippingAddress: address,
        phone: phone
      };

      onPlaceOrder(newOrder);
    }, 2000);
  };

  const handleCloseCheckoutAll = () => {
    setIsCheckoutOpen(false);
    setIsCompleted(false);
    onClearCart();
  };

  return (
    <div className="pb-16 max-w-7xl mx-auto space-y-10" id="cart-view-container">
      <div>
        <h1 className="text-3xl font-serif font-black text-slate-800 tracking-tight">Shopping Basket</h1>
        <p className="text-sm text-slate-500">Review your organic grocery bags before triggering hyperlocal delivery</p>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-inner flex flex-col items-center max-w-2xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-800">Your basket is empty</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-sm">Explore our organic produce, freshly baked artisanal sourdoughs, and dairy catalogs to add items.</p>
          </div>
          <button
            onClick={onNavigateToCatalog}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            Explore Fresh Harvest
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Cart List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Free Delivery Progressive Spent Bar */}
            <div className="bg-emerald-50/60 border border-emerald-100 p-5 rounded-2xl space-y-3 shadow-sm">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-emerald-800 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                  {freeShipping ? 'Yay! You qualified for Free Delivery!' : `Spend ₹${shippingThreshold - subtotal} more for FREE shipping`}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Target: ₹{shippingThreshold}</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                />
              </div>
            </div>

            {/* Cart Items Cards */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-50 overflow-hidden">
              {cart.map((item) => (
                <div key={item.product.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-4 w-full sm:w-auto">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl border border-slate-100 shrink-0 shadow-sm"
                    />
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">{item.product.category}</span>
                      <h4 className="font-bold text-slate-800 text-sm">{item.product.name}</h4>
                      <span className="text-xs text-slate-400">Unit: {item.product.unit} • ₹{item.product.price}</span>
                    </div>
                  </div>

                  {/* Quantity adjustment & trash button */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-none pt-3 sm:pt-0">
                    <div className="flex items-center space-x-2 border border-slate-200 rounded-lg p-1 bg-slate-50">
                      <button
                        onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                        className="text-slate-500 hover:text-slate-800 cursor-pointer px-1"
                        title="Decrease"
                      >
                        -
                      </button>
                      <span className="font-bold text-slate-800 text-xs font-mono px-2">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="text-slate-500 hover:text-slate-800 cursor-pointer px-1"
                        title="Increase"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="block font-serif font-black text-slate-900 text-base">₹{item.product.price * item.quantity}</span>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Basket Button */}
            <div className="flex justify-between items-center">
              <button
                onClick={onNavigateToCatalog}
                className="text-emerald-700 text-xs font-bold hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
              >
                <span>← Add More Groceries</span>
              </button>
              <button
                onClick={onClearCart}
                className="text-slate-400 hover:text-rose-600 text-xs font-semibold flex items-center gap-1 cursor-pointer bg-transparent border-none p-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Empty Basket</span>
              </button>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-lg text-slate-900">Order Summary</h3>

              {/* Cost ledger */}
              <div className="space-y-3.5 text-xs text-slate-600 border-b border-slate-100 pb-4">
                <div className="flex justify-between">
                  <span>Basket Subtotal</span>
                  <span className="font-bold text-slate-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping & Delivery Fee</span>
                  {shippingCost === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE</span>
                  ) : (
                    <span className="font-bold text-slate-800">₹{shippingCost}</span>
                  )}
                </div>
                <div className="flex justify-between">
                  <span>GST Tax (5%)</span>
                  <span className="font-bold text-slate-800">₹{tax}</span>
                </div>

                <AnimatePresence>
                  {appliedCoupon && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex justify-between text-emerald-600 font-semibold"
                    >
                      <span className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        <span>Discount ({appliedCoupon.code})</span>
                      </span>
                      <span>-₹{discount || '0'}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Promo input field */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Apply Promo Coupon</label>
                
                {appliedCoupon ? (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-between text-xs text-emerald-800">
                    <span className="font-bold">Code "{appliedCoupon.code}" Active</span>
                    <button onClick={handleRemovePromo} className="text-rose-500 hover:text-rose-600 font-bold p-1">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase placeholder-slate-400 font-semibold text-slate-800 focus:outline-none focus:border-emerald-600"
                      placeholder="Try FRESH150 or FREESHIP"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="bg-slate-900 hover:bg-emerald-600 text-white font-bold rounded-xl px-4 text-xs transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {promoError && (
                  <p className="text-[10px] text-rose-500 font-bold flex items-center gap-1 pt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{promoError}</span>
                  </p>
                )}
                {promoSuccess && (
                  <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 pt-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>{promoSuccess}</span>
                  </p>
                )}
              </div>

              {/* Total Row */}
              <div className="flex justify-between items-end border-t border-slate-100 pt-4">
                <div>
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Grand Total</span>
                  <span className="text-[10px] text-slate-400">All prices inclusive of packaging</span>
                </div>
                <span className="text-3xl font-serif font-black text-slate-900 leading-none">₹{grandTotal}</span>
              </div>

              {/* Checkout Trigger */}
              <button
                onClick={handleOpenCheckout}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer text-sm"
                id="basket-checkout-trigger"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Quality badge checklist */}
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-slate-800 text-xs">FoodMart Safe-Pack Protocols</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                  We use cornstarch bags, insulated organic chill sheets, and contactless handovers to preserve temperature integrity and hygiene.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STRIPE / UPI CHECKOUT MODAL OVERLAY */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" id="checkout-modal-overlay">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100"
            >
              {/* Modal Header */}
              <div className="bg-emerald-900 text-white p-5 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                    <span className="font-serif text-lg font-bold">F</span>
                  </div>
                  <div>
                    <span className="text-base font-serif font-bold block">Secure Gateway</span>
                    <span className="text-[9px] uppercase font-semibold text-emerald-300 block">Stripe + UPI Secure Protocols</span>
                  </div>
                </div>
                {!isProcessing && !isCompleted && (
                  <button 
                    onClick={() => setIsCheckoutOpen(false)} 
                    className="p-1 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {isCompleted ? (
                  /* Success Screen */
                  <div className="text-center py-6 space-y-5" id="checkout-success-view">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle2 className="w-10 h-10 animate-bounce" />
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-slate-900">Payment Successful!</h3>
                      <p className="text-xs text-slate-500 mt-1">Your order <strong className="text-slate-800 font-semibold">{createdOrderId}</strong> has been received at our Packing Center.</p>
                      <p className="text-[10px] text-emerald-600 font-semibold mt-1">Delivery ETA: 24 Minutes (Hyperlocal Dispatcher)</p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl text-xs space-y-1.5 max-w-sm mx-auto">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Transaction Value</span>
                        <span className="font-bold text-slate-800">₹{grandTotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Payment Gateway</span>
                        <span className="font-semibold text-slate-800">{paymentMethod === 'Card' ? 'Stripe Gateway' : 'UPI Instant Auto-Pay'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Destination</span>
                        <span className="font-medium text-slate-800 truncate max-w-[200px]">{address}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleCloseCheckoutAll}
                      className="px-6 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all cursor-pointer text-xs"
                      id="close-success-checkout"
                    >
                      Return to Shop
                    </button>
                  </div>
                ) : (
                  /* Form Input Screen */
                  <form onSubmit={handleProcessPayment} className="space-y-4">
                    {/* Address Field */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-address">Shipping Address</label>
                      <input
                        type="text"
                        id="chk-address"
                        required
                        className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        disabled={isProcessing}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Phone Field */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-phone">Contact Phone</label>
                        <input
                          type="tel"
                          id="chk-phone"
                          required
                          className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          disabled={isProcessing}
                        />
                      </div>
                      {/* Cost */}
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Payable Total</label>
                        <div className="block w-full py-2 px-3 bg-emerald-50 rounded-xl text-emerald-800 font-serif font-black text-sm">
                          ₹{grandTotal}
                        </div>
                      </div>
                    </div>

                    {/* Payment methods toggler */}
                    <div className="space-y-2 pt-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Choose Payment Method</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('UPI')}
                          className={`py-3 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                            paymentMethod === 'UPI' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-slate-200 text-slate-600'
                          }`}
                          disabled={isProcessing}
                        >
                          <Landmark className="w-4 h-4 shrink-0" />
                          <span>Instant UPI</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('Card')}
                          className={`py-3 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
                            paymentMethod === 'Card' ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold' : 'border-slate-200 text-slate-600'
                          }`}
                          disabled={isProcessing}
                        >
                          <CreditCard className="w-4 h-4 shrink-0" />
                          <span>Stripe Card</span>
                        </button>
                      </div>
                    </div>

                    {/* Payment Form Fields */}
                    {paymentMethod === 'UPI' ? (
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-upi">UPI ID</label>
                        <input
                          type="text"
                          id="chk-upi"
                          required
                          className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          disabled={isProcessing}
                        />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-card">Card Number</label>
                          <input
                            type="text"
                            id="chk-card"
                            required
                            className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            disabled={isProcessing}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-expiry">Expiry Date</label>
                            <input
                              type="text"
                              id="chk-expiry"
                              required
                              className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              disabled={isProcessing}
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1" htmlFor="chk-cvv">CVC/CVV</label>
                            <input
                              type="password"
                              id="chk-cvv"
                              required
                              maxLength={3}
                              className="block w-full py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none"
                              placeholder="•••"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              disabled={isProcessing}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Pay trigger */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs mt-4 flex items-center justify-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
                      id="process-payment-btn"
                    >
                      {isProcessing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Authorizing Safe payment gateway...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4.5 h-4.5" />
                          <span>Authorize Payment (₹{grandTotal})</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
