import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import {
  X,
  TrendingUp,
  Check,
  AlertCircle,
  ShoppingBag,
  Store,
  Layers,
  DollarSign,
  Plus,
  Minus
} from 'lucide-react';

export const NewPurchaseModal = ({ isOpen, onClose, defaultProduct }) => {
  const { products, addPurchase, lang } = useShop();
  const isBn = lang === 'bn';

  const [productId, setProductId] = useState('');
  const [qty, setQty] = useState(10);
  const [unitCost, setUnitCost] = useState(0);
  const [supplier, setSupplier] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (defaultProduct) {
      setProductId(defaultProduct.id);
      setUnitCost(defaultProduct.buyPrice || 0);
      setQty(10);
    } else if (products.length > 0 && !productId) {
      const firstProduct = products[0];
      setProductId(firstProduct.id);
      setUnitCost(firstProduct.buyPrice || 0);
      setQty(10);
    }
  }, [defaultProduct, isOpen, products]);

  const selectedProduct = products.find(p => p.id === productId);

  const handleProductChange = (e) => {
    const id = e.target.value;
    setProductId(id);
    const p = products.find(prod => prod.id === id);
    if (p) {
      setUnitCost(p.buyPrice);
      setError('');
    }
  };

  // Supplier Name: Block pure numbers
  const handleSupplierChange = (e) => {
    const valueWithoutDigits = e.target.value.replace(/[0-9০-৯]/g, '');
    setSupplier(valueWithoutDigits);
    if (error && error.includes('মহাজন')) {
      setError('');
    }
  };

  const totalCost = Number(unitCost || 0) * Number(qty || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError(isBn ? 'প্রোডাক্ট নির্বাচন করুন।' : 'Select a product.');
      return;
    }
    if (qty <= 0) {
      setError(isBn ? 'পরিমাণ ১ বা তার বেশি হতে হবে।' : 'Quantity must be 1+.');
      return;
    }
    if (unitCost <= 0) {
      setError(isBn ? 'সঠিক ক্রয়দর (৳) লিখুন।' : 'Valid unit cost is required.');
      return;
    }

    if (supplier.trim() && /[0-9০-৯]/.test(supplier)) {
      setError(isBn ? 'মহাজন বা সাপ্লায়ারের নামে কোনো সংখ্যা/নাম্বার ব্যবহার করা যাবে না।' : 'Supplier name cannot contain numbers.');
      return;
    }

    addPurchase({
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      qty: Number(qty),
      unitCost: Number(unitCost),
      totalCost,
      supplier: supplier.trim() || (isBn ? 'হোলসেল মার্কেট' : 'Wholesale Market')
    });

    onClose();
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none text-slate-900 placeholder:text-slate-400 shadow-2xs transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 modal-overlay overflow-y-auto">
      <div className="bg-white w-full max-w-2xl min-h-[580px] max-h-[94vh] rounded-3xl p-6 sm:p-9 relative animate-slide-up my-auto border-t-8 border-t-blue-600 shadow-2xl flex flex-col justify-between overflow-y-auto">
        {/* Top Section */}
        <div>
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-2xl text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            title="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex items-center gap-4 mb-7 pb-5 border-b border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-700/20 ring-4 ring-blue-500/15 shrink-0">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="badge-pill bg-blue-100 text-blue-800 text-xs font-bold">
                  STOCK IN PROCUREMENT
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {isBn ? 'নতুন মালামাল ক্রয় ও স্টক ইন এন্ট্রি' : 'Stock In & Procurement Entry'}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                {isBn ? 'মহাজন বা হোলসেলার থেকে কেনা পণ্যের স্টক যোগ করুন এবং ক্রয় ব্যয় রেকর্ড করুন' : 'Restock your inventory units & record procurement expenses'}
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} id="purchase-form" className="space-y-6">
            {/* Product Select */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <label className="block text-sm font-black text-slate-700 uppercase tracking-wide">
                {isBn ? 'কোন প্রোডাক্টটি ক্রয় করেছেন? *' : 'Select Product *'}
              </label>
              {products.length === 0 ? (
                <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 text-xs sm:text-sm font-bold flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>{isBn ? 'ইনভেন্টরিতে কোনো প্রোডাক্ট নেই! মালামাল ক্রয় এন্ট্রি করতে প্রথমে "+ নতুন প্রোডাক্ট" যোগ করুন।' : 'No products in inventory! Please add products first.'}</span>
                </div>
              ) : (
                <select
                  value={productId}
                  onChange={handleProductChange}
                  className={inputClass}
                  required
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku}) — {isBn ? 'বর্তমান স্টক:' : 'Current Stock:'} {p.stock} {p.unit || 'পিস'}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Qty and Unit Cost Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'ক্রয় পরিমাণ (পিস) *' : 'Purchase Quantity *'}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-12 h-12 rounded-2xl bg-white border-2 border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-700 font-black text-lg flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 text-center py-3 text-lg font-black rounded-2xl bg-white border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-slate-900 shadow-2xs"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="w-12 h-12 rounded-2xl bg-white border-2 border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-700 font-black text-lg flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'কেনা দর প্রতি পিস (৳) *' : 'Cost Price per unit (৳) *'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={unitCost}
                  onChange={(e) => setUnitCost(Number(e.target.value) || 0)}
                  className={`${inputClass} font-black text-blue-900 text-lg`}
                  required
                />
              </div>
            </div>

            {/* Supplier Name (No numbers) */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide">
                  {isBn ? 'মহাজন বা সাপ্লায়ারের নাম' : 'Supplier Name / Source'}
                </label>
                <span className="text-[11px] font-bold text-slate-400">
                  {isBn ? '(শুধু অক্ষর / No Numbers)' : '(Letters only)'}
                </span>
              </div>
              <input
                type="text"
                value={supplier}
                onChange={handleSupplierChange}
                placeholder={isBn ? 'উদা: ইসলামপুর ফ্যাব্রিক্স মার্কেট (নাম্বার দেওয়া যাবে না)' : 'e.g. Islampur Fabrics (Letters only)'}
                className={inputClass}
              />
            </div>

            {/* Total Cost Summary Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 flex items-center justify-between shadow-xs">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                  {isBn ? 'মোট ক্রয় ব্যয়' : 'Total Procurement Cost'}
                </span>
                <span className="text-sm font-extrabold text-slate-700">
                  {isBn ? `${formatNumber(qty, lang)} পিস × ${formatCurrency(unitCost, lang)}` : `${formatNumber(qty, lang)} units × ${formatCurrency(unitCost, lang)}`}
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl sm:text-3xl font-black text-blue-900">
                  {formatCurrency(totalCost, lang)}
                </span>
              </div>
            </div>

          </form>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3.5 pt-6 mt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost !py-3.5 !px-6 text-sm font-bold rounded-2xl"
          >
            {isBn ? 'বাতিল' : 'Cancel'}
          </button>
          <button
            type="submit"
            form="purchase-form"
            className="btn-emerald !bg-blue-600 hover:!bg-blue-700 !py-3.5 !px-8 text-sm font-black shadow-lg shadow-blue-700/20 rounded-2xl cursor-pointer"
          >
            <Check className="w-5 h-5" />
            <span>{isBn ? 'স্টক ইন নিশ্চিত করুন' : 'Confirm Stock Purchase'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
