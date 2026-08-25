import React from 'react';
import { useShop } from '../context/ShopContext';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { AlertTriangle, PlusCircle, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

export const LowStockAlert = ({ onRestockProduct }) => {
  const { metrics, lang } = useShop();
  const isBn = lang === 'bn';
  const lowStockList = metrics.lowStockList;

  if (!lowStockList || lowStockList.length === 0) return null;

  return (
    <div className="premium-card p-5 sm:p-6 mb-8 border-l-6 border-l-rose-500 bg-gradient-to-r from-rose-50/50 via-white to-white shadow-md">
      {/* Alert Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-rose-100 text-rose-600 shadow-sm ring-2 ring-rose-200">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                {isBn ? 'কম স্টকের জরুরি সতর্কতা (Low Stock Action)' : 'Urgent Low Stock Restock Action'}
              </h3>
              <span className="badge-pill bg-rose-600 text-white shadow-xs text-xs font-black">
                {formatNumber(lowStockList.length, lang)} {isBn ? 'টি আইটেমে সংকট' : 'Low Stock Items'}
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {isBn ? 'নিম্নোক্ত পণ্যগুলোর স্টক শেষ পর্যায়ে — এখনই হোলসেল থেকে পুনরায় ক্রয় (Stock In) করুন' : 'Stock level is critically low — click Restock to place purchase entry'}
            </p>
          </div>
        </div>
      </div>

      {/* Low Stock Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {lowStockList.map((item) => {
          const stockPercent = Math.min(100, Math.max(10, ((Number(item.stock) || 0) / (Number(item.minAlert) || 5) * 100)));
          return (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white border border-rose-200/90 shadow-xs hover:shadow-md hover:border-rose-300 transition-all flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h4 className="text-sm font-extrabold text-slate-900 truncate">
                    {isBn ? item.name : (item.nameEn || item.name)}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5 font-medium">
                    <span className="font-mono bg-slate-100 px-2 py-0.5 rounded-md font-bold text-[11px] text-slate-600">{item.sku}</span>
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">{item.category}</span>
                  </div>
                </div>

                <span className="badge-pill bg-rose-100 text-rose-800 border border-rose-200 font-black text-xs shrink-0">
                  {isBn ? 'মাত্র' : 'Only'} {formatNumber(item.stock, lang)} {item.unit || 'পিস'}
                </span>
              </div>

              {/* Progress bar visual */}
              <div>
                <div className="flex justify-between text-[11px] font-bold text-slate-400 mb-1">
                  <span>{isBn ? 'মজুদ স্টক লেভেল' : 'Stock level'}</span>
                  <span className="text-rose-600 font-extrabold">{formatNumber(item.stock, lang)} / {formatNumber(item.minAlert || 5, lang)} {item.unit || 'পিস'}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-rose-500 h-full rounded-full transition-all"
                    style={{ width: `${stockPercent}%` }}
                  />
                </div>
              </div>

              {/* Restock Button */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">
                  {isBn ? 'কেনা দর:' : 'Cost:'} <strong className="text-slate-700">{formatCurrency(item.buyPrice, lang)}</strong>
                </span>
                <button
                  onClick={() => onRestockProduct(item)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-extrabold text-white bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>{isBn ? 'মাল ক্রয় / রিস্টক' : 'Restock Item'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
