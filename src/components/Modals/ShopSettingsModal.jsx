import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  X,
  Settings,
  Check,
  Store,
  Phone,
  MapPin,
  Sparkles,
  RotateCcw,
  Languages,
  Tag,
  AlertCircle
} from 'lucide-react';

export const ShopSettingsModal = ({ isOpen, onClose }) => {
  const { shopInfo, updateShopInfo, lang, toggleLanguage, resetToDemo } = useShop();
  const isBn = lang === 'bn';

  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [tagline, setTagline] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (shopInfo) {
      setName(shopInfo.name || 'মেহরিমা শপ');
      setAddress(shopInfo.address || '৪৫/০৮, স্টাফ কোয়ার্টার, কেরানীপাড়া, রংপুর');
      setPhone(shopInfo.phone || '01737-678442');
      setTagline(shopInfo.tagline || 'এক্সক্লুসিভ লেডিস কালেকশন, কসমেটিকস ও ফ্যাশন ওয়্যার');
    }
    setSavedSuccess(false);
    setError('');
  }, [shopInfo, isOpen]);

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/[^0-9+\- ]/g, '');
    setPhone(val);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(isBn ? 'দোকানের নাম দিন।' : 'Shop name is required.');
      return;
    }
    if (!address.trim()) {
      setError(isBn ? 'দোকানের ঠিকানা দিন।' : 'Shop address is required.');
      return;
    }
    if (!phone.trim()) {
      setError(isBn ? 'মোবাইল নম্বর দিন।' : 'Phone number is required.');
      return;
    }

    if (updateShopInfo) {
      updateShopInfo({
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim(),
        tagline: tagline.trim()
      });
    }

    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 800);
  };

  if (!isOpen) return null;

  const inputClass = "w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 focus:outline-none text-slate-900 placeholder:text-slate-400 shadow-2xs transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 modal-overlay overflow-y-auto">
      <div className="bg-white w-full max-w-xl min-h-[560px] max-h-[94vh] rounded-3xl p-6 sm:p-9 relative animate-slide-up my-auto border-t-8 border-t-emerald-600 shadow-2xl flex flex-col justify-between overflow-y-auto">
        {/* Top Header & Inputs */}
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
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-700/20 ring-4 ring-emerald-500/15 shrink-0">
              <Settings className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <span className="badge-pill bg-emerald-100 text-emerald-800 text-xs font-bold">
                  SHOP PROFILE & CONFIGURATION
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                {isBn ? 'দোকানের সেটিংস ও প্রোফাইল' : 'Shop Settings & Profile'}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                {isBn ? 'দোকানের নাম, ঠিকানা, মোবাইল নম্বর ও অন্যান্য তথ্য পরিবর্তন করুন' : 'Update shop name, physical address, mobile phone & profile details'}
              </p>
            </div>
          </div>

          {savedSuccess && (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 text-sm font-bold flex items-center gap-3 animate-slide-up">
              <Check className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{isBn ? 'সেটিংস সফলভাবে সংরক্ষিত হয়েছে!' : 'Settings updated successfully!'}</span>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-800 text-sm font-bold flex items-center gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSave} id="shop-settings-form" className="space-y-5">
            {/* Shop Name */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                {isBn ? 'দোকানের নাম (Shop Name) *' : 'Shop Name *'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="উদা: মেহরিমা শপ"
                className={inputClass}
                required
              />
            </div>

            {/* Shop Address */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                {isBn ? 'দোকানের ঠিকানা (Address) *' : 'Shop Address *'}
              </label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="উদা: ৪৫/০৮, স্টাফ কোয়ার্টার, কেরানীপাড়া, রংপুর"
                className="w-full px-4 py-3.5 text-base font-bold rounded-2xl bg-white border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 focus:outline-none text-slate-900 shadow-2xs resize-none"
                required
              />
            </div>

            {/* Mobile Number */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-black text-slate-700 uppercase tracking-wide">
                  {isBn ? 'দোকানের মোবাইল নম্বর (Phone) *' : 'Mobile Phone Number *'}
                </label>
                <span className="text-xs font-bold text-slate-400">
                  {isBn ? '(যেমন: 01737-678442)' : '(e.g. 01737-678442)'}
                </span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="01737-678442"
                className={`${inputClass} font-mono`}
                required
              />
            </div>

            {/* Tagline */}
            <div>
              <label className="block text-sm font-black text-slate-700 mb-2 uppercase tracking-wide">
                {isBn ? 'ট্যাগলাইন বা স্লোগান' : 'Tagline / Slogan'}
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="এক্সক্লুসিভ লেডিস কালেকশন, কসমেটিকস ও ফ্যাশন ওয়্যার"
                className={inputClass}
              />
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
            form="shop-settings-form"
            className="btn-emerald !py-3.5 !px-8 text-sm font-black shadow-lg shadow-emerald-700/20 rounded-2xl cursor-pointer"
          >
            <Check className="w-5 h-5" />
            <span>{isBn ? 'সেটিংস সংরক্ষণ করুন' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const VatSettingsModal = ShopSettingsModal;
