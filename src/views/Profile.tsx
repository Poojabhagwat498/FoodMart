import React, { useState } from 'react';
import { User, ShoppingBag, MapPin, Heart, Settings, LogOut, Award, ChevronRight, Gift, Percent, Star, Sparkles, Check, Edit2, Save, TrendingUp, X, Clock, ClipboardCheck, Package, Truck, Home, Navigation, Bike } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UserProfile, Order } from '../types';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-xl border border-slate-800 text-xs space-y-1">
        <p className="font-bold text-slate-400 uppercase tracking-wide text-[9px]">{data.monthName} {data.year}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-sans font-black text-emerald-400">₹{payload[0].value.toLocaleString('en-IN')}</span>
          <span className="text-[10px] text-slate-400 font-medium">spent</span>
        </div>
        <p className="text-[10px] text-slate-400">{data.ordersCount} checkout{data.ordersCount !== 1 ? 's' : ''}</p>
      </div>
    );
  }
  return null;
};

interface ProfileProps {
  user: UserProfile;
  orders: Order[];
  onUpdateProfile: (updated: UserProfile) => void;
  onLogout: () => void;
  onNavigateToCatalog: () => void;
}

export default function Profile({
  user,
  orders,
  onUpdateProfile,
  onLogout,
  onNavigateToCatalog,
}: ProfileProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'loyalty'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [editSuccess, setEditSuccess] = useState(false);

  // Order Tracking States
  const [selectedTrackingOrder, setSelectedTrackingOrder] = useState<Order | null>(null);
  const [simulatedStep, setSimulatedStep] = useState<number | null>(null);

  const TIMELINE_STEPS = [
    { label: 'Placed', description: 'Order received & harvest sourcing begins', time: '10:30 AM', icon: ClipboardCheck },
    { label: 'Shipped', description: 'Left the local sorting greenhouse', time: '12:15 PM', icon: Package },
    { label: 'Out for Delivery', description: 'Hyperlocal carrier en-route to your door', time: '01:45 PM', icon: Bike },
    { label: 'Delivered', description: 'Delivered with organic fresh quality guaranteed', time: '02:30 PM', icon: Home },
  ];

  const getOrderStep = (ord: Order) => {
    if (ord.status === 'Delivered') return 3;
    if (ord.status === 'Shipped') {
      const sumId = ord.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      return sumId % 2 === 0 ? 2 : 1;
    }
    return 0; // Pending or Processing is Placed
  };

  const handleSaveProfile = () => {
    onUpdateProfile({
      ...user,
      name,
      email,
      phone,
    });
    setIsEditing(false);
    setEditSuccess(true);
    setTimeout(() => setEditSuccess(false), 3000);
  };

  const getStatusStep = (status: string) => {
    switch (status) {
      case 'Cancelled': return -1;
      case 'Pending': return 0;
      case 'Processing': return 1;
      case 'Shipped': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  };

  // Helper to parse order dates of different formats
  const parseOrderDate = (dateStr: string): Date | null => {
    try {
      const cleanStr = dateStr.replace('•', ',').trim();
      const parsed = new Date(cleanStr);
      if (!isNaN(parsed.getTime())) {
        return parsed;
      }
    } catch (e) {
      // Ignored
    }
    return null;
  };

  // Generate last 6 months data ending in current date (July 2026)
  const currentMonthDate = new Date();
  const spendingTrendData: {
    monthName: string;
    year: number;
    month: string;
    monthNum: number;
    amount: number;
    ordersCount: number;
  }[] = [];

  for (let i = 5; i >= 0; i--) {
    const d = new Date(currentMonthDate.getFullYear(), currentMonthDate.getMonth() - i, 1);
    const monthName = d.toLocaleString('en-US', { month: 'short' });
    const year = d.getFullYear();
    spendingTrendData.push({
      monthName,
      year,
      month: `${monthName} '${String(year).slice(-2)}`,
      monthNum: d.getMonth(),
      // Pre-populate realistic spending historical baseline data for a rich, visual layout
      amount: i === 0 ? 0 : [1250, 1950, 1420, 2680, 1850][5 - i],
      ordersCount: i === 0 ? 0 : [1, 2, 1, 3, 2][5 - i],
    });
  }

  // Aggregate actual non-cancelled orders
  orders.forEach((order) => {
    if (order.status === 'Cancelled') return;
    const orderDate = parseOrderDate(order.date);
    if (orderDate) {
      const oMonth = orderDate.getMonth();
      const oYear = orderDate.getFullYear();
      const match = spendingTrendData.find((m) => m.monthNum === oMonth && m.year === oYear);
      if (match) {
        match.amount += order.amount;
        match.ordersCount += 1;
      }
    }
  });

  // Calculate high-fidelity trend statistics
  const totalSpentLast6Months = spendingTrendData.reduce((acc, curr) => acc + curr.amount, 0);
  const totalOrdersLast6Months = spendingTrendData.reduce((acc, curr) => acc + curr.ordersCount, 0);
  const averageOrderSize = totalOrdersLast6Months > 0 ? Math.round(totalSpentLast6Months / totalOrdersLast6Months) : 0;
  const maxSpendMonth = spendingTrendData.reduce((prev, curr) => (curr.amount > prev.amount ? curr : prev), spendingTrendData[0]);

  return (
    <div className="pb-16 max-w-7xl mx-auto space-y-8 animate-fade-in" id="profile-view-container">
      <div>
        <h1 className="text-3xl font-serif font-black text-slate-800 tracking-tight">My Orchard Account</h1>
        <p className="text-sm text-slate-500">Manage your profile, track hyperlocal deliveries, and review loyalty point redemptions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left column: Sidebar Tabs Navigation */}
        <div className="lg:col-span-1 bg-white p-4 rounded-3xl border border-slate-100 shadow-sm h-fit space-y-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'profile' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>My Profile</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'orders' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>My Orders ({orders.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('loyalty')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'loyalty' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>Loyalty Points</span>
          </button>
          <div className="border-t border-slate-100 my-2" />
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-rose-600 hover:bg-rose-50 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Right column: Content panels */}
        <div className="lg:col-span-3 space-y-6">
          <AnimatePresence mode="wait">
            
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6"
              >
                {/* Profile welcome header card */}
                <div className="p-6 bg-gradient-to-r from-emerald-900 to-emerald-850 rounded-3xl text-white flex flex-col sm:flex-row justify-between items-center gap-4 shadow-md relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                  <div className="flex items-center space-x-4 relative z-10">
                    <div className="w-14 h-14 bg-white/15 rounded-full flex items-center justify-center font-bold font-serif text-xl border border-white/20">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold">Welcome back, {user.name}!</h3>
                      <p className="text-xs text-emerald-300">Member tier: <strong className="text-white font-bold bg-emerald-700 px-1.5 py-0.5 rounded-full ml-1">Plus Platinum</strong></p>
                    </div>
                  </div>
                  <div className="shrink-0 text-center sm:text-right relative z-10 bg-white/10 p-3 rounded-2xl border border-white/15">
                    <span className="block text-2xl font-mono font-black text-amber-300">{user.points}</span>
                    <span className="text-[10px] text-emerald-100/70 font-semibold uppercase tracking-wider">Available FoodPoints</span>
                  </div>
                </div>

                {/* Edit Form Card */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-serif font-bold text-lg text-slate-800">Personal Information</h3>
                      <p className="text-xs text-slate-400">Keep your delivery credentials up to date to avoid transit lag</p>
                    </div>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
                        id="edit-profile-btn"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleSaveProfile}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                        id="save-profile-btn"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Changes</span>
                      </button>
                    )}
                  </div>

                  {editSuccess && (
                    <div className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>Profile updated successfully!</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        className="block w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-emerald-500 disabled:opacity-75"
                        disabled={!isEditing}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        className="block w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-emerald-500 disabled:opacity-75"
                        disabled={!isEditing}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        className="block w-full px-3.5 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-emerald-500 disabled:opacity-75"
                        disabled={!isEditing}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Member Since</label>
                      <div className="px-3.5 py-2.5 bg-slate-50 border border-slate-150 rounded-xl text-slate-500 font-medium">
                        {user.memberSince}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spending Trends line chart card using Recharts */}
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6" id="spending-trends-card">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <h3 className="font-serif font-bold text-lg text-slate-800">Spending Trends</h3>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">A visual breakdown of your farm-to-table invoice amounts over the last 6 months</p>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100 self-start sm:self-auto">
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Total Spent</span>
                        <span className="text-lg font-serif font-black text-slate-900">₹{totalSpentLast6Months.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="w-px h-8 bg-slate-200" />
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase leading-none">Average Ticket</span>
                        <span className="text-lg font-serif font-black text-slate-900">₹{averageOrderSize.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="h-64 sm:h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={spendingTrendData}
                        margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="month" 
                          stroke="#94a3b8" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false}
                          dy={10}
                        />
                        <YAxis 
                          stroke="#94a3b8" 
                          fontSize={10} 
                          tickLine={false} 
                          axisLine={false} 
                          tickFormatter={(value) => `₹${value}`}
                        />
                        <Tooltip
                          content={<CustomTooltip />}
                          cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '4 4' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="amount"
                          stroke="#059669"
                          strokeWidth={3}
                          dot={{ r: 4, stroke: '#ffffff', strokeWidth: 2, fill: '#059669' }}
                          activeDot={{ r: 7, stroke: '#ffffff', strokeWidth: 3, fill: '#059669' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-50 text-xs">
                    <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between">
                      <span className="text-slate-500">Orders Sourced</span>
                      <strong className="text-slate-800 font-bold">{totalOrdersLast6Months} checkouts</strong>
                    </div>
                    <div className="p-3 bg-slate-50/50 rounded-2xl border border-slate-100 flex items-center justify-between">
                      <span className="text-slate-500">Peak Harvest Month</span>
                      <strong className="text-emerald-700 font-bold">{maxSpendMonth.monthName} (₹{maxSpendMonth.amount})</strong>
                    </div>
                    <div className="p-3 bg-emerald-50/40 rounded-2xl border border-emerald-100/50 flex items-center justify-between">
                      <span className="text-emerald-800 font-semibold">Average Savings (15%)</span>
                      <strong className="text-emerald-800 font-bold">₹{Math.round(totalSpentLast6Months * 0.15)} saved</strong>
                    </div>
                  </div>
                </div>

                {/* Promotional green discount card banner */}
                <div className="bg-amber-50 border border-amber-200/50 p-6 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center space-x-3.5">
                    <div className="p-3 bg-amber-100 rounded-2xl text-amber-800 shrink-0">
                      <Percent className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Special Seasonal Promotion Greens Coupon</h4>
                      <p className="text-xs text-slate-500">Apply coupon <strong className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">ORGANIC20</strong> on your next checkout for 20% flat discount!</p>
                    </div>
                  </div>
                  <button
                    onClick={onNavigateToCatalog}
                    className="px-5 py-2 bg-slate-900 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shrink-0"
                  >
                    Use Coupon
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6"
              >
                <h3 className="font-serif font-bold text-lg text-slate-800">Order History ({orders.length})</h3>

                {orders.length === 0 ? (
                  <div className="text-center py-10 bg-white rounded-3xl border border-slate-100 shadow-inner">
                    <p className="text-slate-400 text-sm font-semibold">You haven't placed any orders yet</p>
                    <button
                      onClick={onNavigateToCatalog}
                      className="mt-3 px-5 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
                    >
                      Shop Produce
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6" id="profile-orders-list">
                    {orders.map((ord) => {
                      const currentStep = getStatusStep(ord.status);
                      return (
                        <div key={ord.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-5">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-50 pb-4 gap-2">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-bold text-slate-800 text-sm">{ord.id}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  ord.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                                  ord.status === 'Cancelled' ? 'bg-rose-50 text-rose-600' :
                                  ord.status === 'Shipped' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'
                                }`}>
                                  {ord.status}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 font-bold uppercase">{ord.date}</span>
                            </div>
                            <div className="text-left sm:text-right">
                              <span className="text-[10px] text-slate-400 font-bold block uppercase">Total Invoice</span>
                              <span className="font-serif font-black text-slate-900 text-base">₹{ord.amount}</span>
                            </div>
                          </div>

                          {/* Order Dispatch Progress tracker bar */}
                          {ord.status !== 'Cancelled' ? (
                            <div className="space-y-4">
                              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hyperlocal Transit Milestones</span>
                              <div className="grid grid-cols-4 relative items-center gap-1">
                                {/* Connecting line */}
                                <div className="absolute left-[12%] right-[12%] h-1 bg-slate-100 top-[14px] -z-10">
                                  <div 
                                    className="bg-emerald-500 h-full transition-all duration-500" 
                                    style={{ width: `${(currentStep / 3) * 100}%` }}
                                  />
                                </div>

                                {/* Step 0 */}
                                <div className="flex flex-col items-center text-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                                    currentStep >= 0 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-400'
                                  }`}>
                                    {currentStep > 0 ? '✓' : '1'}
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider mt-1.5 block">Placed</span>
                                </div>

                                {/* Step 1 */}
                                <div className="flex flex-col items-center text-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                                    currentStep >= 1 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-400'
                                  }`}>
                                    {currentStep > 1 ? '✓' : '2'}
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider mt-1.5 block">Packing</span>
                                </div>

                                {/* Step 2 */}
                                <div className="flex flex-col items-center text-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                                    currentStep >= 2 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-400'
                                  }`}>
                                    {currentStep > 2 ? '✓' : '3'}
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider mt-1.5 block">Transit</span>
                                </div>

                                {/* Step 3 */}
                                <div className="flex flex-col items-center text-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                                    currentStep >= 3 ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-400'
                                  }`}>
                                    3
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider mt-1.5 block">Arrived</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="p-3 bg-rose-50 rounded-xl text-rose-700 text-xs font-medium">
                              This transaction was cancelled. Sourced funds are fully reversed back to original UPI/Card coordinates.
                            </div>
                          )}

                          {ord.status !== 'Cancelled' && (
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100/60 mt-4">
                              <span className="text-[11px] text-slate-400 font-medium">Need live transit updates? Open our active timeline.</span>
                              <button
                                onClick={() => {
                                  setSelectedTrackingOrder(ord);
                                  setSimulatedStep(null);
                                }}
                                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm border border-emerald-100/30 hover:border-transparent shrink-0"
                                id={`track-order-btn-${ord.id}`}
                              >
                                <Navigation className="w-3.5 h-3.5" />
                                <span>Track Order Timeline</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'loyalty' && (
              <motion.div
                key="loyalty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="space-y-6"
              >
                <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-amber-100 rounded-2xl text-amber-800 shrink-0">
                      <Gift className="w-8 h-8 animate-bounce-slow" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-lg text-slate-900">FoodPoints Rewards Circle</h3>
                      <p className="text-xs text-slate-500">Every spend generates 10% cashpoints. Settle point balances instantly for flat discounts or custom free artisanal bakery treats.</p>
                    </div>
                  </div>

                  {/* Progress tracker */}
                  <div className="space-y-2 pb-2">
                    <div className="flex justify-between items-end text-xs">
                      <span className="font-bold text-slate-700">Platinum Goal progress</span>
                      <span className="font-mono text-emerald-700 font-bold">{user.points}/3,000 pts</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-amber-400 to-amber-500 h-full" style={{ width: `${(user.points / 3000) * 100}%` }} />
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium block">Qualify for double point speed multipliers on green greens once you cross 3,000 points.</span>
                  </div>

                  {/* Available redemptions cards */}
                  <div className="space-y-3">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Claimable Rewards (FoodPoints Settlement)</span>
                    
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="block text-sm font-bold text-slate-800">Flat ₹200 Flat Basket Discount</span>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Settles: 2,000 points</span>
                      </div>
                      <button className="px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer">
                        Redeem Now
                      </button>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="block text-sm font-bold text-slate-800">Free Artisanal Sourdough Loaf Voucher</span>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Settles: 1,500 points</span>
                      </div>
                      <button className="px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer">
                        Redeem Now
                      </button>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between opacity-50">
                      <div className="space-y-0.5">
                        <span className="block text-sm font-bold text-slate-800">Free Gourmet Cheese Board Platter</span>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase">Settles: 4,000 points</span>
                      </div>
                      <button disabled className="px-4 py-2 bg-slate-300 text-white rounded-xl text-xs font-bold transition-all cursor-not-allowed">
                        Locked
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Order Tracking Modal */}
      <AnimatePresence>
        {selectedTrackingOrder && (() => {
          const defaultStep = getOrderStep(selectedTrackingOrder);
          const activeStep = simulatedStep !== null ? simulatedStep : defaultStep;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="order-tracking-modal-root">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                onClick={() => setSelectedTrackingOrder(null)}
              />

              {/* Modal Content Card */}
              <motion.div
                initial={{ scale: 0.95, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 30, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="bg-white rounded-3xl border border-slate-100 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative z-10 max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedTrackingOrder(null)}
                  className="absolute top-4 right-4 p-2 bg-slate-50/80 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors cursor-pointer z-20"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Modal Header */}
                <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-3 shrink-0">
                  <div className="flex items-center space-x-2">
                    <span className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                      Live Delivery
                    </span>
                    <span className="text-slate-500 text-xs">•</span>
                    <span className="text-slate-300 font-mono text-xs font-bold">{selectedTrackingOrder.id}</span>
                  </div>

                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif font-black text-xl text-white">Track Fresh Harvest</h3>
                    <div className="text-right">
                      <span className="block text-[9px] text-slate-400 font-bold uppercase leading-none">Amount Paid</span>
                      <span className="font-serif font-black text-emerald-400 text-lg">₹{selectedTrackingOrder.amount}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-800 text-[10px] text-slate-300">
                    <div>
                      <span className="block text-slate-500 font-bold uppercase">Date Sourced</span>
                      <span className="font-semibold">{selectedTrackingOrder.date}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 font-bold uppercase">Payment Mode</span>
                      <span className="font-semibold flex items-center gap-1">
                        {selectedTrackingOrder.paymentMethod === 'UPI' ? '⚡ UPI Instant' : '💳 Credit Card'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live Delivery Agent & ETA */}
                <div className="px-6 py-4 bg-emerald-50/50 border-b border-slate-100 flex items-center justify-between gap-4 shrink-0 font-sans">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-600/10 text-emerald-800 rounded-full flex items-center justify-center font-black text-sm border border-emerald-200 shrink-0">
                      RS
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Hyperlocal Rider</span>
                      <span className="text-sm font-bold text-slate-800">Rohan Sharma</span>
                    </div>
                  </div>

                  <div className="text-right bg-white px-3.5 py-1.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase leading-none">Est. Arrival</span>
                      <span className="text-xs font-bold text-emerald-700 font-mono">15-25 Mins</span>
                    </div>
                  </div>
                </div>

                {/* Timeline content (Scrollable) */}
                <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                  {/* Timeline track container */}
                  <div className="relative pl-2 font-sans">
                    {/* Background grey line */}
                    <div className="absolute left-[19px] top-4 bottom-4 w-1 bg-slate-100 rounded-full" />
                    
                    {/* Active green progress line */}
                    <motion.div
                      className="absolute left-[19px] top-4 w-1 bg-emerald-600 rounded-full origin-top"
                      initial={{ height: '0%' }}
                      animate={{ height: `${(activeStep / 3) * 100}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />

                    {/* Timeline items */}
                    <div className="space-y-6 relative">
                      {TIMELINE_STEPS.map((step, idx) => {
                        const isCompleted = idx < activeStep;
                        const isActive = idx === activeStep;
                        const StepIcon = step.icon;

                        return (
                          <div
                            key={step.label}
                            className="flex items-start gap-4 cursor-pointer group"
                            onClick={() => setSimulatedStep(idx)}
                          >
                            {/* Step bullet */}
                            <motion.div
                              animate={{
                                scale: isActive ? [1, 1.12, 1] : 1,
                                backgroundColor: isCompleted || isActive ? '#059669' : '#ffffff',
                                borderColor: isCompleted || isActive ? '#059669' : '#cbd5e1',
                                color: isCompleted || isActive ? '#ffffff' : '#94a3b8',
                                boxShadow: isActive ? '0 0 14px rgba(16, 185, 129, 0.45)' : 'none',
                              }}
                              transition={isActive ? { repeat: Infinity, duration: 2, ease: 'easeInOut' } : { duration: 0.2 }}
                              className="w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 shrink-0"
                            >
                              {isCompleted ? (
                                <Check className="w-4 h-4 font-black text-white" />
                              ) : (
                                <StepIcon className="w-4 h-4" />
                              )}
                            </motion.div>

                            {/* Step Description */}
                            <div className="pt-1 flex-grow">
                              <div className="flex justify-between items-baseline">
                                <h4 className={`font-serif text-sm font-bold transition-colors ${
                                  isActive ? 'text-emerald-700 font-extrabold' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                                }`}>
                                  {step.label}
                                </h4>
                                <span className="text-[10px] font-mono font-medium text-slate-400">{step.time}</span>
                              </div>
                              <p className={`text-xs mt-0.5 transition-colors leading-relaxed ${
                                isActive ? 'text-slate-600 font-medium' : isCompleted ? 'text-slate-500' : 'text-slate-400'
                              }`}>
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Developer simulator sandbox message */}
                <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 shrink-0 select-none">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-ping" />
                    <span>🧪 <strong>Sandbox:</strong> Tap any milestone icon to switch progress state!</span>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
