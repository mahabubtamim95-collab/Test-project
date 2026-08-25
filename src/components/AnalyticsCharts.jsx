import React, { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { formatCurrency, formatNumber } from '../utils/formatters';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { TrendingUp, PieChart as PieIcon, Sparkles } from 'lucide-react';

export const AnalyticsCharts = () => {
  const { sales, purchases, products, lang } = useShop();
  const isBn = lang === 'bn';

  const trendData = useMemo(() => {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayNameEn = d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
      const dayNameBn = d.toLocaleDateString('bn-BD', { weekday: 'short', day: 'numeric' });
      const daySales = sales.filter(s => s.date && s.date.startsWith(dateStr)).reduce((sum, s) => sum + (Number(s.totalAmount) || 0), 0);
      const dayProfit = sales.filter(s => s.date && s.date.startsWith(dateStr)).reduce((sum, s) => sum + (Number(s.profit) || 0), 0);
      const dayPurchase = purchases.filter(p => p.date && p.date.startsWith(dateStr)).reduce((sum, p) => sum + (Number(p.totalCost) || 0), 0);
      days.push({ name: isBn ? dayNameBn : dayNameEn, sales: daySales, profit: dayProfit, purchase: dayPurchase });
    }
    return days;
  }, [sales, purchases, isBn]);

  const totalStockCount = useMemo(() => {
    return products.reduce((acc, p) => acc + (Number(p.stock) || 0), 0);
  }, [products]);

  const categoryData = useMemo(() => {
    const catMap = {};
    products.forEach(p => {
      const cat = p.category || 'অন্যান্য (Others)';
      if (!catMap[cat]) catMap[cat] = { name: cat, stock: 0, value: 0 };
      catMap[cat].stock += Number(p.stock) || 0;
      catMap[cat].value += (Number(p.stock) || 0) * (Number(p.sellPrice) || 0);
    });
    return Object.values(catMap).map(c => ({
      ...c,
      percentage: totalStockCount > 0 ? Math.round((c.stock / totalStockCount) * 100) : 0
    }));
  }, [products, totalStockCount]);

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#06b6d4', '#ec4899', '#f43f5e', '#14b8a6'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-200 text-xs font-semibold">
          <p className="font-extrabold text-slate-900 mb-2.5 pb-1.5 border-b border-slate-100 text-sm">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-6 py-1" style={{ color: entry.color }}>
              <span className="font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
                {entry.name}:
              </span>
              <span className="font-black text-slate-900 text-sm">{formatCurrency(entry.value, lang)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-200 text-xs">
          <p className="font-extrabold text-slate-900 text-sm mb-1.5">{data.name}</p>
          <p className="text-slate-600 font-semibold">{isBn ? 'স্টক সংখ্যা:' : 'Stock Units:'} <strong className="text-slate-900 font-bold">{formatNumber(data.stock, lang)} {isBn ? 'পিস' : 'pcs'} ({data.percentage}%)</strong></p>
          <p className="text-slate-600 font-semibold">{isBn ? 'মোট বিক্রয়মূল্য:' : 'Total Value:'} <strong className="text-emerald-700 font-bold">{formatCurrency(data.value, lang)}</strong></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* 7-Day Performance Trend Chart */}
      <div className="lg:col-span-2 premium-card p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span>{isBn ? 'বিক্রি ও লাভের ৭ দিনের ট্রেন্ড গ্রাফ' : '7-Day Sales & Profit Trends'}</span>
            </h3>
            <p className="text-xs font-semibold text-slate-400 mt-1">
              {isBn ? 'দৈনিক বিক্রি, লাভ ও মালামাল ক্রয়ের তুলনামূলক পারফরম্যান্স' : 'Daily sales, profit and procurement expense overview'}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-extrabold shadow-2xs">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs"></span>
              {isBn ? 'বিক্রি' : 'Sales'}
            </span>
            <span className="flex items-center gap-1.5 text-blue-700">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-xs"></span>
              {isBn ? 'লাভ' : 'Profit'}
            </span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
              {isBn ? 'ক্রয়' : 'Purchase'}
            </span>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSalesLuxury" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="colorProfitLuxury" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} fontWeight={600} tickLine={false} axisLine={{ stroke: '#e2e8f0' }} />
              <YAxis stroke="#64748b" fontSize={12} fontWeight={600} tickLine={false} axisLine={false} tickFormatter={(val) => `৳${val > 999 ? (val/1000).toFixed(0)+'k' : val}`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="sales" name={isBn ? 'বিক্রি' : 'Sales'} stroke="#10b981" strokeWidth={3.5} fillOpacity={1} fill="url(#colorSalesLuxury)" />
              <Area type="monotone" dataKey="profit" name={isBn ? 'লাভ' : 'Profit'} stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorProfitLuxury)" />
              <Area type="monotone" dataKey="purchase" name={isBn ? 'ক্রয়' : 'Purchase'} stroke="#cbd5e1" strokeWidth={2} strokeDasharray="4 4" fillOpacity={0} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Stock Distribution */}
      <div className="premium-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
                <PieIcon className="w-5 h-5" />
              </div>
              <span>{isBn ? 'ক্যাটাগরি স্টক' : 'Category Distribution'}</span>
            </h3>
          </div>

          {/* Donut Chart */}
          {categoryData.length === 0 ? (
            <div className="h-52 flex flex-col items-center justify-center text-slate-400 font-bold text-xs border-2 border-dashed border-slate-200 rounded-2xl my-2">
              <PieIcon className="w-10 h-10 mb-2 opacity-30 text-emerald-600" />
              <span>{isBn ? 'ইনভেন্টরিতে কোনো প্রোডাক্ট নেই' : 'No products in inventory yet'}</span>
              <span className="text-[11px] text-slate-400 mt-1 font-normal">{isBn ? 'নতুন প্রোডাক্ট যোগ করলে এখানে ক্যাটাগরি বিশ্লেষণ আসবে' : 'Add products to see distribution'}</span>
            </div>
          ) : (
            <div className="h-52 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={58} outerRadius={85} paddingAngle={4} dataKey="stock">
                    {categoryData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              <div className="absolute flex flex-col items-center pointer-events-none">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">{isBn ? 'মোট স্টক' : 'Total Stock'}</span>
                <span className="text-2xl font-black text-slate-900">{formatNumber(totalStockCount, lang)}</span>
                <span className="text-[11px] font-bold text-emerald-600">{isBn ? 'পিস পণ্য' : 'Units'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Category List with Percentage Indicators */}
        {categoryData.length > 0 && (
          <div className="space-y-2 mt-4 max-h-48 overflow-y-auto pr-1">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-3 h-3 rounded-full shrink-0 shadow-xs" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                    <span className="text-slate-800 font-bold truncate">{cat.name}</span>
                  </div>
                  <span className="font-extrabold text-slate-900 shrink-0 ml-2">
                    {formatNumber(cat.stock, lang)} <span className="text-slate-400 font-semibold text-[10px]">({cat.percentage}%)</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
