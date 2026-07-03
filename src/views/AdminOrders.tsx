import React, { useState } from 'react';
import { 
  ShoppingBag, 
  ChevronDown, 
  Check, 
  AlertTriangle, 
  RefreshCw, 
  Star, 
  ArrowUpRight, 
  Ban, 
  Eye, 
  Download, 
  Search,
  X,
  Calendar,
  MapPin,
  Phone,
  CreditCard,
  Clock,
  Package,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';

interface OrdersProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export default function AdminOrders({ orders, onUpdateOrderStatus }: OrdersProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getExtendedOrderDetails = (ord: Order) => {
    if (ord.items && ord.items.length > 0) {
      return {
        items: ord.items,
        shippingAddress: ord.shippingAddress || 'Flat 402, Oakwood Residency, Silicon Valley, Bangalore - 560103',
        phone: ord.phone || '+91 98765 43210'
      };
    }

    const fallbacks: Record<string, { items: any[]; shippingAddress: string; phone: string }> = {
      '#ORD-9821': {
        items: [
          { id: 'prod-banana', name: 'Fresh Organic Bananas', price: 120, quantity: 2, unit: 'bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-sourdough', name: 'Artisanal Sourdough Bread', price: 340, quantity: 1, unit: 'loaf', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-cherrytomato', name: 'Cherry Tomato', price: 290, quantity: 3, unit: 'pack', image: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=600&q=80' }
        ],
        shippingAddress: 'Apt 12B, Sky High Apartments, MG Road, Bangalore - 560001',
        phone: '+91 91234 56789'
      },
      '#ORD-9820': {
        items: [
          { id: 'prod-kale', name: 'Curly Kale', price: 250, quantity: 4, unit: 'pack', image: 'https://images.unsplash.com/photo-1628773822503-930a84094cfd?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-spinach', name: 'Fresh Farm Spinach', price: 180, quantity: 5, unit: 'bunch', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-banana', name: 'Fresh Organic Bananas', price: 120, quantity: 1, unit: 'bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' }
        ],
        shippingAddress: 'Villa 45, Green Meadows, Sarjapur Road, Bangalore - 560035',
        phone: '+91 88776 55443'
      },
      '#ORD-9819': {
        items: [
          { id: 'prod-cherrytomato', name: 'Cherry Tomato', price: 290, quantity: 2, unit: 'pack', image: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-banana', name: 'Fresh Organic Bananas', price: 120, quantity: 2, unit: 'bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' }
        ],
        shippingAddress: 'Flat 103, Lotus Heights, Whitefield, Bangalore - 560066',
        phone: '+91 99001 12233'
      },
      '#ORD-9818': {
        items: [
          { id: 'prod-sourdough', name: 'Artisanal Sourdough Bread', price: 340, quantity: 5, unit: 'loaf', image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-kale', name: 'Curly Kale', price: 250, quantity: 4, unit: 'pack', image: 'https://images.unsplash.com/photo-1628773822503-930a84094cfd?auto=format&fit=crop&w=600&q=80' },
          { id: 'prod-cherrytomato', name: 'Cherry Tomato', price: 290, quantity: 2, unit: 'pack', image: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=600&q=80' }
        ],
        shippingAddress: 'Penthouse 3, Regency Crest, Indiranagar, Bangalore - 560038',
        phone: '+91 98450 98450'
      },
      '#ORD-9817': {
        items: [
          { id: 'prod-banana', name: 'Fresh Organic Bananas', price: 120, quantity: 1, unit: 'bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' }
        ],
        shippingAddress: 'Block C - 504, Prestige Lakeside, Varthur, Bangalore - 560087',
        phone: '+91 90080 90080'
      }
    };

    return fallbacks[ord.id] || {
      items: [
        { id: 'prod-banana', name: 'Fresh Organic Bananas', price: 120, quantity: 1, unit: 'bunch', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80' }
      ],
      shippingAddress: 'Flat 402, Oakwood Residency, Silicon Valley, Bangalore - 560103',
      phone: '+91 98765 43210'
    };
  };

  // Filtered orders list based on ID or Customer Name search
  const filteredOrders = orders.filter(ord => 
    ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ord.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Stats calculations based on all orders
  const totalOrdersCount = orders.length;
  const processingCount = orders.filter(o => o.status === 'Processing').length;
  const pendingUPICost = orders
    .filter(o => o.status === 'Pending' && o.paymentMethod === 'UPI')
    .reduce((acc, o) => acc + o.amount, 0);
  const successRate = 98.4; // constant based on mockup reference

  const statusOptions: Order['status'][] = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const handleExportToCSV = () => {
    // 1. Define CSV headers
    const headers = ['Order ID', 'Date', 'Customer Name', 'Payment Method', 'Amount (INR)', 'Status'];
    
    // 2. Format order rows
    const rows = orders.map(ord => [
      ord.id,
      ord.date,
      `"${ord.customerName.replace(/"/g, '""')}"`, // escape quotes for CSV safety
      ord.paymentMethod,
      ord.amount.toFixed(2),
      ord.status
    ]);
    
    // 3. Assemble CSV text
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    
    // 4. Create download anchor
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `grocery_orders_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="admin-orders-view">
      {/* 1. STAT TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="orders-stat-tiles">
        
        {/* Total Orders */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Orders Logged</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">{totalOrdersCount}</span>
            <span className="text-[10px] text-emerald-600 font-semibold">All channels online</span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-700 shrink-0">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        {/* Processing */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Packing Queue</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">{processingCount}</span>
            <span className="text-[10px] text-amber-600 font-semibold">SLA: 15 Mins Target</span>
          </div>
          <div className="p-3 bg-amber-50 rounded-2xl text-amber-700 shrink-0">
            <RefreshCw className="w-5 h-5 animate-spin-slow" />
          </div>
        </div>

        {/* Pending UPI Payment */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Pending UPI Balances</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">₹{pendingUPICost.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-slate-400 font-semibold">Automatic gateway checks</span>
          </div>
          <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-700 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        {/* Success Rate */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Fulfillment SLA Rate</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">{successRate}%</span>
            <span className="text-[10px] text-emerald-600 font-semibold">99.2% target benchmark</span>
          </div>
          <div className="p-3 bg-rose-50 rounded-2xl text-rose-700 shrink-0">
            <Check className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* 2. MAIN INTERACTIVE TABLE */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="admin-orders-table-wrapper">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Operational Order Ledger</h3>
            <p className="text-xs text-slate-500 font-medium">Update transit milestones of local express parcel requests in real-time</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search ID or Customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium focus:outline-none focus:border-emerald-500 text-slate-700 w-full sm:w-56 transition-colors"
                id="order-search-input"
              />
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleExportToCSV}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm border border-emerald-100/30 hover:border-transparent"
                id="export-orders-csv-btn"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export to CSV</span>
              </button>
              <div className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full hidden sm:block">
                Realtime DB Feed
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable table container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="admin-orders-table">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-150 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Order Reference</th>
                <th className="py-4 px-6">Timestamp Date</th>
                <th className="py-4 px-6">Customer Details</th>
                <th className="py-4 px-6">Payment Method</th>
                <th className="py-4 px-6">Total Amount</th>
                <th className="py-4 px-6">Milestone Status</th>
                <th className="py-4 px-6 text-center">Fulfillment Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Search className="w-8 h-8 text-slate-300 animate-pulse" />
                      <span>No matching orders found for "{searchQuery}"</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors group">
                    {/* Order Ref */}
                    <td className="py-4.5 px-6 font-bold text-slate-900 font-mono">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="hover:text-emerald-600 transition-colors cursor-pointer text-left focus:outline-none flex items-center gap-1.5 font-bold"
                        title="Click to view details"
                      >
                        <Eye className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-slate-400 hover:text-emerald-500 shrink-0" />
                        <span>{ord.id}</span>
                      </button>
                    </td>
                    {/* Timestamp */}
                    <td className="py-4.5 px-6 font-medium text-slate-500 whitespace-nowrap">
                      {ord.date}
                    </td>
                    {/* Customer details */}
                    <td className="py-4.5 px-6 whitespace-nowrap">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-7 h-7 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center font-black text-[10px]">
                          {ord.avatarText}
                        </div>
                        <span className="font-bold text-slate-800">{ord.customerName}</span>
                      </div>
                    </td>
                    {/* Payment */}
                    <td className="py-4.5 px-6">
                      <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">
                        {ord.paymentMethod}
                      </span>
                    </td>
                    {/* Total Cost */}
                    <td className="py-4.5 px-6 font-serif font-black text-slate-900">
                      ₹{ord.amount.toFixed(2)}
                    </td>
                    {/* Status Dropdown */}
                    <td className="py-4.5 px-6">
                      <div className="relative">
                        <select
                          value={ord.status}
                          onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as Order['status'])}
                          className={`text-[11px] font-bold px-2.5 py-1.5 rounded-full border focus:outline-none appearance-none cursor-pointer pr-7 ${
                            ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                            ord.status === 'Cancelled' ? 'bg-rose-50 text-rose-600 border-rose-150' :
                            ord.status === 'Shipped' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-white text-slate-800">
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-[10px] pointer-events-none text-slate-400" />
                      </div>
                    </td>
                    {/* Operations actions */}
                    <td className="py-4.5 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => setSelectedOrder(ord)}
                          className="p-1.5 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                          title="View Order Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onUpdateOrderStatus(ord.id, 'Delivered')}
                          disabled={ord.status === 'Delivered' || ord.status === 'Cancelled'}
                          className="p-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                          title="Quick Ship / Deliver"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => onUpdateOrderStatus(ord.id, 'Cancelled')}
                          disabled={ord.status === 'Delivered' || ord.status === 'Cancelled'}
                          className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                          title="Cancel Order"
                        >
                          <Ban className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAILS MODAL */}
      <AnimatePresence>
        {selectedOrder && (() => {
          const details = getExtendedOrderDetails(selectedOrder);
          
          // Math calculations for detailed breakdown
          const subtotalCost = details.items.reduce((acc: number, item: any) => acc + item.price * item.quantity, 0);
          const taxCost = Math.round(subtotalCost * 0.05);
          const shippingCost = selectedOrder.amount >= 500 ? 0 : (subtotalCost > 0 ? 50 : 0);
          const discountCost = Math.max(0, subtotalCost + taxCost + shippingCost - selectedOrder.amount);

          return (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedOrder(null)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              {/* Modal Card container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', duration: 0.4 }}
                className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden w-full max-w-2xl max-h-[90vh] flex flex-col relative z-10"
              >
                {/* Header Section */}
                <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        selectedOrder.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        selectedOrder.status === 'Cancelled' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                        selectedOrder.status === 'Shipped' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {selectedOrder.status}
                      </span>
                      <span className="font-mono text-sm font-bold tracking-tight text-slate-300">
                        {selectedOrder.id}
                      </span>
                    </div>
                    <h3 className="font-serif font-black text-xl">Order Specification</h3>
                  </div>

                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-white/10 rounded-xl transition-colors cursor-pointer text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body - Scrollable content */}
                <div className="p-6 overflow-y-auto space-y-6 flex-grow text-slate-700">
                  
                  {/* Customer, Date & Contact Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                      <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Customer Details</span>
                        <span className="font-bold text-slate-800 block text-xs">{selectedOrder.customerName}</span>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{details.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                      <div className="p-2 bg-indigo-50 text-indigo-700 rounded-xl shrink-0">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Order Created At</span>
                        <span className="font-bold text-slate-800 block text-xs">{selectedOrder.date}</span>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>Hyperlocal Express Feed</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address Box */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Shipping Destination Address</span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed pl-6">
                      {details.shippingAddress}
                    </p>
                  </div>

                  {/* Payment and Billing Details */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-50 text-amber-800 rounded-xl">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Settlement Channel</span>
                        <span className="font-bold text-slate-800 text-xs">
                          {selectedOrder.paymentMethod === 'UPI' ? 'UPI Mobile Payment Network' : 'Credit / Debit Visa Express'}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                      PAID
                    </span>
                  </div>

                  {/* Product breakdown list */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                      <Package className="w-4 h-4 text-emerald-600" />
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Itemized Bag Breakdown</span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {details.items.map((item, idx) => (
                        <div key={idx} className="py-3 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 border border-slate-100 shrink-0">
                              <img 
                                src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80'} 
                                alt={item.name} 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="space-y-0.5">
                              <span className="font-bold text-slate-800 text-xs block">{item.name}</span>
                              <span className="text-[10px] text-slate-400 font-semibold block">
                                ₹{item.price} per {item.unit}
                              </span>
                            </div>
                          </div>

                          <div className="text-right space-y-0.5">
                            <span className="text-xs font-mono font-bold text-slate-700">
                              Qty: {item.quantity}
                            </span>
                            <span className="block text-xs font-serif font-black text-slate-900">
                              ₹{(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial calculation totals */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2.5 text-xs">
                    <div className="flex justify-between items-center text-slate-500 font-medium">
                      <span>Itemized Subtotal</span>
                      <span className="font-mono font-bold text-slate-700">₹{subtotalCost.toFixed(2)}</span>
                    </div>
                    {discountCost > 0 && (
                      <div className="flex justify-between items-center text-emerald-600 font-semibold">
                        <span>Campaign Discount</span>
                        <span className="font-mono font-bold">-₹{discountCost.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center text-slate-500 font-medium">
                      <span>Vat / Gst Surcharge (5%)</span>
                      <span className="font-mono font-bold text-slate-700">₹{taxCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-500 font-medium">
                      <span>Hyperlocal Express Shipping</span>
                      <span className="font-mono font-bold text-slate-700">
                        {shippingCost === 0 ? 'FREE' : `₹${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="h-[1px] bg-slate-200 my-1" />
                    
                    <div className="flex justify-between items-center text-slate-900 font-black">
                      <span className="text-xs uppercase tracking-wider">Gross Settlement Total</span>
                      <span className="font-serif text-sm">₹{selectedOrder.amount.toFixed(2)}</span>
                    </div>
                  </div>

                </div>

                {/* Footer status buttons */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Close Sheet
                  </button>
                  {selectedOrder.status !== 'Delivered' && selectedOrder.status !== 'Cancelled' && (
                    <button
                      onClick={() => {
                        onUpdateOrderStatus(selectedOrder.id, 'Delivered');
                        setSelectedOrder(prev => prev ? { ...prev, status: 'Delivered' } : null);
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                    >
                      <Check className="w-4 h-4" />
                      <span>Fulfill Order</span>
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
