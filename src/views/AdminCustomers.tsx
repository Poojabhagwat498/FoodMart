import React, { useState } from 'react';
import { Users, Sparkles, Star, Search, Filter, ShieldCheck, Mail, ArrowUpRight, TrendingUp } from 'lucide-react';
import { Customer } from '../types';

interface CustomersProps {
  customers: Customer[];
}

export default function AdminCustomers({ customers }: CustomersProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtering CRM
  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in" id="admin-customers-view">
      {/* 1. CRM STAT TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="customers-stat-tiles">
        {/* Stat 1: Total Users */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">CRM Core database</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">14,285</span>
            <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>+3.2% monthly user influx</span>
            </span>
          </div>
          <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-700 shrink-0">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Stat 2: Plus memberships */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Platinum Plus Members</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">3,490</span>
            <span className="text-[10px] text-emerald-600 font-semibold">24.5% conversion rate</span>
          </div>
          <div className="p-3 bg-amber-50 rounded-2xl text-amber-700 shrink-0">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
          </div>
        </div>

        {/* Stat 3: Avg annual spend */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Average Annual Spend</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">₹8,450</span>
            <span className="text-[10px] text-slate-400 font-semibold">Up from ₹7,120 YoY</span>
          </div>
          <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-700 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        {/* Stat 4: Retention */}
        <div className="p-5 bg-white border border-slate-100 rounded-3xl shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Customer Retention rate</span>
            <span className="text-2xl font-serif font-black text-slate-900 block">92.4%</span>
            <span className="text-[10px] text-emerald-600 font-semibold">Target benchmark exceeded</span>
          </div>
          <div className="p-3 bg-rose-50 rounded-2xl text-rose-700 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* 2. CUSTOMER DATABASE & SEARCH */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="admin-customers-table-wrapper">
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="font-serif font-bold text-lg text-slate-900">Plus Loyalty Member CRM</h3>
            <p className="text-xs text-slate-500 font-medium">Verify loyalty profiles, review join dates, and evaluate customer ticket values</p>
          </div>

          {/* CRM Search Field */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search CRM users..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="admin-customers-table">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-150 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6">Loyalty ID</th>
                <th className="py-4 px-6">Customer Member Name</th>
                <th className="py-4 px-6">Email Coordinate</th>
                <th className="py-4 px-6">Membership Tier</th>
                <th className="py-4 px-6">Accumulated Spends</th>
                <th className="py-4 px-6">Enrollment Date</th>
                <th className="py-4 px-6 text-center">CRM action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs text-slate-600">
              {filteredCustomers.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6 font-bold font-mono text-slate-500 uppercase">{c.id}</td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center font-bold text-[10px]">
                        {c.avatarText}
                      </div>
                      <span className="font-bold text-slate-800">{c.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-medium text-slate-500">{c.email}</td>
                  <td className="py-4 px-6">
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      c.membership === 'Plus' ? 'bg-amber-50 text-amber-800 border border-amber-100' : 'bg-slate-150 text-slate-600'
                    }`}>
                      {c.membership} Tier
                    </span>
                  </td>
                  <td className="py-4 px-6 font-serif font-black text-slate-900">
                    ₹{c.totalSpent.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-400">{c.joinDate}</td>
                  <td className="py-4 px-6 text-center">
                    <button 
                      onClick={() => alert(`Opening CRM communications thread with ${c.name} (${c.email})`)}
                      className="p-1 text-slate-400 hover:text-emerald-700 hover:bg-slate-50 rounded transition-colors cursor-pointer"
                      title="Email Member"
                    >
                      <Mail className="w-4 h-4 mx-auto" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. ORGANIC TRENDS SECTION */}
      <section className="p-8 rounded-3xl bg-amber-50 border border-amber-100 grid grid-cols-1 md:grid-cols-3 items-center gap-8 shadow-sm">
        <div className="md:col-span-2 space-y-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-200/50 border border-amber-200 rounded-full text-xs font-semibold text-amber-800 uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Organic Trends Highlight</span>
          </span>
          <h2 className="text-2xl font-serif font-bold text-slate-900 leading-tight">Weekend Flash Sales Driving 34% Surge In Green Green Produce</h2>
          <p className="text-slate-600 text-sm max-w-xl">
            Avenue audits reveal that active coupons FRESH150 and organic weekend surges generate over ₹42,000 in monthly incremental sales, with customer retention rising across standard cohorts.
          </p>
        </div>
        <div className="flex justify-center shrink-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvM9gDFpLmb0Gm8WU_wEXi-DLbPZP9SSzaX-A-k8uS1Ne7NEmL1EAseU1FltMM8OLpvyya9k9_LYqie35SOpfoaltlwMSToJpfK1fRnkSpN-LTBHYpdEGFd3-0TOQ55YJl-OMRho7U6cqLmvmW5tDZtDYkPg1_mO-MP6CruaHOUQPewT39UyS2yisu0QqN2-50IP-Na735s6emtpr2JXdlJKbgtKZlGIlJJx5UcaRJBa8C98vIR1Q3"
            alt="Organic trends"
            className="w-full max-w-xs object-contain drop-shadow-md rounded-2xl hover:scale-105 transition-transform"
          />
        </div>
      </section>
    </div>
  );
}
