import React from 'react';
import { useShop } from '../context/ShopContext';
import { formatCurrency, formatNumber } from '../utils/formatters';
import {
  Package,
  Layers,
  CircleDollarSign,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  Zap,
  Award,
  ArrowUpRight,
  TrendingDown,
  Sparkles
} from 'lucide-react';

export const MetricCardsGrid = () => {
  const { metrics, lang } = useShop();
  const isBn = lang === 'bn';

  const cards = [
    {
      id: 'total-products',
      title: isBn ? 'মোট প্রোডাক্ট' : 'Total Products',
      value: formatNumber(metrics.totalProducts, lang),
      unit: isBn ? 'টি আইটেম' : 'Items',
      sub: isBn ? 'ক্যাটালগে সক্রিয় পোশাক ও কসমেটিকস' : 'Active boutique catalog items',
      icon: Package,
      cardClass: 'stat-card-green',
      iconBg: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
      badge: isBn ? '+২ টি নতুন' : '+2 New',
      badgeColor: 'text-emerald-800 bg-emerald-100/80 border-emerald-300'
    },
    {
      id: 'total-stock',
      title: isBn ? 'মোট স্টক (মজুদ পণ্য)' : 'Total Stock Units',
      value: formatNumber(metrics.totalStock, lang),
      unit: isBn ? 'পিস' : 'Units',
      sub: isBn ? 'দোকান ও গোডাউনে মোট মজুদ পণ্য' : 'Available inventory in stock',
      icon: Layers,
      cardClass: 'stat-card-blue',
      iconBg: 'bg-blue-100 text-blue-700 border border-blue-200',
      badge: isBn ? 'ইনভেন্টরি' : 'In Inventory',
      badgeColor: 'text-blue-800 bg-blue-100/80 border-blue-300'
    },
    {
      id: 'total-sales',
      title: isBn ? 'সর্বমোট বিক্রি (Sales)' : 'Total Sales Revenue',
      value: formatCurrency(metrics.totalSales, lang),
      unit: '',
      sub: isBn ? 'দোকানের সকল সফল অর্ডারের মোট আয়' : 'Gross revenue across all orders',
      icon: CircleDollarSign,
      cardClass: 'stat-card-indigo',
      iconBg: 'bg-indigo-100 text-indigo-700 border border-indigo-200',
      badge: isBn ? 'মোট রেভিনিউ' : 'Revenue',
      badgeColor: 'text-indigo-800 bg-indigo-100/80 border-indigo-300'
    },
    {
      id: 'total-purchase',
      title: isBn ? 'সর্বমোট ক্রয় (Purchase)' : 'Total Procurement',
      value: formatCurrency(metrics.totalPurchase, lang),
      unit: '',
      sub: isBn ? 'হোলসেল থেকে মালামাল কেনার মোট খরচ' : 'Procurement expense from suppliers',
      icon: ShoppingBag,
      cardClass: 'stat-card-purple',
      iconBg: 'bg-purple-100 text-purple-700 border border-purple-200',
      badge: isBn ? 'মোট ব্যয়' : 'Expense',
      badgeColor: 'text-purple-800 bg-purple-100/80 border-purple-300'
    },
    {
      id: 'total-profit',
      title: isBn ? 'সর্বমোট লাভ (Profit)' : 'Total Net Profit',
      value: formatCurrency(metrics.totalProfit, lang),
      unit: '',
      sub: isBn ? `সামগ্রিক লাভ মার্জিন: ${metrics.profitMargin}%` : `Overall Margin: ${metrics.profitMargin}%`,
      icon: TrendingUp,
      cardClass: 'stat-card-teal',
      iconBg: 'bg-teal-100 text-teal-700 border border-teal-200',
      badge: `+${metrics.profitMargin}%`,
      badgeColor: 'text-emerald-800 bg-emerald-100/80 border-emerald-300'
    },
    {
      id: 'low-stock',
      title: isBn ? 'কম স্টকের পণ্য (Low Stock)' : 'Low Stock Alert',
      value: formatNumber(metrics.lowStockCount, lang),
      unit: isBn ? 'টি পণ্য' : 'Items',
      sub: isBn ? 'এই পণ্যগুলোর স্টক দ্রুত রি-অর্ডার করা জরুরি' : 'Products needing quick restock',
      icon: AlertTriangle,
      cardClass: 'stat-card-rose',
      iconBg: metrics.lowStockCount > 0 ? 'bg-rose-100 text-rose-700 border border-rose-200 animate-bounce' : 'bg-slate-100 text-slate-500',
      badge: metrics.lowStockCount > 0 ? (isBn ? 'সতর্কতা' : 'Critical') : (isBn ? 'স্বাভাবিক' : 'Good'),
      badgeColor: metrics.lowStockCount > 0 ? 'text-rose-800 bg-rose-100 border-rose-300' : 'text-slate-700 bg-slate-100 border-slate-300'
    },
    {
      id: 'today-sales',
      title: isBn ? 'আজকের Sales' : "Today's Sales Revenue",
      value: formatCurrency(metrics.todaySales, lang),
      unit: '',
      sub: isBn ? `আজ সম্পন্ন হয়েছে ${formatNumber(metrics.todaySalesCount, lang)} টি মেমো` : `${formatNumber(metrics.todaySalesCount, lang)} receipts generated today`,
      icon: Zap,
      cardClass: 'stat-card-amber',
      iconBg: 'bg-amber-100 text-amber-700 border border-amber-200',
      badge: isBn ? 'লাইভ আজ' : 'Live Today',
      badgeColor: 'text-amber-800 bg-amber-100/80 border-amber-300'
    },
    {
      id: 'today-profit',
      title: isBn ? 'আজকের Profit' : "Today's Net Profit",
      value: formatCurrency(metrics.todayProfit, lang),
      unit: '',
      sub: isBn ? `আজকের লাভ মার্জিন: ${metrics.todayProfitMargin}%` : `Today margin: ${metrics.todayProfitMargin}%`,
      icon: Award,
      cardClass: 'stat-card-cyan',
      iconBg: 'bg-cyan-100 text-cyan-700 border border-cyan-200',
      badge: metrics.todayProfit > 0 ? `+${metrics.todayProfitMargin}%` : '0%',
      badgeColor: 'text-teal-800 bg-teal-100/80 border-teal-300'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`premium-card p-6 sm:p-7 ${card.cardClass} relative group cursor-default rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-all`}
          >
            {/* Top row: Icon + Pill Badge */}
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${card.iconBg} shadow-xs group-hover:scale-105 transition-transform shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>

              {card.badge && (
                <span className={`badge-pill border text-xs font-black shadow-2xs ${card.badgeColor}`}>
                  {card.badge}
                </span>
              )}
            </div>

            {/* Title & Value with comfortable left padding */}
            <div className="space-y-1.5 pl-1">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider leading-relaxed">
                {card.title}
              </h3>

              <div className="flex items-baseline gap-2 pt-0.5">
                <p className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                  {card.value}
                </p>
                {card.unit && (
                  <span className="text-xs font-bold text-slate-500">{card.unit}</span>
                )}
              </div>

              <p className="text-xs font-semibold text-slate-400 pt-1 truncate" title={card.sub}>
                {card.sub}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
