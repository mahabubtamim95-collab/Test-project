import React from 'react';
import { useShop } from '../../context/ShopContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { X, Printer, ShoppingBag } from 'lucide-react';

export const ReceiptModal = ({ isOpen, onClose, sale }) => {
  const { shopInfo, lang } = useShop();
  const isBn = lang === 'bn';

  if (!isOpen || !sale) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay overflow-y-auto">
      <div className="premium-card w-full max-w-md p-6 bg-white relative animate-slide-up my-8 shadow-2xl">
        {/* Header Actions */}
        <div className="no-print flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
          <span className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {isBn ? 'ক্যাশ মেমো প্রিভিউ' : 'Cash Receipt Preview'}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="btn-emerald text-xs !py-1.5 !px-3.5"
            >
              <Printer className="w-4 h-4" />
              <span>{isBn ? 'প্রিন্ট মেমো' : 'Print'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Area */}
        <div id="printable-receipt" className="bg-white text-slate-900 p-5 rounded-2xl border border-slate-200 font-mono text-xs shadow-inner">
          <div className="text-center pb-3 border-b border-dashed border-slate-300">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-2 shadow-2xs">
              <ShoppingBag className="w-5 h-5 text-emerald-700" />
            </div>
            <h2 className="text-base font-black text-slate-900 uppercase tracking-tight">{shopInfo.name}</h2>
            <p className="text-[11px] text-slate-500 font-sans font-semibold">{shopInfo.nameEn}</p>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">{shopInfo.address}</p>
            <p className="text-[11px] text-slate-600 font-sans font-bold">{shopInfo.phone}</p>
            <div className="mt-2.5 inline-block px-3.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold tracking-wider uppercase">
              ক্যাশ মেমো / POS INVOICE
            </div>
          </div>

          <div className="py-3 border-b border-dashed border-slate-300 text-xs space-y-1.5 font-medium">
            <div className="flex justify-between">
              <span className="text-slate-400">ইনভয়েস #:</span>
              <span className="font-bold text-slate-900">{sale.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">তারিখ:</span>
              <span className="text-slate-700">{formatDate(sale.date, lang)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">ক্রেতা:</span>
              <span className="font-bold text-slate-900">{sale.customerName || 'Walk-in Customer'}</span>
            </div>
            {sale.customerPhone && (
              <div className="flex justify-between">
                <span className="text-slate-400">ফোন:</span>
                <span className="text-slate-700">{sale.customerPhone}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-400">পেমেন্ট মাধ্যম:</span>
              <span className="font-bold text-emerald-700">{sale.paymentMethod || 'Cash'}</span>
            </div>
          </div>

          <div className="py-3 border-b border-dashed border-slate-300">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-bold">
                  <th className="pb-1.5">আইটেম</th>
                  <th className="pb-1.5 text-center">পরিমাণ</th>
                  <th className="pb-1.5 text-right">দর</th>
                  <th className="pb-1.5 text-right">মোট</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2 pr-1 font-bold text-slate-900">{sale.productName}</td>
                  <td className="py-2 text-center font-bold">{sale.qty}</td>
                  <td className="py-2 text-right">{sale.unitPrice}</td>
                  <td className="py-2 text-right font-black text-slate-900">{sale.unitPrice * sale.qty}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="py-3 space-y-1.5 text-xs font-semibold">
            <div className="flex justify-between text-slate-500">
              <span>সাবটোটাল:</span>
              <span>{formatCurrency(sale.unitPrice * sale.qty, lang)}</span>
            </div>
            {sale.discount > 0 && (
              <div className="flex justify-between text-rose-600 font-bold">
                <span>
                  ডিসকাউন্ট {sale.discountPercent ? `(${sale.discountPercent}%):` : ':'}
                </span>
                <span>-{formatCurrency(sale.discount, lang)}</span>
              </div>
            )}
            {sale.vatAmount > 0 && (
              <div className="flex justify-between text-emerald-800 font-bold">
                <span>ভ্যাট ({sale.vatRate || 5}%):</span>
                <span>+{formatCurrency(sale.vatAmount, lang)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-black pt-1.5 border-t border-slate-300 text-slate-900">
              <span>সর্বমোট প্রদেয় বিল:</span>
              <span className="text-emerald-800 font-black">{formatCurrency(sale.totalAmount, lang)}</span>
            </div>
          </div>

          <div className="text-center pt-3 border-t border-dashed border-slate-300 space-y-1 font-sans">
            <div className="flex items-center justify-center gap-0.5 h-6 opacity-70 my-1">
              {[0.5, 1, 0.5, 1.5, 0.5, 2, 0.5, 1, 0.5, 1.5, 0.5].map((w, i) => (
                <div key={i} className="h-full bg-slate-900" style={{ width: `${w * 4}px` }}></div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 font-mono tracking-widest font-bold">{sale.id}</p>
            <p className="text-xs font-bold text-slate-700">মেহরিমা শপে কেনাকাটা করার জন্য ধন্যবাদ!</p>
            <p className="text-[10px] text-slate-400">৭ দিনের মধ্যে অক্ষত অবস্থায় ক্যাশ মেমোসহ পরিবর্তনযোগ্য</p>
          </div>
        </div>

        <div className="no-print pt-4 flex justify-end">
          <button onClick={onClose} className="btn-ghost text-xs font-bold">
            {isBn ? 'বন্ধ করুন' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
