import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import confetti from 'canvas-confetti';
import {
  X,
  Sparkles,
  Check,
  AlertCircle,
  ShoppingBag,
  Plus,
  Minus,
  User,
  Phone,
  CreditCard,
  Banknote,
  Smartphone,
  Wallet,
  Tag,
  ArrowRight,
  Receipt,
  Percent,
  Calculator,
  ShieldCheck
} from 'lucide-react';

export const NewSaleModal = ({ isOpen, onClose, defaultProduct, onSaleSuccess }) => {
  const { products, addSale, lang, vatRate, isVatEnabled } = useShop();
  const isBn = lang === 'bn';

  const [productId, setProductId] = useState('');
  const [qty, setQty] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  
  // Dual Discount System: 'flat' (৳) or 'percent' (%)
  const [discountType, setDiscountType] = useState('flat'); // 'flat' | 'percent'
  const [discountValue, setDiscountValue] = useState('');
  
  // VAT State per sale
  const [saleVatRate, setSaleVatRate] = useState(vatRate || 5);
  const [applyVat, setApplyVat] = useState(isVatEnabled !== false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bKash');
  const [error, setError] = useState('');

  useEffect(() => {
    setSaleVatRate(vatRate || 5);
    setApplyVat(isVatEnabled !== false);
  }, [vatRate, isVatEnabled, isOpen]);

  useEffect(() => {
    if (defaultProduct) {
      setProductId(defaultProduct.id);
      setUnitPrice(defaultProduct.sellPrice);
      setQty(1);
      setDiscountValue('');
    } else if (products.length > 0 && !productId) {
      const firstInStock = products.find(p => p.stock > 0) || products[0];
      setProductId(firstInStock.id);
      setUnitPrice(firstInStock.sellPrice);
      setQty(1);
      setDiscountValue('');
    }
  }, [defaultProduct, isOpen, products]);

  const selectedProduct = products.find(p => p.id === productId);

  const handleProductChange = (e) => {
    const id = e.target.value;
    setProductId(id);
    const p = products.find(prod => prod.id === id);
    if (p) {
      setUnitPrice(p.sellPrice);
      setError('');
    }
  };

  // Strict Name validation: Block all numbers
  const handleNameChange = (e) => {
    const valueWithoutDigits = e.target.value.replace(/[0-9০-৯]/g, '');
    setCustomerName(valueWithoutDigits);
    if (error && (error.includes('নাম') || error.includes('Name'))) {
      setError('');
    }
  };

  // Strict Phone validation: Block all letters and non-numeric symbols
  const handlePhoneChange = (e) => {
    const valueDigitsOnly = e.target.value.replace(/[^0-9+\- ]/g, '');
    setCustomerPhone(valueDigitsOnly);
    if (error && (error.includes('ফোন') || error.includes('Phone') || error.includes('নম্বর'))) {
      setError('');
    }
  };

  const availableStock = selectedProduct ? selectedProduct.stock : 0;
  const unitCost = selectedProduct ? selectedProduct.buyPrice : 0;
  const subtotal = Number(unitPrice || 0) * Number(qty || 0);

  // Discount Calculation (Both ৳ and % supported)
  const numDiscountInput = Math.max(0, Number(discountValue) || 0);
  let calculatedDiscountAmount = 0;
  let effectiveDiscountPercent = 0;

  if (discountType === 'percent') {
    const validPercent = Math.min(100, numDiscountInput);
    calculatedDiscountAmount = (subtotal * validPercent) / 100;
    effectiveDiscountPercent = validPercent;
  } else {
    // Flat Taka
    calculatedDiscountAmount = Math.min(subtotal, numDiscountInput);
    effectiveDiscountPercent = subtotal > 0 ? ((calculatedDiscountAmount / subtotal) * 100).toFixed(1) : 0;
  }

  const afterDiscount = Math.max(0, subtotal - calculatedDiscountAmount);
  
  // 5% VAT Calculation
  const vatAmount = applyVat ? (afterDiscount * (Number(saleVatRate || 0) / 100)) : 0;
  const totalAmount = afterDiscount + vatAmount;
  
  const totalCost = Number(unitCost || 0) * Number(qty || 0);
  const estimatedProfit = Math.max(0, afterDiscount - totalCost);
  const profitMargin = afterDiscount > 0 ? ((estimatedProfit / afterDiscount) * 100).toFixed(1) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProduct) {
      setError(isBn ? 'অনুগ্রহ করে একটি প্রোডাক্ট নির্বাচন করুন।' : 'Please select a product.');
      return;
    }
    if (qty <= 0) {
      setError(isBn ? 'পরিমাণ ১ বা তার বেশি হতে হবে।' : 'Quantity must be 1 or more.');
      return;
    }
    if (qty > availableStock) {
      setError(isBn ? `পর্যাপ্ত স্টক নেই! সর্বোচ্চ মজুদ আছে: ${availableStock} টি।` : `Insufficient stock! Max available: ${availableStock}`);
      return;
    }

    // Name Validation
    if (customerName.trim() && /[0-9০-৯]/.test(customerName)) {
      setError(isBn ? 'ক্রেতার নামে কোনো নাম্বার/সংখ্যা ব্যবহার করা যাবে না।' : 'Customer name cannot contain numbers.');
      return;
    }

    // Phone Validation
    if (customerPhone.trim()) {
      const pureDigits = customerPhone.replace(/[^0-9]/g, '');
      if (pureDigits.length < 6 || pureDigits.length > 15) {
        setError(isBn ? 'সঠিক মোবাইল নম্বর লিখুন (উদা: 01700123456)। শুধুমাত্র নাম্বার গ্রহণ করা হবে।' : 'Please enter a valid phone number (digits only, e.g. 01700123456).');
        return;
      }
      if (/[a-zA-Z]/.test(customerPhone)) {
        setError(isBn ? 'ফোন নম্বরে কোনো অক্ষর (Letters) লেখা যাবে না। শুধুমাত্র নাম্বার দিন।' : 'Phone number cannot contain letters.');
        return;
      }
    }

    const saleRecord = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      productSku: selectedProduct.sku,
      qty: Number(qty),
      unitPrice: Number(unitPrice),
      unitCost: Number(unitCost),
      discount: Number(calculatedDiscountAmount),
      discountType,
      discountValue: numDiscountInput,
      discountPercent: Number(effectiveDiscountPercent),
      vatRate: applyVat ? Number(saleVatRate) : 0,
      vatAmount: Number(vatAmount),
      totalAmount: Number(totalAmount),
      totalCost,
      profit: estimatedProfit,
      customerName: customerName.trim() || (isBn ? 'সাধারণ ক্রেতা' : 'Walk-in Customer'),
      customerPhone: customerPhone.trim(),
      paymentMethod
    };

    const newInvoice = addSale(saleRecord);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.55 }
      });
    } catch (err) {}

    onClose();
    if (onSaleSuccess) {
      onSaleSuccess(newInvoice);
    }
  };

  if (!isOpen) return null;

  const paymentOptions = [
    { id: 'bKash', label: 'bKash (বিকাশ)', icon: Smartphone },
    { id: 'Nagad', label: 'Nagad (নগদ)', icon: Wallet },
    { id: 'Cash', label: 'Cash (ক্যাশ)', icon: Banknote },
    { id: 'Card', label: 'Card (কার্ড)', icon: CreditCard }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 modal-overlay overflow-y-auto">
      <div className="bg-white w-full max-w-4xl min-h-[660px] max-h-[94vh] rounded-3xl p-6 sm:p-10 relative animate-slide-up my-auto border-t-8 border-t-emerald-600 shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        {/* Top Header */}
        <div>
          <div className="flex items-start justify-between gap-4 pb-6 mb-7 border-b border-slate-200/80">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 flex items-center justify-center text-white shadow-xl shadow-emerald-700/25 ring-4 ring-emerald-500/20 shrink-0">
                <Sparkles className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="badge-pill bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1">
                    POINT OF SALE (POS)
                  </span>
                  <span className="badge-pill bg-teal-100 text-teal-900 text-xs font-extrabold px-3 py-1">
                    {applyVat ? `${isBn ? `${saleVatRate}% ভ্যাট সক্রিয়` : `${saleVatRate}% VAT ENABLED`}` : `${isBn ? 'ভ্যাট মুক্ত' : 'NO VAT'}`}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {isBn ? 'নতুন বিক্রয় ও ক্যাশ মেমো তৈরি' : 'New POS Sale & Receipt'}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-1">
                  {isBn ? 'প্রোডাক্ট বিক্রি করুন (টাকা ও % ডিসকাউন্ট + ভ্যাট সহ) ও ক্যাশ মেমো প্রিন্ট করুন' : 'Instant product billing with ৳ / % discount, 5% VAT & receipt generation'}
                </p>
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="p-3 rounded-2xl text-slate-400 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
              title="Close Dialog"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3 shadow-xs animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} id="pos-sale-form" className="space-y-7">
            {/* 1. Product & Quantity Box */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-2xs space-y-5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                  {isBn ? '১. পণ্যের তথ্য ও বিক্রয় মূল্য' : '1. Product & Pricing Details'}
                </h4>
              </div>

              {/* Product Select */}
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'প্রোডাক্ট নির্বাচন করুন *' : 'Select Item from Catalog *'}
                </label>
                {products.length === 0 ? (
                  <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-900 text-xs sm:text-sm font-bold flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>{isBn ? 'ইনভেন্টরিতে কোনো প্রোডাক্ট নেই! প্রথমে "+ নতুন প্রোডাক্ট" বাটনে ক্লিক করে পণ্য যোগ করুন।' : 'No products available! Please add products first.'}</span>
                  </div>
                ) : (
                  <select
                    value={productId}
                    onChange={handleProductChange}
                    className="w-full px-4 py-4 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 focus:outline-none text-slate-900 shadow-2xs cursor-pointer"
                    required
                  >
                    {products.map(p => (
                      <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                        {p.name} — [SKU: {p.sku}] — {isBn ? 'বর্তমান স্টক:' : 'In Stock:'} {p.stock} {p.unit || 'পিস'} {p.stock <= 0 ? (isBn ? ' (স্টক শেষ)' : ' (Out of stock)') : ''}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Quantity Stepper & Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Quantity */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-wide">
                      {isBn ? 'বিক্রয় পরিমাণ (পিস) *' : 'Quantity *'}
                    </label>
                    <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100/80 px-3 py-1 rounded-full">
                      {isBn ? 'মজুদ আছে:' : 'Avail:'} {formatNumber(availableStock, lang)} {selectedProduct?.unit || 'পিস'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 font-black text-xl flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={availableStock}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                      className="flex-1 text-center py-3.5 text-xl font-black rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-slate-900 shadow-2xs"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setQty(Math.min(availableStock, qty + 1))}
                      className="w-14 h-14 rounded-2xl bg-white border-2 border-slate-200 hover:border-emerald-500 text-slate-700 hover:text-emerald-700 font-black text-xl flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Price per unit & Dual Discount (Taka & %) */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                      {isBn ? 'বিক্রয়দর (৳) *' : 'Unit Price (৳) *'}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(Number(e.target.value) || 0)}
                      className="w-full px-4 py-3.5 text-lg font-black rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-emerald-800 shadow-2xs"
                      required
                    />
                  </div>

                  {/* Dual Discount Input (Taka ৳ vs Percent %) */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs sm:text-sm font-black text-slate-700 uppercase">
                        {isBn ? 'ডিসকাউন্ট' : 'Discount'}
                      </label>
                      
                      {/* Mode Toggle Pills (৳ / %) */}
                      <div className="flex items-center bg-slate-200/90 p-0.5 rounded-xl text-xs font-black">
                        <button
                          type="button"
                          onClick={() => setDiscountType('flat')}
                          className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                            discountType === 'flat'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                          title="টাকা (Flat Amount)"
                        >
                          ৳
                        </button>
                        <button
                          type="button"
                          onClick={() => setDiscountType('percent')}
                          className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                            discountType === 'percent'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                          title="পারসেন্টেজ (Percentage %)"
                        >
                          %
                        </button>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max={discountType === 'percent' ? 100 : subtotal}
                        step={discountType === 'percent' ? 1 : 5}
                        value={discountValue}
                        onChange={(e) => setDiscountValue(e.target.value)}
                        placeholder="0"
                        className="w-full pl-4 pr-9 py-3.5 text-lg font-black rounded-2xl bg-white border-2 border-slate-200 focus:border-rose-500 focus:outline-none text-rose-700 shadow-2xs"
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400">
                        {discountType === 'percent' ? '%' : '৳'}
                      </span>
                    </div>

                    {/* Live Conversion Preview */}
                    {calculatedDiscountAmount > 0 && (
                      <p className="text-[11px] font-black text-rose-600 mt-1 truncate">
                        {discountType === 'percent'
                          ? `-৳ ${calculatedDiscountAmount.toFixed(1)} (${discountValue}%)`
                          : `-৳ ${calculatedDiscountAmount} (${effectiveDiscountPercent}%)`}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. VAT Control & Payment Method Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* VAT Control on Sale */}
              <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Percent className="w-5 h-5 text-emerald-600" />
                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                      {isBn ? '২. ভ্যাট সেটিংস (VAT %)' : '2. VAT Tax Settings'}
                    </h4>
                  </div>

                  {/* Toggle VAT Checkbox */}
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={applyVat}
                      onChange={(e) => setApplyVat(e.target.checked)}
                      className="w-5 h-5 accent-emerald-600 rounded-md cursor-pointer"
                    />
                    <span className="text-xs font-black text-slate-800">
                      {isBn ? 'ভ্যাট যোগ করুন' : 'Apply VAT'}
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3.5 items-center">
                  <div>
                    <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase">
                      {isBn ? 'ভ্যাট হার (%)' : 'VAT Rate (%)'}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="0.5"
                        value={saleVatRate}
                        onChange={(e) => setSaleVatRate(Number(e.target.value) || 0)}
                        disabled={!applyVat}
                        className="w-full pl-4 pr-9 py-3 text-base font-black rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-slate-900 shadow-2xs disabled:opacity-50"
                      />
                      <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">%</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-600 mb-1.5 uppercase">
                      {isBn ? 'গণনাকৃত ভ্যাট' : 'VAT Amount'}
                    </label>
                    <div className="px-4 py-3 rounded-2xl bg-emerald-100/70 border-2 border-emerald-300/90 text-emerald-900 font-black text-base text-center shadow-2xs">
                      +{formatCurrency(vatAmount, lang)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-2xs space-y-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                    {isBn ? '৩. পেমেন্ট মাধ্যম' : '3. Payment Method'}
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {paymentOptions.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = paymentMethod === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`flex items-center gap-2.5 p-3.5 rounded-2xl border-2 transition-all cursor-pointer font-black text-xs sm:text-sm text-left ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-800/30'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className={`w-5 h-5 shrink-0 ${isSelected ? 'text-white' : 'text-emerald-600'}`} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* 3. Customer Info (With Strict Input Validation) */}
            <div className="p-6 rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-emerald-600" />
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                    {isBn ? '৪. ক্রেতার তথ্য (ঐচ্ছিক)' : '4. Customer Information'}
                  </h4>
                </div>
                <span className="text-xs font-bold text-slate-400">
                  {isBn ? 'অটো ভ্যালিডেশন সক্রিয়' : 'Validated Inputs'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name Input (No numbers allowed!) */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-sm font-black text-slate-700 uppercase">
                      {isBn ? 'ক্রেতার নাম' : 'Customer Name'}
                    </label>
                    <span className="text-[11px] font-bold text-slate-400">
                      {isBn ? '(শুধু অক্ষর / No Numbers)' : '(Letters only)'}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={customerName}
                    onChange={handleNameChange}
                    placeholder={isBn ? 'উদা: নুসরাত জাহান (নাম্বার দেওয়া যাবে না)' : 'e.g. Nusrat Jahan (Letters only)'}
                    className="w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 focus:outline-none text-slate-900 shadow-2xs placeholder:text-slate-400"
                  />
                </div>

                {/* Phone Number Input (Only digits allowed!) */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-sm font-black text-slate-700 uppercase">
                      {isBn ? 'মোবাইল নম্বর' : 'Phone Number'}
                    </label>
                    <span className="text-[11px] font-bold text-slate-400">
                      {isBn ? '(শুধু নাম্বার / Digits only)' : '(0-9 only)'}
                    </span>
                  </div>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={handlePhoneChange}
                    maxLength={15}
                    placeholder={isBn ? '01700-123456 (অক্ষর লেখা যাবে না)' : '01700-123456 (Numbers only)'}
                    className="w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 focus:outline-none text-slate-900 shadow-2xs font-mono placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Grand Total & Breakdown Card */}
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100/50 border-2 border-emerald-300 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm font-bold text-slate-700">
                <div className="flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-emerald-700" />
                  <span>{isBn ? 'সাবটোটাল মূল্য (পণ্য দর × পরিমাণ):' : 'Subtotal Calculation:'}</span>
                </div>
                <span className="text-lg font-black text-slate-900">{formatCurrency(subtotal, lang)}</span>
              </div>

              {calculatedDiscountAmount > 0 && (
                <div className="flex items-center justify-between text-sm font-extrabold text-rose-600 pt-1 border-t border-emerald-200/60">
                  <span className="flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-rose-500" />
                    <span>
                      {isBn
                        ? `ডিসকাউন্ট ছাড় (${discountType === 'percent' ? `${discountValue}%` : 'নির্দিষ্ট টাকা'}):`
                        : `Discount Applied (${discountType === 'percent' ? `${discountValue}%` : 'Flat ৳'}):`}
                    </span>
                  </span>
                  <span className="font-black">-{formatCurrency(calculatedDiscountAmount, lang)}</span>
                </div>
              )}

              {/* VAT Line Item */}
              <div className="flex items-center justify-between text-sm font-extrabold text-emerald-800 pt-1 border-t border-emerald-200/60">
                <span className="flex items-center gap-1.5">
                  <Percent className="w-4 h-4 text-emerald-600" />
                  <span>{isBn ? `সরকারি ভ্যাট (${applyVat ? saleVatRate : 0}% যোগ):` : `Govt VAT (${applyVat ? saleVatRate : 0}% added):`}</span>
                </span>
                <span className="font-black">+{formatCurrency(vatAmount, lang)}</span>
              </div>

              {/* Huge Total Payable Line */}
              <div className="pt-4 border-t-2 border-emerald-300 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wide">
                    {isBn ? 'সর্বমোট প্রদেয় বিল (Total Payable):' : 'Grand Total Payable:'}
                  </span>
                  <span className="badge-pill bg-emerald-700 text-white text-xs font-black">
                    {paymentMethod}
                  </span>
                </div>
                <span className="text-3xl sm:text-4xl font-black text-emerald-900 tracking-tight">
                  {formatCurrency(totalAmount, lang)}
                </span>
              </div>

              {/* Real-time Profit Preview */}
              <div className="pt-3 border-t border-dashed border-emerald-300 flex items-center justify-between text-xs sm:text-sm font-extrabold text-emerald-800">
                <span>{isBn ? 'এই অর্ডারে নিট লাভ (Profit):' : 'Estimated Net Profit:'}</span>
                <span className="badge-pill bg-emerald-600 text-white text-xs sm:text-sm font-black px-3 py-1 shadow-xs">
                  +{formatCurrency(estimatedProfit, lang)} (মার্জিন: {profitMargin}%)
                </span>
              </div>
            </div>

          </form>
        </div>

        {/* Action Buttons at Bottom */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-4 pt-6 mt-6 border-t border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto btn-ghost !py-4 !px-8 text-base font-bold rounded-2xl"
          >
            {isBn ? 'বাতিল' : 'Cancel'}
          </button>
          <button
            type="submit"
            form="pos-sale-form"
            className="w-full sm:w-auto btn-emerald !py-4 !px-10 text-base font-black rounded-2xl shadow-xl shadow-emerald-700/25 flex items-center justify-center gap-3 transform hover:-translate-y-0.5 active:scale-98 cursor-pointer"
          >
            <Check className="w-6 h-6" />
            <span>{isBn ? 'বিক্রি নিশ্চিত ও মেমো প্রিন্ট করুন' : 'Confirm Sale & Print Memo'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
