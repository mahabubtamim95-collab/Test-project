import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { formatCurrency, formatNumber } from '../utils/formatters';
import {
  Search,
  Package,
  Sparkles,
  TrendingUp,
  Edit2,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Plus,
  Filter,
  Layers,
  ArrowUpDown
} from 'lucide-react';

export const ProductTable = ({ onOpenAddProduct, onEditProduct, onQuickSell, onRestockProduct }) => {
  const { products, deleteProduct, lang } = useShop();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [stockFilter, setStockFilter] = useState('ALL');
  const isBn = lang === 'bn';

  const categories = useMemo(() => {
    const set = new Set(products.map(p => p.category).filter(Boolean));
    return ['ALL', ...Array.from(set)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const nameMatch = (product.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (product.nameEn || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (product.sku || '').toLowerCase().includes(searchTerm.toLowerCase());
      const catMatch = selectedCategory === 'ALL' || product.category === selectedCategory;
      let stockMatch = true;
      if (stockFilter === 'LOW') stockMatch = Number(product.stock) > 0 && Number(product.stock) <= (Number(product.minAlert) || 5);
      else if (stockFilter === 'OUT') stockMatch = Number(product.stock) <= 0;
      return nameMatch && catMatch && stockMatch;
    });
  }, [products, searchTerm, selectedCategory, stockFilter]);

  const handleDelete = (id, name) => {
    if (window.confirm(isBn ? `"${name}" কি সত্যি মুছে ফেলতে চান?` : `Delete product "${name}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <div className="premium-card p-6 mb-8">
      {/* Table Header & Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Package className="w-5 h-5" />
            </div>
            <span>{isBn ? 'ইনভেন্টরি ও প্রোডাক্ট ক্যাটালগ' : 'Inventory & Product Catalog'}</span>
          </h3>
          <p className="text-xs font-semibold text-slate-400 mt-1">
            {isBn ? `সর্বমোট ${formatNumber(products.length, lang)} টি প্রোডাক্টের লাইভ স্টক ও প্রাইজ নিয়ন্ত্রণ` : `Real-time management for ${formatNumber(products.length, lang)} active boutique items`}
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Search box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isBn ? 'নাম বা SKU দিয়ে খুঁজুন...' : 'Search by name or SKU...'}
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none text-slate-900 placeholder:text-slate-400 transition-all"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-slate-50 border border-slate-200 text-slate-700 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-2xs"
          >
            <option value="ALL">{isBn ? 'সকল ক্যাটাগরি' : 'All Categories'}</option>
            {categories.filter(c => c !== 'ALL').map((c, i) => (
              <option key={i} value={c}>{c}</option>
            ))}
          </select>

          {/* Low Stock Filter Tabs */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {['ALL', 'LOW'].map(f => (
              <button
                key={f}
                onClick={() => setStockFilter(f)}
                className={`px-3.5 py-1.5 text-xs font-extrabold rounded-lg transition-all cursor-pointer ${
                  stockFilter === f
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f === 'ALL' ? (isBn ? 'সকল পণ্য' : 'All') : (isBn ? 'কম স্টক' : 'Low Stock')}
              </button>
            ))}
          </div>

          {/* Add Product Button */}
          <button
            onClick={onOpenAddProduct}
            className="btn-emerald text-xs sm:text-sm !py-2.5 !px-4.5"
          >
            <Plus className="w-4 h-4" />
            <span>{isBn ? 'নতুন প্রোডাক্ট' : 'Add Item'}</span>
          </button>
        </div>
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100/80 text-slate-500 text-xs font-black uppercase tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-4 px-4">{isBn ? 'পণ্যের নাম ও বিবরণ' : 'Product & Details'}</th>
              <th className="py-4 px-4">{isBn ? 'ক্যাটাগরি' : 'Category'}</th>
              <th className="py-4 px-4 text-right">{isBn ? 'ক্রয়দর (Cost)' : 'Buy Price'}</th>
              <th className="py-4 px-4 text-right">{isBn ? 'বিক্রয়মূল্য (Price)' : 'Sell Price'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'মজুদ স্টক' : 'Stock Units'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'অবস্থা' : 'Status'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'অ্যাকশন' : 'Quick Actions'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-14 text-center text-slate-400 font-bold">
                  {isBn ? 'কোনো প্রোডাক্টের তথ্য পাওয়া যায়নি।' : 'No matching products found in inventory.'}
                </td>
              </tr>
            ) : (
              filteredProducts.map((p) => {
                const isLow = Number(p.stock) > 0 && Number(p.stock) <= (Number(p.minAlert) || 5);
                const isOut = Number(p.stock) <= 0;
                return (
                  <tr key={p.id} className="hover:bg-slate-50/80 transition-colors font-medium">
                    <td className="py-4 px-4">
                      <div className="font-extrabold text-slate-900 text-sm">{isBn ? p.name : (p.nameEn || p.name)}</div>
                      <div className="text-xs text-slate-400 font-mono mt-0.5 font-bold">SKU: {p.sku || 'N/A'}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="badge-pill bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">
                        {p.category || 'General'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-slate-500 font-bold">
                      {formatCurrency(p.buyPrice, lang)}
                    </td>
                    <td className="py-4 px-4 text-right font-black text-slate-900 text-sm">
                      {formatCurrency(p.sellPrice, lang)}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className={`font-black text-sm px-3 py-1 rounded-xl inline-block ${isOut ? 'bg-rose-100 text-rose-800' : isLow ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-900'}`}>
                        {formatNumber(p.stock, lang)} {p.unit || 'পিস'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      {isOut ? (
                        <span className="badge-pill bg-rose-100 text-rose-800 border border-rose-200 text-xs">
                          <XCircle className="w-3.5 h-3.5" />{isBn ? 'স্টক শেষ' : 'Out'}
                        </span>
                      ) : isLow ? (
                        <span className="badge-pill bg-amber-100 text-amber-900 border border-amber-300 text-xs">
                          <AlertTriangle className="w-3.5 h-3.5" />{isBn ? 'কম স্টক' : 'Low'}
                        </span>
                      ) : (
                        <span className="badge-pill bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />{isBn ? 'মজুদ আছে' : 'In Stock'}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* POS Quick Sell */}
                        <button
                          onClick={() => onQuickSell(p)}
                          disabled={p.stock <= 0}
                          title={isBn ? 'তাৎক্ষণিক বিক্রি (POS)' : 'Quick POS Sale'}
                          className={`p-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                            p.stock > 0
                              ? 'bg-emerald-100 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-300 shadow-2xs active:scale-95'
                              : 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200'
                          }`}
                        >
                          <Sparkles className="w-4 h-4" />
                        </button>
                        {/* Restock */}
                        <button
                          onClick={() => onRestockProduct(p)}
                          title={isBn ? 'স্টক ইন / ক্রয়' : 'Restock / Purchase'}
                          className="p-2 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-200 transition-all cursor-pointer shadow-2xs active:scale-95"
                        >
                          <TrendingUp className="w-4 h-4" />
                        </button>
                        {/* Edit */}
                        <button
                          onClick={() => onEditProduct(p)}
                          title={isBn ? 'তথ্য এডিট' : 'Edit Item'}
                          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-800 text-slate-600 hover:text-white border border-slate-200 transition-all cursor-pointer shadow-2xs active:scale-95"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {/* Delete */}
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          title={isBn ? 'মুছে ফেলুন' : 'Delete'}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-200 transition-all cursor-pointer shadow-2xs active:scale-95"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
