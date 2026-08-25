import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { formatCurrency } from '../../utils/formatters';
import {
  X,
  PackagePlus,
  Edit2,
  Check,
  AlertCircle,
  Tag,
  DollarSign,
  Layers,
  Sparkles,
  Plus,
  PenTool,
  FolderPlus,
  CheckCircle2,
  Trash2,
  Settings2
} from 'lucide-react';

export const AddProductModal = ({ isOpen, onClose, productToEdit }) => {
  const { addProduct, updateProduct, categories = [], addCategory, deleteCategory, lang } = useShop();
  const isBn = lang === 'bn';

  const defaultBaseList = [
    'থ্রি-পিস (Three Piece)',
    'শাড়ি (Saree)',
    'আবায়া ও বোরকা (Abaya)',
    'হিজাব (Hijab)',
    'কসমেটিকস (Cosmetics)',
    'জুয়েলারি (Jewelry)',
    'কুর্তি (Kurti)',
    'লেহেঙ্গা (Lehenga)',
    'ব্যাগ ও পার্স (Bags)',
    'অন্যান্য (Others)'
  ];

  // Merge base list and any custom categories
  const fullCategoryList = Array.from(new Set([...defaultBaseList, ...(categories || [])]));

  // Find custom categories (categories that are not in defaultBaseList)
  const customCategories = (categories || []).filter(c => !defaultBaseList.includes(c));

  const [name, setName] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [sku, setSku] = useState('');
  
  // Category state
  const [selectedCategory, setSelectedCategory] = useState(defaultBaseList[0]);
  const [isAddingCustomCategory, setIsAddingCustomCategory] = useState(false);
  const [isManagingCategories, setIsManagingCategories] = useState(false);
  const [newCustomCategoryName, setNewCustomCategoryName] = useState('');
  const [categorySuccessMsg, setCategorySuccessMsg] = useState('');

  const [buyPrice, setBuyPrice] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [stock, setStock] = useState('');
  const [minAlert, setMinAlert] = useState(5);
  const [unit, setUnit] = useState('পিস');
  const [error, setError] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name || '');
      setNameEn(productToEdit.nameEn || '');
      setSku(productToEdit.sku || '');
      setSelectedCategory(productToEdit.category || defaultBaseList[0]);
      setBuyPrice(productToEdit.buyPrice || '');
      setSellPrice(productToEdit.sellPrice || '');
      setStock(productToEdit.stock || '');
      setMinAlert(productToEdit.minAlert || 5);
      setUnit(productToEdit.unit || 'পিস');
    } else {
      setName('');
      setNameEn('');
      setSku(`MS-${Math.floor(100 + Math.random() * 900)}`);
      setSelectedCategory(defaultBaseList[0]);
      setBuyPrice('');
      setSellPrice('');
      setStock('');
      setMinAlert(5);
      setUnit('পিস');
    }
    setIsAddingCustomCategory(false);
    setIsManagingCategories(false);
    setNewCustomCategoryName('');
    setCategorySuccessMsg('');
    setError('');
  }, [productToEdit, isOpen]);

  const handleCategorySelectChange = (e) => {
    const val = e.target.value;
    if (val === '__CUSTOM_TRIGGER__') {
      setIsAddingCustomCategory(true);
      setIsManagingCategories(false);
      setNewCustomCategoryName('');
    } else {
      setSelectedCategory(val);
      setIsAddingCustomCategory(false);
      setCategorySuccessMsg('');
    }
  };

  const handleSaveCustomCategory = (e) => {
    if (e) e.preventDefault();
    if (!newCustomCategoryName.trim()) {
      setIsAddingCustomCategory(false);
      return;
    }
    const catName = newCustomCategoryName.trim();
    if (addCategory) {
      addCategory(catName);
    }
    setSelectedCategory(catName);
    setIsAddingCustomCategory(false);
    setNewCustomCategoryName('');
    setCategorySuccessMsg(isBn ? `✓ "${catName}" ক্যাটাগরি সফলভাবে যুক্ত হয়েছে!` : `✓ "${catName}" category added successfully!`);
    setTimeout(() => setCategorySuccessMsg(''), 4000);
  };

  const handleDeleteCategoryItem = (catNameToDelete) => {
    if (window.confirm(isBn ? `"${catNameToDelete}" ক্যাটাগরিটি কি মুছে ফেলতে চান?` : `Delete category "${catNameToDelete}"?`)) {
      if (deleteCategory) {
        deleteCategory(catNameToDelete);
      }
      if (selectedCategory === catNameToDelete) {
        setSelectedCategory(defaultBaseList[0]);
      }
      setCategorySuccessMsg(isBn ? `✓ "${catNameToDelete}" ক্যাটাগরি মুছে ফেলা হয়েছে` : `✓ "${catNameToDelete}" deleted successfully`);
      setTimeout(() => setCategorySuccessMsg(''), 3000);
    }
  };

  const isCurrentCategoryCustom = customCategories.includes(selectedCategory);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(isBn ? 'অনুগ্রহ করে পণ্যের নাম লিখুন।' : 'Product name is required.');
      return;
    }
    if (Number(sellPrice) <= 0) {
      setError(isBn ? 'সঠিক বিক্রয়মূল্য (৳) দিন।' : 'Valid selling price is required.');
      return;
    }
    if (Number(buyPrice) < 0) {
      setError(isBn ? 'কেনা দাম ০ বা তার বেশি হতে হবে।' : 'Buy price cannot be negative.');
      return;
    }

    const payload = {
      name: name.trim(),
      nameEn: nameEn.trim() || name.trim(),
      sku: sku.trim(),
      category: selectedCategory || defaultBaseList[0],
      buyPrice: Number(buyPrice) || 0,
      sellPrice: Number(sellPrice) || 0,
      stock: Number(stock) || 0,
      minAlert: Number(minAlert) || 5,
      unit
    };

    if (productToEdit) {
      updateProduct(productToEdit.id, payload);
    } else {
      addProduct(payload);
    }

    onClose();
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none text-slate-900 placeholder:text-slate-400 shadow-2xs transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 modal-overlay overflow-y-auto">
      <div className="bg-white w-full max-w-2xl min-h-[640px] max-h-[94vh] rounded-3xl p-6 sm:p-9 relative animate-slide-up my-auto border-t-8 border-t-indigo-600 shadow-2xl flex flex-col justify-between overflow-y-auto">
        
        {/* Header & Inputs */}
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
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-400 flex items-center justify-center text-white shadow-lg shadow-indigo-700/20 ring-4 ring-indigo-500/15 shrink-0">
              {productToEdit ? <Edit2 className="w-7 h-7" /> : <PackagePlus className="w-7 h-7" />}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="badge-pill bg-indigo-100 text-indigo-800 text-xs font-bold">
                  {productToEdit ? 'ITEM EDITOR' : 'NEW PRODUCT ENTRY'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {productToEdit
                  ? (isBn ? 'প্রোডাক্টের তথ্য আপডেট করুন' : 'Edit Product Details')
                  : (isBn ? 'ইনভেন্টরিতে নতুন প্রোডাক্ট যুক্ত করুন' : 'Add New Product to Inventory')}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                {isBn ? 'পণ্যের নাম, কাস্টম ক্যাটাগরি তৈরি বা মোছা, কেনা ও বিক্রির দাম এবং স্টক নির্ধারণ করুন' : 'Set product name, create or delete custom category, wholesale cost, selling price and stock level'}
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} id="add-product-form" className="space-y-5">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                {isBn ? 'পণ্যের নাম (বাংলায়) *' : 'Product Name (Bangla) *'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); if (error) setError(''); }}
                placeholder={isBn ? 'উদা: কাশ্মীরি সফট সিল্ক শাড়ি (Special Edition)' : 'e.g. Kashmiri Soft Silk Saree'}
                className={inputClass}
                required
              />
            </div>

            {/* SKU and Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'প্রোডাক্ট কোড / SKU' : 'Product SKU Code'}
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className={`${inputClass} font-mono font-bold`}
                />
              </div>

              {/* Category Field with Add & Delete Controls */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-black text-slate-700 uppercase tracking-wide">
                    {isBn ? 'ক্যাটাগরি' : 'CATEGORY'}
                  </label>
                  
                  <div className="flex items-center gap-1.5">
                    {/* Add Category Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingCustomCategory(!isAddingCustomCategory);
                        setIsManagingCategories(false);
                      }}
                      className="text-xs font-black text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg border border-indigo-200 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isBn ? '+ নতুন' : '+ Add'}</span>
                    </button>

                    {/* Manage / Delete Categories Button */}
                    {customCategories.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsManagingCategories(!isManagingCategories);
                          setIsAddingCustomCategory(false);
                        }}
                        className={`text-xs font-black px-2.5 py-1 rounded-lg border flex items-center gap-1 transition-colors cursor-pointer ${
                          isManagingCategories
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200'
                        }`}
                        title="কাস্টম ক্যাটাগরি মুছুন"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isBn ? 'মুছুন' : 'Delete'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Dropdown Select Box with Inline Delete Button */}
                <div className="flex items-center gap-2">
                  <select
                    value={selectedCategory}
                    onChange={handleCategorySelectChange}
                    className={inputClass}
                  >
                    {fullCategoryList.map((cat, idx) => (
                      <option key={idx} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="__CUSTOM_TRIGGER__" className="font-black text-indigo-700 bg-indigo-50">
                      ➕ + নতুন কাস্টম ক্যাটাগরি লিখুন (+ Add Custom Category)...
                    </option>
                  </select>

                  {/* Single-Click Delete button for currently selected custom category */}
                  {isCurrentCategoryCustom && !isManagingCategories && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCategoryItem(selectedCategory)}
                      className="p-3.5 rounded-2xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border-2 border-rose-200 hover:border-rose-600 transition-all cursor-pointer shadow-2xs shrink-0"
                      title={isBn ? `"${selectedCategory}" ক্যাটাগরিটি মুছে ফেলুন` : `Delete category "${selectedCategory}"`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {/* Success Notification */}
                {categorySuccessMsg && (
                  <div className="mt-2 text-xs font-bold text-emerald-700 flex items-center gap-1.5 animate-slide-up">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{categorySuccessMsg}</span>
                  </div>
                )}

                {/* Manage / Delete Custom Categories Drawer */}
                {isManagingCategories && customCategories.length > 0 && (
                  <div className="mt-3 p-4 rounded-2xl bg-rose-50/90 border-2 border-rose-200 space-y-2.5 animate-slide-up shadow-sm">
                    <div className="flex items-center justify-between text-xs font-black text-rose-900 border-b border-rose-200 pb-2">
                      <span className="flex items-center gap-1.5">
                        <Trash2 className="w-4 h-4 text-rose-600" />
                        <span>{isBn ? 'কাস্টম ক্যাটাগরি মুছে ফেলার তালিকা:' : 'Delete Custom Categories:'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsManagingCategories(false)}
                        className="text-rose-400 hover:text-rose-700 p-0.5 cursor-pointer"
                        title="বন্ধ করুন"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1 max-h-36 overflow-y-auto">
                      {customCategories.map((cat, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-rose-200 shadow-2xs text-xs font-bold text-slate-800"
                        >
                          <span>{cat}</span>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategoryItem(cat)}
                            className="p-1 rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white transition-colors cursor-pointer"
                            title={isBn ? 'মুছে ফেলুন' : 'Delete'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Instant Custom Category Add Box */}
                {isAddingCustomCategory && (
                  <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/90 border-2 border-indigo-300 space-y-2 animate-slide-up shadow-sm">
                    <div className="flex items-center justify-between text-xs font-black text-indigo-900">
                      <span className="flex items-center gap-1.5">
                        <PenTool className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{isBn ? 'নতুন কাস্টম ক্যাটাগরির নাম লিখুন:' : 'Enter custom category name:'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsAddingCustomCategory(false)}
                        className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                        title="বাতিল"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        autoFocus
                        value={newCustomCategoryName}
                        onChange={(e) => setNewCustomCategoryName(e.target.value)}
                        placeholder={isBn ? 'উদা: লেহেঙ্গা কালেকশন, জুতো, পারফিউম' : 'e.g. Lehenga, Shoes, Watches, Perfumes'}
                        className="flex-1 px-3.5 py-2.5 text-sm font-black rounded-xl bg-white border-2 border-indigo-200 focus:border-indigo-600 focus:outline-none text-slate-900 shadow-2xs placeholder:text-slate-400"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSaveCustomCategory();
                          }
                        }}
                      />
                      <button
                        type="button"
                        onClick={handleSaveCustomCategory}
                        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-indigo-700/20 cursor-pointer active:scale-95 transition-all shrink-0"
                      >
                        <Check className="w-4 h-4" />
                        <span>{isBn ? 'যোগ' : 'Add'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'কেনা দাম / ক্রয়দর (৳) *' : 'Cost Price (৳) *'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                  placeholder="1200"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'বিক্রয়মূল্য (৳) *' : 'Selling Retail Price (৳) *'}
                </label>
                <input
                  type="number"
                  min="1"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                  placeholder="1800"
                  className={`${inputClass} font-black text-indigo-900 text-lg`}
                  required
                />
              </div>
            </div>

            {/* Stock, Unit, and Alert Level */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'প্রারম্ভিক স্টক' : 'Initial Stock'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="15"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'একক' : 'Unit'}
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className={inputClass}
                >
                  <option value="পিস">{isBn ? 'পিস (Pcs)' : 'Pcs'}</option>
                  <option value="সেট">{isBn ? 'সেট (Set)' : 'Set'}</option>
                  <option value="বক্স">{isBn ? 'বক্স (Box)' : 'Box'}</option>
                  <option value="জোড়া">{isBn ? 'জোড়া (Pair)' : 'Pair'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                  {isBn ? 'স্টক এলার্ট' : 'Low Alert'}
                </label>
                <input
                  type="number"
                  min="1"
                  value={minAlert}
                  onChange={(e) => setMinAlert(e.target.value)}
                  placeholder="5"
                  className={inputClass}
                />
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
            form="add-product-form"
            className="btn-emerald !bg-indigo-600 hover:!bg-indigo-700 !py-3.5 !px-8 text-sm font-black shadow-lg shadow-indigo-700/20 rounded-2xl cursor-pointer"
          >
            <Check className="w-5 h-5" />
            <span>
              {productToEdit
                ? (isBn ? 'আপডেট সংরক্ষণ করুন' : 'Save Changes')
                : (isBn ? 'প্রোডাক্ট যুক্ত করুন' : 'Add Product')}
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};
