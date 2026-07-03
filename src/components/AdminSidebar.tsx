import React from 'react';
import { LayoutDashboard, ShoppingCart, Users, BadgePercent, ArrowLeftRight, Settings, ShieldAlert, Sparkles, Cloud } from 'lucide-react';

interface SidebarProps {
  currentAdminView: string;
  onSetAdminView: (view: string) => void;
  onExitAdmin: () => void;
  ordersCount: number;
  customersCount: number;
}

export default function AdminSidebar({
  currentAdminView,
  onSetAdminView,
  onExitAdmin,
  ordersCount,
  customersCount,
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'orders', label: 'Orders List', icon: ShoppingCart, badge: ordersCount },
    { id: 'customers', label: 'Customers CRM', icon: Users, badge: customersCount },
    { id: 'marketing', label: 'Marketing Hub', icon: BadgePercent, badge: 'New' },
    { id: 'cloudinary', label: 'Cloudinary Media', icon: Cloud, badge: 'CDN' }
  ];

  return (
    <div className="w-full lg:w-64 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between rounded-3xl h-fit lg:min-h-[80vh] border border-slate-800 shadow-xl shrink-0" id="admin-workstation-sidebar">
      <div className="space-y-8">
        {/* Workspace Brand Title */}
        <div className="flex items-center space-x-2.5 pb-4 border-b border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
            <span className="font-serif text-lg font-black text-white">F</span>
          </div>
          <div>
            <span className="text-lg font-serif font-black tracking-tight text-white block">Mart HQ</span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-emerald-400 block -mt-0.5">Admin Workstation</span>
          </div>
        </div>

        {/* Navigation Item Cards */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentAdminView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSetAdminView(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/10'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && (
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-emerald-800 text-white' : 'bg-slate-800 text-emerald-400 border border-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Exit workstation button */}
      <div className="pt-6 border-t border-slate-800 mt-6 space-y-4">
        <div className="p-3.5 bg-slate-800/40 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Station Health</span>
          <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
            <span>Secure Database Live</span>
          </span>
        </div>

        <button
          onClick={onExitAdmin}
          className="w-full py-2.5 bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700"
          id="exit-workstation-btn"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          <span>Exit Workstation</span>
        </button>
      </div>
    </div>
  );
}
