import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { formatTime } from '../utils/formatters';
import {
  Search,
  Languages,
  RotateCcw,
  Menu,
  Bell,
  Sparkles,
  ShoppingBag,
  Clock,
  ChevronDown,
  Percent
} from 'lucide-react';

export const Header = ({ onOpenNewSale, onOpenNewPurchase, onOpenAddProduct, onToggleSidebar, onOpenVatSettings }) => {
  const { shopInfo, lang, toggleLanguage, resetToDemo, vatRate, isVatEnabled } = useShop();
  const [currentTime, setCurrentTime] = useState(new Date());
  const isBn = lang === 'bn';

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 shadow-xs">
      <div className="flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Left: Mobile Menu Toggle & Search Bar */}
        <div className="flex items-center gap-3 flex-1 min-w-0 max-w-lg">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer border border-slate-200 shrink-0"
            title="Open Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Box */}
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isBn ? 'পণ্য, বারকোড বা ইনভয়েস সার্চ...' : 'Search products, invoices, SKU...'}
              className="w-full pl-10 pr-12 py-2 text-xs sm:text-sm font-medium rounded-xl bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-emerald-500 focus:ring-3 focus:ring-emerald-500/15 focus:outline-none text-slate-900 placeholder:text-slate-400 transition-all"
            />
            <div className="hidden sm:flex absolute right-2.5 top-1/2 -translate-y-1/2 items-center pointer-events-none">
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-200/60 border border-slate-300/60 rounded px-1.5 py-0.5">
                ⌘K
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: VAT Control Pill, Live Time, Language, Reset, Profile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* VAT Control Quick Pill */}
          <button
            onClick={onOpenVatSettings}
            title={isBn ? 'ভ্যাট কন্ট্রোল সেটিংস' : 'VAT Control Settings'}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-black rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            <Percent className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isVatEnabled ? `${vatRate}% ${isBn ? 'ভ্যাট' : 'VAT'}` : (isBn ? 'ভ্যাট বন্ধ' : 'VAT OFF')}</span>
          </button>

          {/* Live Clock */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{formatTime(currentTime, lang)}</span>
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            title={isBn ? 'Switch language to English' : 'বাংলা ভাষায় পরিবর্তন করুন'}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            <Languages className="w-4 h-4 text-emerald-600" />
            <span className="tracking-wide">{isBn ? 'ENGLISH' : 'বাংলা'}</span>
          </button>

          {/* Reset Demo Data Button */}
          <button
            onClick={() => {
              if (window.confirm(isBn ? 'আপনি কি সমস্ত টেস্ট ডেটা রিসেট করতে চান?' : 'Reset everything to default?')) {
                resetToDemo();
              }
            }}
            title={isBn ? 'ডেটা রিসেট' : 'Reset All Data'}
            className="p-2 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 hover:border-rose-300 transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Profile Badge */}
          <div className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-slate-200">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-black shadow-md shadow-emerald-700/20 ring-2 ring-emerald-500/20">
              <ShoppingBag className="w-4 h-4 text-white" />
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-extrabold text-slate-900 leading-tight truncate max-w-[130px]">
                {isBn ? shopInfo.name : shopInfo.nameEn}
              </p>
              <p className="text-[10px] font-bold text-emerald-600">
                {isBn ? 'ম্যানেজার একাউন্ট' : 'Admin Account'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};
