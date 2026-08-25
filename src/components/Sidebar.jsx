import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  TrendingUp,
  PlusCircle,
  AlertTriangle,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  Layers,
  Phone,
  MapPin,
  Percent,
  Plus
} from 'lucide-react';

export const Sidebar = ({
  activeSection = 'dashboard',
  onSelectSection,
  onSectionChange,
  isOpen,
  onClose,
  onOpenNewSale,
  onOpenNewPurchase,
  onOpenAddProduct,
  onOpenVatSettings
}) => {
  const { shopInfo, metrics, lang } = useShop();
  const isBn = lang === 'bn';

  const navItems = [
    {
      id: 'dashboard',
      label: isBn ? 'ড্যাশবোর্ড ওভারভিউ' : 'Dashboard Overview',
      subtitle: isBn ? 'সারসংক্ষেপ ও পরিসংখ্যান' : 'Overview & Analytics',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'products',
      label: isBn ? 'পণ্য ও ইনভেন্টরি' : 'Products & Inventory',
      subtitle: isBn ? 'স্টক ও ক্যাটালগ' : 'Stock & Catalog',
      icon: Package,
      badge: metrics.lowStockCount > 0 ? (isBn ? `${metrics.lowStockCount} টি লো স্টক` : `${metrics.lowStockCount} Low`) : null,
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    {
      id: 'sales',
      label: isBn ? 'বিক্রয় ও POS খাতা' : 'Sales Ledger & POS',
      subtitle: isBn ? 'ইনভয়েস হিস্ট্রি' : 'Invoice History',
      icon: ShoppingCart,
      badge: metrics.todaySalesCount > 0 ? (isBn ? `${metrics.todaySalesCount} বিক্রি` : `${metrics.todaySalesCount} Sold`) : null,
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
    }
  ];

  const handleNavClick = (sectionId) => {
    if (onSelectSection) onSelectSection(sectionId);
    if (onSectionChange) onSectionChange(sectionId);
    if (onClose) onClose();
  };

  const isCurrentActive = (itemId) => {
    if (itemId === 'products' && (activeSection === 'products' || activeSection === 'inventory')) {
      return true;
    }
    return activeSection === itemId;
  };

  const sidebarBody = (
    <div className="flex flex-col h-full w-72 bg-gradient-to-b from-emerald-950 via-slate-950 to-slate-950 text-slate-100 border-r border-emerald-900/40 select-none shadow-2xl">
      
      {/* Brand Header */}
      <div className="p-5 pb-4 border-b border-emerald-900/40">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-300 flex items-center justify-center text-emerald-950 shadow-lg shadow-emerald-500/20 ring-4 ring-emerald-500/20 shrink-0">
            <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h1 className="font-black text-lg text-white tracking-tight truncate">
                {isBn ? shopInfo.name : shopInfo.nameEn}
              </h1>
            </div>
            <p className="text-[11px] font-bold text-emerald-400 tracking-wide flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Smart POS & Retail</span>
            </p>
          </div>
        </div>

        {/* Primary POS Quick Action Button */}
        <div className="mt-4 space-y-2">
          <button
            onClick={() => {
              if (onOpenNewSale) onOpenNewSale();
              if (onClose) onClose();
            }}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm shadow-lg shadow-emerald-600/30 active:scale-98 transition-all cursor-pointer group"
          >
            <Sparkles className="w-4 h-4 text-emerald-950 group-hover:rotate-12 transition-transform" />
            <span>{isBn ? '+ নতুন বিক্রি (POS)' : '+ New Sale (POS Billing)'}</span>
          </button>

          <button
            onClick={() => {
              if (onOpenNewPurchase) onOpenNewPurchase();
              if (onClose) onClose();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-emerald-900/40 hover:bg-emerald-900/70 text-emerald-300 hover:text-white border border-emerald-700/30 text-xs font-bold transition-all cursor-pointer"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{isBn ? '+ নতুন ক্রয় / স্টক ইন' : '+ Restock Procurement'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 px-3 py-4 overflow-y-auto space-y-6">
        <div>
          <p className="px-3 text-[10px] font-black uppercase tracking-wider text-emerald-400/80 mb-2">
            {isBn ? 'নেভিগেশন মেনু' : 'NAVIGATION MENU'}
          </p>
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = isCurrentActive(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl font-medium transition-all cursor-pointer group text-left ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-700/30 ring-1 ring-emerald-400/40'
                      : 'text-slate-300 hover:text-white hover:bg-emerald-900/30'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-950/60 text-emerald-400 group-hover:bg-emerald-900/60 group-hover:text-emerald-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-black truncate leading-tight">{item.label}</p>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">{item.subtitle}</p>
                    </div>
                  </div>

                  {item.badge && (
                    <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-black shadow-sm ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Shop Info Card at Bottom */}
      <div className="p-3.5 border-t border-emerald-900/60 bg-emerald-950/40 space-y-2.5">
        <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-700/50 shadow-md space-y-2">
          {/* Address with MapPin Icon */}
          <div className="flex items-start gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-900/80 text-emerald-400 shrink-0 mt-0.5 shadow-2xs">
              <MapPin className="w-4 h-4" />
            </div>
            <p className="text-xs sm:text-[13px] font-bold text-slate-100 leading-snug tracking-tight">
              {shopInfo.address || '৪৫/০৮, স্টাফ কোয়ার্টার, কেরানীপাড়া, রংপুর'}
            </p>
          </div>

          {/* Mobile Phone with Phone Icon */}
          <div className="flex items-center gap-2.5 pt-1.5 border-t border-emerald-900/40">
            <div className="p-1.5 rounded-lg bg-emerald-900/80 text-emerald-400 shrink-0 shadow-2xs">
              <Phone className="w-4 h-4" />
            </div>
            <p className="text-xs sm:text-[13px] font-extrabold text-emerald-400 font-mono tracking-wider">
              {shopInfo.phone || '01737-678442'}
            </p>
          </div>
        </div>

        {/* Settings Button (Left Aligned) */}
        <div>
          <button
            onClick={() => {
              if (onOpenVatSettings) onOpenVatSettings();
              if (onClose) onClose();
            }}
            className="w-full flex items-center justify-start gap-2.5 py-2.5 px-3 rounded-xl bg-emerald-950/70 hover:bg-emerald-800/70 text-slate-200 hover:text-white border border-emerald-800/50 text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-98 text-left"
          >
            <div className="p-1.5 rounded-lg bg-emerald-900/80 text-emerald-400 shrink-0 shadow-2xs">
              <Settings className="w-3.5 h-3.5" />
            </div>
            <span className="leading-tight">{isBn ? 'সেটিংস (Settings)' : 'Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (lg and above) */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen z-30">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer (below lg) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex animate-fade-in">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity cursor-pointer"
            onClick={onClose}
          />
          {/* Drawer container */}
          <div className="relative z-50 flex h-full shadow-2xl animate-slide-up">
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
};
