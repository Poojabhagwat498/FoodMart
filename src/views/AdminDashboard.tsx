import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Package, 
  Users, 
  ShieldAlert, 
  Sparkles, 
  ShoppingBag, 
  ArrowUpRight, 
  Zap, 
  Calendar, 
  Flame, 
  Info, 
  ArrowRight, 
  Activity, 
  CheckCircle2, 
  Clock, 
  ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order, Customer } from '../types';

interface DashboardProps {
  orders: Order[];
  customers: Customer[];
  onSetAdminView: (view: string) => void;
}

// Robust helper to parse order dates of formats:
// "Oct 24, 2023 • 10:24 AM" or "Jul 3, 2026, 01:04 AM" or ISO dates
function normalizeDateToYYYYMMDD(dateStr: string): string {
  if (!dateStr) return '';
  try {
    const cleanDateStr = dateStr.split('•')[0].split(',')[0].trim();
    const dateObj = new Date(cleanDateStr);
    if (isNaN(dateObj.getTime())) {
      const directObj = new Date(dateStr);
      if (!isNaN(directObj.getTime())) {
        return directObj.toISOString().split('T')[0];
      }
      return '';
    }
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch (e) {
    return '';
  }
}

export default function AdminDashboard({ orders, customers, onSetAdminView }: DashboardProps) {
  // Stat aggregations
  const totalSales = orders.reduce((acc, o) => o.status !== 'Cancelled' ? acc + o.amount : acc, 0);
  const processedOrders = orders.filter((o) => o.status === 'Delivered').length;
  const processingOrders = orders.filter((o) => o.status === 'Processing').length;
  const activeCustomersCount = customers.length;

  // HEATMAP STATES
  const [heatmapMode, setHeatmapMode] = useState<'rolling' | '2023' | '2026'>('2023'); // Default to 2023 to show pre-populated data instantly
  const [isSimulatedEnabled, setIsSimulatedEnabled] = useState(true);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [hoveredDay, setHoveredDay] = useState<{ date: Date; x: number; y: number; count: number; total: number } | null>(null);

  // Group real orders by YYYY-MM-DD
  const ordersByDate = useMemo(() => {
    const groups: Record<string, { orders: Order[]; count: number; totalAmount: number }> = {};
    orders.forEach((order) => {
      const yyyymmdd = normalizeDateToYYYYMMDD(order.date);
      if (!yyyymmdd) return;
      
      if (!groups[yyyymmdd]) {
        groups[yyyymmdd] = { orders: [], count: 0, totalAmount: 0 };
      }
      groups[yyyymmdd].orders.push(order);
      groups[yyyymmdd].count += 1;
      groups[yyyymmdd].totalAmount += order.amount;
    });
    return groups;
  }, [orders]);

  // Dynamic helper to get activity (real or simulated) on any date
  const getDayActivity = (dateStr: string) => {
    // 1. Check real orders first
    if (ordersByDate[dateStr]) {
      return ordersByDate[dateStr];
    }
    
    // 2. If simulated data is enabled, generate deterministic activity based on a date hash
    if (isSimulatedEnabled) {
      let hash = 0;
      for (let i = 0; i < dateStr.length; i++) {
        hash = dateStr.charCodeAt(i) + ((hash << 5) - hash);
      }
      const seed = Math.abs(hash);
      
      // We want about 35% of days to have no orders for realistic heatmap look
      const hasOrders = (seed % 10) > 3;
      if (!hasOrders) return { count: 0, totalAmount: 0, orders: [] };
      
      // 1 to 4 orders on active days
      const count = (seed % 4) + 1;
      // Average order amount between ₹200 and ₹2500
      const totalAmount = count * ((seed % 12) * 150 + 200);
      
      // Generate realistic simulated Order items to show in the details pane when clicked
      const simulatedOrders: Order[] = Array.from({ length: count }).map((_, idx) => {
        const names = [
          'Aarav Mehta', 'Ananya Iyer', 'Kabir Sen', 'Diya Patel', 
          'Vihaan Nair', 'Riya Joshi', 'Ishaan Gupta', 'Zara Ali', 
          'Neil Dsouza', 'Kiara Bakshi', 'Dev Sharma', 'Meera Rao'
        ];
        const payments: ('UPI' | 'Card')[] = ['UPI', 'Card'];
        const statuses: Order['status'][] = ['Delivered', 'Processing', 'Shipped'];
        
        const orderSeed = seed + idx;
        const amount = ((orderSeed % 12) * 150 + 200);
        
        return {
          id: `#SIM-${(orderSeed % 9000) + 1000}`,
          date: `${dateStr} • ${String((orderSeed % 12) + 1).padStart(2, '0')}:${String((orderSeed * 7) % 60).padStart(2, '0')} ${orderSeed % 2 === 0 ? 'AM' : 'PM'}`,
          customerName: names[orderSeed % names.length],
          avatarText: names[orderSeed % names.length].split(' ').map(n => n[0]).join(''),
          paymentMethod: payments[orderSeed % payments.length],
          amount,
          status: statuses[orderSeed % statuses.length],
        };
      });

      return { count, totalAmount, orders: simulatedOrders };
    }
    
    return { count: 0, totalAmount: 0, orders: [] };
  };

  // Generate date list based on selected mode
  const days = useMemo(() => {
    const list: Date[] = [];
    if (heatmapMode === 'rolling') {
      const today = new Date();
      // Rolling 24 weeks
      const totalDays = 24 * 7;
      const startDate = new Date();
      startDate.setDate(today.getDate() - totalDays + 1);
      
      // Align startDate to Sunday of that week
      const dayOfWeek = startDate.getDay();
      startDate.setDate(startDate.getDate() - dayOfWeek);

      for (let i = 0; i < 24 * 7; i++) {
        const current = new Date(startDate);
        current.setDate(startDate.getDate() + i);
        list.push(current);
      }
    } else {
      // Full Calendar Year
      const year = heatmapMode === '2023' ? 2023 : 2026;
      const startDate = new Date(year, 0, 1);
      
      // Align to Sunday
      const dayOfWeek = startDate.getDay();
      startDate.setDate(startDate.getDate() - dayOfWeek);

      const endDate = new Date(year, 11, 31);
      const endDayOfWeek = endDate.getDay();
      endDate.setDate(endDate.getDate() + (6 - endDayOfWeek));

      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      for (let i = 0; i < diffDays; i++) {
        const current = new Date(startDate);
        current.setDate(startDate.getDate() + i);
        list.push(current);
      }
    }
    return list;
  }, [heatmapMode]);

  // Chunk days list into 7-day weeks (Sunday - Saturday)
  const weeks = useMemo(() => {
    const chunked: Date[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      chunked.push(days.slice(i, i + 7));
    }
    return chunked;
  }, [days]);

  // Compute month labels with correct column placements
  const monthLabels = useMemo(() => {
    const labels: { text: string; colIndex: number }[] = [];
    let lastMonth = -1;
    
    weeks.forEach((week, idx) => {
      const middleDay = week[3]; // Check the middle of the week to map accurately
      if (middleDay) {
        const month = middleDay.getMonth();
        if (month !== lastMonth) {
          labels.push({
            text: middleDay.toLocaleString('en-US', { month: 'short' }),
            colIndex: idx
          });
          lastMonth = month;
        }
      }
    });
    return labels;
  }, [weeks]);

  // Color mapping based on intensity thresholds
  const getIntensityColor = (count: number, amount: number) => {
    if (count === 0) return 'bg-slate-100/70 hover:bg-slate-200/80 border border-transparent';
    if (amount < 600) return 'bg-emerald-100 border border-emerald-200/30 text-emerald-800 hover:scale-110';
    if (amount < 1500) return 'bg-emerald-300 border border-emerald-400/30 text-emerald-950 hover:scale-110';
    if (amount < 3000) return 'bg-emerald-500 border border-emerald-600/30 text-white hover:scale-110 shadow-sm';
    return 'bg-emerald-700 border border-emerald-800/30 text-white hover:scale-110 shadow-md';
  };

  const handleMouseEnterDay = (e: React.MouseEvent<HTMLButtonElement>, day: Date, count: number, total: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentEl = e.currentTarget.offsetParent as HTMLElement;
    if (parentEl) {
      const parentRect = parentEl.getBoundingClientRect();
      setHoveredDay({
        date: day,
        x: rect.left - parentRect.left + rect.width / 2,
        y: rect.top - parentRect.top - 8,
        count,
        total
      });
    }
  };

  const selectedDayActivity = useMemo(() => {
    if (!selectedDay) return null;
    const dateStr = normalizeDateToYYYYMMDD(selectedDay.toISOString());
    return getDayActivity(dateStr);
  }, [selectedDay, isSimulatedEnabled]);

  return (
    <div className="space-y-8 animate-fade-in" id="admin-dashboard-view">
      
      {/* 1. OPERATIONS HEADER */}
      <div className="p-8 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-900 rounded-3xl text-white relative overflow-hidden border border-slate-700 shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 space-y-3.5 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-800/80 border border-emerald-700/80 rounded-full text-xs font-semibold text-emerald-300 uppercase tracking-wide">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Administrator Session Secure</span>
          </span>
          <h2 className="text-3xl font-serif font-black leading-tight">Welcome to FoodMart Operations Control!</h2>
          <p className="text-slate-300 text-sm">
            Review live fulfillment metrics, update organic inventories, and manage local express courier routes from a single, fast workspace.
          </p>
        </div>

        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-emerald-600/10 blur-2xl pointer-events-none" />
      </div>

      {/* 2. STAT TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="dashboard-stat-tiles">
        
        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Sales Revenue</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">₹{totalSales.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>+14.2% weekly surge</span>
            </span>
          </div>
          <div className="p-3.5 bg-emerald-50 rounded-2xl text-emerald-700 shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Fulfillment Queue</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">{orders.length}</span>
            <span className="text-[10px] text-amber-600 font-bold">
              {processingOrders} in Packing Centers
            </span>
          </div>
          <div className="p-3.5 bg-amber-50 rounded-2xl text-amber-700 shrink-0">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Plus CRM Members</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">{activeCustomersCount}</span>
            <span className="text-[10px] text-emerald-600 font-semibold">92.4% retention rate</span>
          </div>
          <div className="p-3.5 bg-indigo-50 rounded-2xl text-indigo-700 shrink-0">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Success Delivery Rate</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">98.4%</span>
            <span className="text-[10px] text-slate-400 font-semibold">Goal standard: 98%</span>
          </div>
          <div className="p-3.5 bg-rose-50 rounded-2xl text-rose-700 shrink-0">
            <Zap className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* 3. CALENDAR HEATMAP CONTAINER */}
      <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-6 relative" id="calendar-heatmap-widget">
        
        {/* HEATMAP HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                <Calendar className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-serif font-black text-lg text-slate-800 flex items-center gap-1.5">
                <span>Fulfillment Heatmap</span>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-[9px] font-extrabold uppercase tracking-wide">
                  <Flame className="w-2.5 h-2.5" />
                  <span>D3 ScaleEngine</span>
                </span>
              </h3>
            </div>
            <p className="text-xs text-slate-400">Track and visualize the intensity of checkouts and logistics load across days</p>
          </div>

          {/* CONTROLS BAR */}
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Mode Selectors */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1">
              <button
                onClick={() => { setHeatmapMode('rolling'); setSelectedDay(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  heatmapMode === 'rolling' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Rolling 6M
              </button>
              <button
                onClick={() => { setHeatmapMode('2023'); setSelectedDay(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  heatmapMode === '2023' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Year 2023
              </button>
              <button
                onClick={() => { setHeatmapMode('2026'); setSelectedDay(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  heatmapMode === '2026' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Year 2026
              </button>
            </div>

            {/* Simulated Activity Toggle */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isSimulatedEnabled}
                onChange={(e) => { setIsSimulatedEnabled(e.target.checked); setSelectedDay(null); }}
                className="sr-only peer"
              />
              <div className="w-8.5 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-emerald-600 relative" />
              <span className="text-[10px] font-extrabold text-slate-400 peer-checked:text-emerald-700 uppercase tracking-wide">Simulated trends</span>
            </label>

          </div>
        </div>

        {/* HEATMAP MAIN DISPLAY GRID */}
        <div className="relative">
          
          <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-track-slate-50 scrollbar-thumb-slate-200">
            <div className="min-w-[820px] flex gap-2 pt-6 relative px-1">
              
              {/* Row weekday label tags (aligned beautifully to standard h-3 and gap-1) */}
              <div className="flex flex-col gap-1 text-[9px] text-slate-400 font-extrabold pr-2 select-none justify-center h-[98px] pt-1">
                <div className="h-3 flex items-center justify-end"></div> {/* Sun */}
                <div className="h-3 flex items-center justify-end">Mon</div> {/* Mon */}
                <div className="h-3 flex items-center justify-end"></div> {/* Tue */}
                <div className="h-3 flex items-center justify-end">Wed</div> {/* Wed */}
                <div className="h-3 flex items-center justify-end"></div> {/* Thu */}
                <div className="h-3 flex items-center justify-end">Fri</div> {/* Fri */}
                <div className="h-3 flex items-center justify-end"></div> {/* Sat */}
              </div>

              {/* Heatmap Grid Section */}
              <div className="flex-grow flex flex-col relative">
                
                {/* Months layout tags absolute above columns */}
                <div className="relative h-4 text-[9px] text-slate-400 font-extrabold select-none mb-1">
                  {monthLabels.map((label, idx) => (
                    <div 
                      key={idx} 
                      className="absolute font-serif"
                      style={{ left: `${label.colIndex * 15}px` }}
                    >
                      {label.text}
                    </div>
                  ))}
                </div>

                {/* Days matrix grouped by week columns */}
                <div className="flex gap-1 relative">
                  {weeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-1 w-3 shrink-0">
                      {week.map((day, dayIdx) => {
                        const dateStr = normalizeDateToYYYYMMDD(day.toISOString());
                        const activity = getDayActivity(dateStr);
                        const isSelected = selectedDay && normalizeDateToYYYYMMDD(selectedDay.toISOString()) === dateStr;
                        const colorClass = getIntensityColor(activity.count, activity.totalAmount);
                        
                        return (
                          <button
                            key={dayIdx}
                            onClick={() => setSelectedDay(day)}
                            onMouseEnter={(e) => handleMouseEnterDay(e, day, activity.count, activity.totalAmount)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`w-3 h-3 rounded-sm transition-all focus:outline-none cursor-pointer duration-150 ${colorClass} ${
                              isSelected ? 'ring-2 ring-indigo-600 scale-125 z-10 shadow-sm' : ''
                            }`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>

          {/* FLOATING HOVER TOOLTIP CARD */}
          <AnimatePresence>
            {hoveredDay && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute z-20 pointer-events-none p-3 bg-slate-950 border border-slate-900 rounded-xl shadow-xl text-white text-xs max-w-[200px] leading-relaxed"
                style={{
                  left: `${hoveredDay.x}px`,
                  top: `${hoveredDay.y}px`,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <div className="space-y-1">
                  <span className="block font-bold text-slate-300">
                    {hoveredDay.date.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                  <div className="flex items-center gap-1.5 pt-0.5">
                    <span className={`w-2 h-2 rounded-full ${hoveredDay.count > 0 ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    <span className="font-bold text-[10px]">
                      {hoveredDay.count === 0 ? 'No checkouts' : `${hoveredDay.count} order${hoveredDay.count > 1 ? 's' : ''}`}
                    </span>
                  </div>
                  {hoveredDay.count > 0 && (
                    <span className="block font-bold text-emerald-400 text-[10px] pl-3.5">
                      Total: ₹{Math.round(hoveredDay.total).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* BOTTOM METRICS AND LEGEND FOOTER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-50 text-xs">
          
          <div className="flex items-center gap-2 text-slate-400">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            <span>💡 Tap any active cell to view detailed packing records below</span>
          </div>

          {/* HEATMAP COLOR SCALE LEGEND */}
          <div className="flex items-center gap-1.5 select-none text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <span>Less</span>
            <div className="w-3 h-3 rounded-sm bg-slate-100/70 border border-transparent" />
            <div className="w-3 h-3 rounded-sm bg-emerald-100 border border-emerald-200/30" />
            <div className="w-3 h-3 rounded-sm bg-emerald-300 border border-emerald-400/30" />
            <div className="w-3 h-3 rounded-sm bg-emerald-500 border border-emerald-600/30" />
            <div className="w-3 h-3 rounded-sm bg-emerald-700 border border-emerald-800/30" />
            <span>More</span>
          </div>

        </div>

        {/* 3.1 DYNAMIC HEATMAP DETAILS PANEL */}
        <AnimatePresence mode="wait">
          {selectedDay && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-4 overflow-hidden pt-4"
              id="heatmap-selected-details-drawer"
            >
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider leading-none">Selected Date Ledger</span>
                    <span className="text-sm font-serif font-black text-slate-800 block">
                      {selectedDay.toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedDay(null)}
                  className="text-[10px] text-slate-400 hover:text-indigo-600 font-bold cursor-pointer hover:underline"
                >
                  Close Ledger
                </button>
              </div>

              {/* Day stats and orders listing */}
              {!selectedDayActivity || selectedDayActivity.count === 0 ? (
                <div className="py-6 text-center text-slate-400 text-xs flex flex-col items-center justify-center space-y-1.5">
                  <Clock className="w-5 h-5 text-slate-300" />
                  <p className="font-bold text-slate-500">No transactions recorded on this date</p>
                  <p className="text-[10px] text-slate-400">Try clicking on a darker green block to review active customer records.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Summary row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-3.5 rounded-xl border border-slate-200/50">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Fulfillment Count</span>
                      <span className="text-base font-bold text-slate-800">{selectedDayActivity.count} Order{selectedDayActivity.count > 1 ? 's' : ''}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Aggregate Value</span>
                      <span className="text-base font-serif font-black text-emerald-700">₹{Math.round(selectedDayActivity.totalAmount).toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Data Node</span>
                      <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2 py-0.5 inline-block mt-0.5">
                        {selectedDayActivity.orders[0]?.id.startsWith('#SIM-') ? 'Simulated Trends' : 'Live Shop Database'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Status Checklist</span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded px-2 py-0.5 inline-block mt-0.5">
                        100% Authorized
                      </span>
                    </div>
                  </div>

                  {/* Orders lists */}
                  <div className="divide-y divide-slate-100 bg-white border border-slate-200/50 rounded-xl overflow-hidden shadow-sm">
                    {selectedDayActivity.orders.map((o) => {
                      const isSimulated = o.id.startsWith('#SIM-');
                      
                      return (
                        <div key={o.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-3 hover:bg-slate-50/50 transition-all">
                          <div className="flex items-center space-x-3.5">
                            <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-extrabold flex items-center justify-center shrink-0 border border-slate-200">
                              {o.avatarText}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-800">{o.customerName}</span>
                                <span className={`text-[8px] font-bold px-1.5 rounded-md ${
                                  isSimulated ? 'bg-slate-100 text-slate-400' : 'bg-indigo-50 text-indigo-600'
                                }`}>
                                  {isSimulated ? 'Mock' : 'Live'}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 font-mono block">
                                {o.id} • {o.paymentMethod} Payment
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-6 text-right">
                            <div>
                              <span className="font-serif font-black text-slate-950 block text-sm">₹{o.amount}</span>
                              <span className="text-[9px] text-slate-400 block">{o.date.split('•')[1]?.trim() || 'Fulfillment Node'}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                o.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                                o.status === 'Cancelled' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-700'
                              }`}>{o.status}</span>
                              
                              {/* Quick-action to view details if it is a real order */}
                              {!isSimulated && (
                                <button
                                  onClick={() => onSetAdminView('orders')}
                                  className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                                  title="Fulfill order in Operations view"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* 4. QUICK ACTIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Quick card: Recent Orders overview */}
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4 md:col-span-2">
          <div className="flex justify-between items-center pb-2 border-b border-slate-50">
            <div>
              <h3 className="font-serif font-bold text-base text-slate-800">Active Packing Queue</h3>
              <p className="text-xs text-slate-400">Orders currently in-packing or pending delivery routing</p>
            </div>
            <button
              onClick={() => onSetAdminView('orders')}
              className="text-xs text-emerald-700 font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Manage List</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-50">
            {orders.slice(0, 3).map((o) => (
              <div key={o.id} className="py-3 flex items-center justify-between text-xs gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 font-bold flex items-center justify-center">
                    {o.avatarText}
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">{o.customerName}</span>
                    <span className="text-[10px] text-slate-400 block font-bold">{o.id} • {o.paymentMethod}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-serif font-black text-slate-900 block">₹{o.amount}</span>
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                    o.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' :
                    o.status === 'Cancelled' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-700'
                  }`}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick card: Campaign performance */}
        <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-50">
            <div>
              <h3 className="font-serif font-bold text-base text-slate-800">Campaign ROAS</h3>
              <p className="text-xs text-slate-400">Marketing yield performance</p>
            </div>
            <button
              onClick={() => onSetAdminView('marketing')}
              className="text-xs text-emerald-700 font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Marketing Hub</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-50 text-center space-y-1">
              <span className="block text-3xl font-serif font-black text-emerald-800">6.8x</span>
              <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average Campaign ROAS</span>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Weekend Surge Coupon</span>
                <span className="font-bold text-emerald-700">8.2x ROAS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">First-User FRESH150</span>
                <span className="font-bold text-slate-800">6.4x ROAS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">FreeShip Campaign</span>
                <span className="font-bold text-slate-800">5.9x ROAS</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
