import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { formatCurrency, formatNumber, formatDate, isToday } from '../utils/formatters';
import { Receipt, Printer, Trash2, Calendar, CheckCircle, CreditCard } from 'lucide-react';

export const RecentSalesTable = ({ onOpenReceipt }) => {
  const { sales, deleteSale, lang } = useShop();
  const [filterMode, setFilterMode] = useState('ALL');
  const isBn = lang === 'bn';

  const displayedSales = useMemo(() => {
    if (filterMode === 'TODAY') return sales.filter(s => isToday(s.date));
    return sales;
  }, [sales, filterMode]);

  const handleDelete = (id) => {
    if (window.confirm(isBn ? 'এই বিক্রয় রেকর্ডটি মুছে ফেলতে চান? (স্টক ফেরত যোগ হবে)' : 'Delete this sale record? (Stock will be refunded to inventory)')) {
      deleteSale(id);
    }
  };

  const getPaymentBadge = (method) => {
    const map = {
      'bKash': 'bg-pink-50 text-pink-700 border-pink-200',
      'Nagad': 'bg-orange-50 text-orange-700 border-orange-200',
      'Card': 'bg-blue-50 text-blue-700 border-blue-200',
      'Cash': 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return (
      <span className={`badge-pill text-xs font-bold border ${map[method] || 'bg-slate-50 text-slate-700 border-slate-200'}`}>
        {method || 'Cash'}
      </span>
    );
  };

  return (
    <div className="premium-card p-6 mb-8">
      {/* Header and Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Receipt className="w-5 h-5" />
            </div>
            <span>{isBn ? 'বিক্রয় লেনদেন ও ক্যাশ মেমো খতিয়ান' : 'Sales Transactions & Invoices'}</span>
          </h3>
          <p className="text-xs font-semibold text-slate-400 mt-1">
            {isBn ? 'সকল অর্ডারের হিস্টোরি, লাভ-ক্ষতি হিসাব ও রসিদ প্রিন্ট অপশন' : 'Complete invoice ledger with profit calculation and instant receipt printing'}
          </p>
        </div>

        {/* Filter Tab */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {['ALL', 'TODAY'].map(f => (
            <button
              key={f}
              onClick={() => setFilterMode(f)}
              className={`px-4 py-2 text-xs font-extrabold rounded-lg transition-all cursor-pointer ${
                filterMode === f
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {f === 'ALL' ? (isBn ? 'সকল বিক্রয়' : 'All Orders') : (isBn ? 'আজকের বিক্রয়' : "Today's Only")}
            </button>
          ))}
        </div>
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-slate-100/80 text-slate-500 text-xs font-black uppercase tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-4 px-4">{isBn ? 'মেমো / ইনভয়েস #' : 'Invoice #'}</th>
              <th className="py-4 px-4">{isBn ? 'তারিখ ও সময়' : 'Date & Time'}</th>
              <th className="py-4 px-4">{isBn ? 'ক্রেতার নাম ও ফোন' : 'Customer Info'}</th>
              <th className="py-4 px-4">{isBn ? 'পণ্য ও বিবরণ' : 'Product Item'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'পরিমাণ' : 'Qty'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'পেমেন্ট মাধ্যম' : 'Payment'}</th>
              <th className="py-4 px-4 text-right">{isBn ? 'ভ্যাট (VAT)' : 'VAT'}</th>
              <th className="py-4 px-4 text-right">{isBn ? 'মোট বিল (Total)' : 'Total Bill'}</th>
              <th className="py-4 px-4 text-right">{isBn ? 'অর্জিত লাভ (Profit)' : 'Net Profit'}</th>
              <th className="py-4 px-4 text-center">{isBn ? 'মেমো প্রিন্ট' : 'Receipt'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {displayedSales.length === 0 ? (
              <tr>
                <td colSpan="10" className="py-14 text-center text-slate-400 font-bold">
                  {isBn ? 'কোনো বিক্রয় রেকর্ড পাওয়া যায়নি।' : 'No sales records found.'}
                </td>
              </tr>
            ) : (
              displayedSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/80 transition-colors font-medium">
                  <td className="py-4 px-4 font-mono font-extrabold text-emerald-700 text-sm">
                    {sale.id}
                  </td>
                  <td className="py-4 px-4 text-slate-500 text-xs font-semibold">
                    {formatDate(sale.date, lang)}
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-extrabold text-slate-800 text-sm">
                      {sale.customerName || (isBn ? 'সাধারণ ক্রেতা' : 'Walk-in Customer')}
                    </div>
                    {sale.customerPhone && (
                      <div className="text-xs text-slate-400 font-mono font-bold mt-0.5">{sale.customerPhone}</div>
                    )}
                  </td>
                  <td className="py-4 px-4 font-bold text-slate-800 max-w-[180px] truncate" title={sale.productName}>
                    {sale.productName}
                  </td>
                  <td className="py-4 px-4 text-center font-black text-slate-900 text-sm">
                    {formatNumber(sale.qty, lang)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {getPaymentBadge(sale.paymentMethod)}
                  </td>
                  <td className="py-4 px-4 text-right font-bold text-xs">
                    {sale.vatAmount > 0 ? (
                      <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 font-black">
                        +{formatCurrency(sale.vatAmount, lang)} ({sale.vatRate || 5}%)
                      </span>
                    ) : (
                      <span className="text-slate-400 font-semibold">{isBn ? '০%' : '0%'}</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right font-black text-slate-900 text-sm">
                    {formatCurrency(sale.totalAmount, lang)}
                  </td>
                  <td className="py-4 px-4 text-right font-black text-emerald-600 text-sm">
                    +{formatCurrency(sale.profit || (sale.totalAmount - (sale.totalCost || 0)), lang)}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onOpenReceipt(sale)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white border border-emerald-200 text-xs font-extrabold transition-all cursor-pointer shadow-2xs active:scale-95"
                        title={isBn ? 'ক্যাশ মেমো প্রিন্ট' : 'Print Invoice'}
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>{isBn ? 'মেমো' : 'Memo'}</span>
                      </button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="p-1.5 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        title={isBn ? 'রেকর্ড মুছুন' : 'Delete'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
