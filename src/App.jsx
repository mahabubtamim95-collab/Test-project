import React, { useState } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MetricCardsGrid } from './components/MetricCardsGrid';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { LowStockAlert } from './components/LowStockAlert';
import { ProductTable } from './components/ProductTable';
import { RecentSalesTable } from './components/RecentSalesTable';
import { NewSaleModal } from './components/Modals/NewSaleModal';
import { NewPurchaseModal } from './components/Modals/NewPurchaseModal';
import { AddProductModal } from './components/Modals/AddProductModal';
import { ReceiptModal } from './components/Modals/ReceiptModal';
import { ShopSettingsModal } from './components/Modals/ShopSettingsModal';
import { Plus, ShoppingBag, ArrowUpRight, TrendingUp, Sparkles, Percent, Settings, LayoutDashboard, Package, ShoppingCart } from 'lucide-react';

const DashboardContent = () => {
  const { lang, shopInfo } = useShop();
  const isBn = lang === 'bn';

  // Modal States
  const [isSaleModalOpen, setIsSaleModalOpen] = useState(false);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const [selectedProductForSale, setSelectedProductForSale] = useState(null);
  const [selectedProductForPurchase, setSelectedProductForPurchase] = useState(null);
  const [selectedProductForEdit, setSelectedProductForEdit] = useState(null);
  const [selectedSaleForReceipt, setSelectedSaleForReceipt] = useState(null);

  // Active section state
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Handlers
  const handleOpenNewSale = (product = null) => {
    setSelectedProductForSale(product);
    setIsSaleModalOpen(true);
  };

  const handleOpenNewPurchase = (product = null) => {
    setSelectedProductForPurchase(product);
    setIsPurchaseModalOpen(true);
  };

  const handleOpenAddProduct = (product = null) => {
    setSelectedProductForEdit(product);
    setIsAddProductModalOpen(true);
  };

  const handleOpenReceipt = (sale) => {
    setSelectedSaleForReceipt(sale);
    setIsReceiptModalOpen(true);
  };

  const handleOpenSettings = () => {
    setIsSettingsModalOpen(true);
  };

  const handleSaleSuccess = (saleData) => {
    setSelectedSaleForReceipt(saleData);
    setIsReceiptModalOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-[#f8fafc] w-full text-slate-800 antialiased selection:bg-emerald-500 selection:text-white">
      {/* Luxury Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={(s) => { setActiveSection(s); setSidebarOpen(false); }}
        onSectionChange={(s) => { setActiveSection(s); setSidebarOpen(false); }}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenNewSale={() => handleOpenNewSale(null)}
        onOpenNewPurchase={() => handleOpenNewPurchase(null)}
        onOpenAddProduct={() => handleOpenAddProduct(null)}
        onOpenVatSettings={handleOpenSettings}
      />

      {/* Main Content Area - Fully Fluid Responsive on all screens */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-[#f8fafc]">
        {/* Top Header */}
        <Header
          onOpenNewSale={() => handleOpenNewSale(null)}
          onOpenNewPurchase={() => handleOpenNewPurchase(null)}
          onOpenAddProduct={() => handleOpenAddProduct(null)}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenVatSettings={handleOpenSettings}
        />

        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-6 sm:py-8 space-y-8 min-h-screen">

          {/* 1. Dashboard Section */}
          {activeSection === 'dashboard' && (
            <div className="animate-slide-up space-y-8 w-full">
              {/* Header Title & Quick Actions */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="badge-pill bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-black">
                      {isBn ? 'মেহরিমা শপ লাইভ ড্যাশবোর্ড' : 'Mehrima Shop Live POS'}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {isBn ? '• রিয়েলটাইম হিসাব ও ইনভেন্টরি' : '• Real-Time Retail & Stock'}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {isBn ? 'ব্যবসায়িক ড্যাশবোর্ড ওভারভিউ' : 'Business Dashboard Overview'}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                    {isBn ? 'দোকানের সকল প্রোডাক্ট, লাইভ বিক্রি, ৫% ভ্যাট হিসাব ও ইনভেন্টরি নিয়ন্ত্রণ' : 'Real-time sales revenue, inventory tracking & profit overview'}
                  </p>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleOpenNewSale(null)}
                    className="btn-emerald shadow-emerald-600/30 !py-3.5 !px-6 font-black cursor-pointer active:scale-95 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isBn ? '+ নতুন বিক্রি (POS)' : '+ New Sale (POS)'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenNewPurchase(null)}
                    className="btn-ghost !py-3.5 !px-5 font-bold cursor-pointer active:scale-95 transition-all"
                  >
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span>{isBn ? 'মালামাল ক্রয়' : 'Purchase Entry'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenAddProduct(null)}
                    className="btn-ghost !py-3.5 !px-5 font-bold cursor-pointer active:scale-95 transition-all"
                  >
                    <Plus className="w-4 h-4 text-emerald-600" />
                    <span>{isBn ? 'নতুন প্রোডাক্ট' : 'Add Product'}</span>
                  </button>
                </div>
              </div>

              {/* 8 Metric Cards Grid (Full Screen Width) */}
              <MetricCardsGrid />

              {/* Low Stock Warning Alert */}
              <LowStockAlert onRestockProduct={(product) => handleOpenNewPurchase(product)} />

              {/* Analytics & Charts (Sales Trends & Category Distribution) */}
              <AnalyticsCharts />
            </div>
          )}

          {/* 2. Products & Inventory Full Section */}
          {(activeSection === 'products' || activeSection === 'inventory') && (
            <div className="animate-slide-up space-y-6 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs">
                <div>
                  <span className="badge-pill bg-blue-100 text-blue-800 border border-blue-300 text-xs mb-1 inline-flex font-bold">
                    {isBn ? 'ইনভেন্টরি সিস্টেম' : 'Inventory Management'}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {isBn ? 'প্রোডাক্ট ও ইনভেন্টরি ক্যাটালগ' : 'Products & Stock Management'}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                    {isBn ? 'সকল পোশাক ও পণ্যের কেনা দাম, বিক্রয়মূল্য ও মজুদ সংখ্যা সহজে ম্যানেজ করুন' : 'Full catalog management, price setting, SKU codes & stock alert thresholds'}
                  </p>
                </div>

                <button
                  onClick={() => handleOpenAddProduct(null)}
                  className="btn-emerald self-start sm:self-auto shadow-emerald-600/20 font-black cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isBn ? '+ নতুন প্রোডাক্ট যোগ' : '+ Add Product'}</span>
                </button>
              </div>

              <ProductTable
                onOpenAddProduct={() => handleOpenAddProduct(null)}
                onEditProduct={(p) => handleOpenAddProduct(p)}
                onQuickSell={(p) => handleOpenNewSale(p)}
                onRestockProduct={(p) => handleOpenNewPurchase(p)}
              />
            </div>
          )}

          {/* 3. Sales Ledger & POS Full Section */}
          {activeSection === 'sales' && (
            <div className="animate-slide-up space-y-6 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs">
                <div>
                  <span className="badge-pill bg-indigo-100 text-indigo-800 border border-indigo-300 text-xs mb-1 inline-flex font-bold">
                    {isBn ? 'পয়েন্ট অফ সেল' : 'POS Ledger'}
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {isBn ? 'বিক্রয় হিসাব ও ক্যাশ মেমো খতিয়ান' : 'Sales Records & Invoices'}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                    {isBn ? 'প্রতিটি অর্ডারের ৫% ভ্যাট বিবরণ, পেমেন্ট হিস্টোরি ও রসিদ প্রিন্ট করুন' : 'Browse order history with VAT breakdown, track net profit per transaction & reprint receipts'}
                  </p>
                </div>

                <button
                  onClick={() => handleOpenNewSale(null)}
                  className="btn-emerald self-start sm:self-auto shadow-emerald-600/20 font-black cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isBn ? '+ নতুন বিক্রি (POS)' : '+ New Sale'}</span>
                </button>
              </div>

              <RecentSalesTable onOpenReceipt={(sale) => handleOpenReceipt(sale)} />
            </div>
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-5 px-6 text-center text-xs font-bold text-slate-400 bg-white mt-auto">
          <p>© {new Date().getFullYear()} {isBn ? shopInfo.name : shopInfo.nameEn} — {isBn ? 'সর্বস্বত্ব সংরক্ষিত' : 'All Rights Reserved'}</p>
        </footer>
      </div>

      {/* Interactive Modals */}
      <NewSaleModal
        isOpen={isSaleModalOpen}
        onClose={() => setIsSaleModalOpen(false)}
        defaultProduct={selectedProductForSale}
        onSaleSuccess={handleSaleSuccess}
      />
      <NewPurchaseModal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        defaultProduct={selectedProductForPurchase}
      />
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
        productToEdit={selectedProductForEdit}
      />
      <ReceiptModal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        sale={selectedSaleForReceipt}
      />
      <ShopSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <DashboardContent />
    </ShopProvider>
  );
}
