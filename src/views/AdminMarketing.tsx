import React, { useState, useEffect } from 'react';
import { BadgePercent, Plus, Tag, Trash2, Calendar, Sparkles, Clock, Edit3, Check, TrendingUp, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Coupon } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MarketingProps {
  coupons: Coupon[];
  onAddCoupon: (coupon: Coupon) => void;
  onRemoveCoupon: (code: string) => void;
}

export default function AdminMarketing({ coupons, onAddCoupon, onRemoveCoupon }: MarketingProps) {
  // Coupon creator form
  const [newCode, setNewCode] = useState('');
  const [newDiscount, setNewDiscount] = useState('');
  const [newTerms, setNewTerms] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  // Flash Sale Timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setShowSuccess(false);

    if (!newCode) {
      setError('Coupon code is required.');
      return;
    }
    if (coupons.some((c) => c.code.toUpperCase() === newCode.toUpperCase())) {
      setError('A coupon with this code already exists.');
      return;
    }
    if (!newDiscount) {
      setError('Discount text description is required.');
      return;
    }

    const created: Coupon = {
      code: newCode.toUpperCase(),
      discountText: newDiscount,
      terms: newTerms || 'No minimum spend required',
      uses: 0,
      status: 'Active'
    };

    onAddCoupon(created);
    setNewCode('');
    setNewDiscount('');
    setNewTerms('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Recharts campaign performance dataset
  const chartData = [
    { name: 'FRESH150', 'Discount Spend (₹)': 45000, 'Attributed Rev (₹)': 288000, ROAS: 6.4, color: '#10b981' },
    { name: 'ORGANIC20', 'Discount Spend (₹)': 24500, 'Attributed Rev (₹)': 200900, ROAS: 8.2, color: '#fbbf24' },
    { name: 'FREESHIP', 'Discount Spend (₹)': 55000, 'Attributed Rev (₹)': 324500, ROAS: 5.9, color: '#6366f1' }
  ];

  const pad = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="space-y-8 animate-fade-in" id="admin-marketing-view">
      
      {/* 1. FLASH SALES AND COUNTDOWN */}
      <div className="p-6 sm:p-8 bg-amber-50 rounded-3xl border border-amber-200/60 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center shadow-sm" id="flash-sale-card">
        <div className="lg:col-span-2 space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-200 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>Active Promotion Event</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 leading-tight">Weekend Organic Citrus Flash Sale</h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Weekend surges are currently yielding higher average basket size (₹750). Keep counters active and monitor customer segments directly from here.
          </p>

          {/* Clock tracker */}
          <div className="flex items-center space-x-3 pt-2">
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-base px-3 py-1.5 rounded-xl">
                {pad(timeLeft.hours)}
              </div>
              <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Hours</span>
            </div>
            <span className="text-slate-800 font-bold text-base mb-4">:</span>
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-base px-3 py-1.5 rounded-xl">
                {pad(timeLeft.minutes)}
              </div>
              <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Mins</span>
            </div>
            <span className="text-slate-800 font-bold text-base mb-4">:</span>
            <div className="flex flex-col items-center">
              <div className="bg-slate-900 text-white font-mono font-bold text-base px-3 py-1.5 rounded-xl">
                {pad(timeLeft.seconds)}
              </div>
              <span className="text-[9px] text-slate-400 font-bold uppercase mt-1">Secs</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-amber-200 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Campaign Target</span>
            <h4 className="font-bold text-slate-800 text-sm">₹1,50,000 Flash Goal</h4>
            <div className="w-full bg-slate-100 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-500 h-full" style={{ width: '83%' }} />
            </div>
            <span className="text-[10px] text-emerald-600 font-semibold mt-1 block">83% complete (₹1,24,500 raised)</span>
          </div>
          <button 
            onClick={() => alert('Launching Event editor modal...')}
            className="w-full py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Event</span>
          </button>
        </div>
      </div>

      {/* 2. RECHARTS CAMPAIGN ROAS PERFORMANCE GRAPH */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Campaign visual bar graph */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Campaign Revenue Performance</h3>
            <p className="text-xs text-slate-500 font-medium">Comparison of discount spends (input) vs attributed marketplace revenues (output) in real-time</p>
          </div>

          {/* Bar Chart block */}
          <div className="h-64" id="marketing-bar-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={11} stroke="#94a3b8" tickLine={false} />
                <YAxis fontSize={11} stroke="#94a3b8" tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '11px' }}
                />
                <Bar dataKey="Discount Spend (₹)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Attributed Rev (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attributed stats bar footer */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-50 text-center">
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Total Dis. Value</span>
              <span className="text-xl font-serif font-black text-slate-900">₹1,24,500</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Attributed Rev</span>
              <span className="text-xl font-serif font-black text-slate-900">₹8,13,400</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Average ROAS</span>
              <span className="text-xl font-serif font-black text-emerald-600">6.8x</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Coupon Generator Form */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Add New Promo Coupon</h3>
            <p className="text-xs text-slate-400">Generate fresh vouchers to immediately publish to buyers basket panels</p>
          </div>

          {showSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-800 flex items-center gap-1.5">
              <Check className="w-4 h-4 shrink-0" />
              <span>Coupon published successfully!</span>
            </div>
          )}
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs font-semibold text-rose-800 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs text-slate-600">
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1" htmlFor="mkt-code">Coupon Code</label>
              <input
                type="text"
                id="mkt-code"
                required
                className="block w-full py-2.5 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-bold uppercase focus:outline-none focus:border-emerald-500"
                placeholder="Ex: SPECIAL30"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1" htmlFor="mkt-disc">Discount Text</label>
              <input
                type="text"
                id="mkt-disc"
                required
                className="block w-full py-2.5 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                placeholder="Ex: ₹300 OFF Flat"
                value={newDiscount}
                onChange={(e) => setNewDiscount(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1" htmlFor="mkt-terms">Spend Terms</label>
              <input
                type="text"
                id="mkt-terms"
                className="block w-full py-2.5 px-3.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:border-emerald-500"
                placeholder="Ex: Min. spend ₹2,000"
                value={newTerms}
                onChange={(e) => setNewTerms(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
              id="submit-new-coupon"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Promo Code</span>
            </button>
          </form>
        </div>

      </div>

      {/* 3. ACTIVE COUPON CODES MANAGEMENT PANELS */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="marketing-coupons-table-wrapper">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-serif font-bold text-lg text-slate-900">Active Coupon Database</h3>
          <p className="text-xs text-slate-500">Overview of all active campaigns with dynamic usage counts</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="admin-marketing-coupons-table">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-150 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Coupon Code</th>
                <th className="py-4 px-6">Discount Description</th>
                <th className="py-4 px-6">Eligibility Conditions</th>
                <th className="py-4 px-6">Total Uses</th>
                <th className="py-4 px-6">Campaign Status</th>
                <th className="py-4 px-6 text-center">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {coupons.map((coup) => (
                <tr key={coup.code} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="font-mono font-black text-slate-800 bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1.5 rounded-lg shadow-sm">
                      {coup.code}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-bold text-slate-800">{coup.discountText}</td>
                  <td className="py-4 px-6 font-medium text-slate-500">{coup.terms}</td>
                  <td className="py-4 px-6 font-semibold text-slate-800 font-mono">{coup.uses.toLocaleString()}</td>
                  <td className="py-4 px-6">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      coup.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {coup.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button
                      onClick={() => onRemoveCoupon(coup.code)}
                      className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
                      title="Remove Coupon"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
