import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { initialProducts, initialSales, initialPurchases, shopInfo, defaultCategories } from '../data/mockData';
import { isToday } from '../utils/formatters';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Load products, sales, purchases
  const [products, setProducts] = useState(() => {
    const hasInitializedClean = localStorage.getItem('mehrima_clean_v2');
    if (!hasInitializedClean) {
      localStorage.removeItem('mehrima_products');
      localStorage.removeItem('mehrima_sales');
      localStorage.removeItem('mehrima_purchases');
      localStorage.setItem('mehrima_clean_v2', 'true');
      return initialProducts; // []
    }
    const saved = localStorage.getItem('mehrima_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [sales, setSales] = useState(() => {
    const hasInitializedClean = localStorage.getItem('mehrima_clean_v2');
    if (!hasInitializedClean) return initialSales; // []
    const saved = localStorage.getItem('mehrima_sales');
    return saved ? JSON.parse(saved) : initialSales;
  });

  const [purchases, setPurchases] = useState(() => {
    const hasInitializedClean = localStorage.getItem('mehrima_clean_v2');
    if (!hasInitializedClean) return initialPurchases; // []
    const saved = localStorage.getItem('mehrima_purchases');
    return saved ? JSON.parse(saved) : initialPurchases;
  });

  // Custom Categories List with localStorage persistence
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('mehrima_categories');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) { }
    }
    return defaultCategories || [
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
  });

  const [lang, setLang] = useState(() => {
    return localStorage.getItem('mehrima_lang') || 'bn';
  });

  // VAT Control System: Default 5% VAT enabled
  const [vatRate, setVatRate] = useState(() => {
    const savedVat = localStorage.getItem('mehrima_vat_rate');
    return savedVat !== null ? Number(savedVat) : 5;
  });

  const [isVatEnabled, setIsVatEnabled] = useState(() => {
    const savedVatEnabled = localStorage.getItem('mehrima_vat_enabled');
    return savedVatEnabled !== null ? savedVatEnabled === 'true' : true;
  });

  const [selectedReceipt, setSelectedReceipt] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('mehrima_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('mehrima_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('mehrima_purchases', JSON.stringify(purchases));
  }, [purchases]);

  useEffect(() => {
    localStorage.setItem('mehrima_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('mehrima_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('mehrima_vat_rate', String(vatRate));
  }, [vatRate]);

  useEffect(() => {
    localStorage.setItem('mehrima_vat_enabled', String(isVatEnabled));
  }, [isVatEnabled]);

  // Calculations for all 8 Key Metrics + Extras + VAT
  const metrics = useMemo(() => {
    // 1. Total Products
    const totalProducts = products.length;

    // 2. Total Stock
    const totalStock = products.reduce((acc, p) => acc + (Number(p.stock) || 0), 0);

    // 3. Total Sales
    const totalSales = sales.reduce((acc, s) => acc + (Number(s.totalAmount) || 0), 0);

    // 4. Total Purchase
    const totalPurchase = purchases.reduce((acc, p) => acc + (Number(p.totalCost) || 0), 0);

    // 5. Total Profit (Sales revenue minus totalCost)
    const totalProfit = sales.reduce((acc, s) => {
      const profit = s.profit !== undefined ? s.profit : (s.totalAmount - (s.totalCost || 0) - (Number(s.vatAmount) || 0));
      return acc + Number(profit);
    }, 0);

    // 6. Low Stock Products (products with stock <= minAlert or stock <= 5)
    const lowStockList = products.filter(p => Number(p.stock) <= (Number(p.minAlert) || 5));
    const lowStockCount = lowStockList.length;

    // 7. আজকের Sales (Today's Sales)
    const todaySalesList = sales.filter(s => isToday(s.date));
    const todaySales = todaySalesList.reduce((acc, s) => acc + (Number(s.totalAmount) || 0), 0);
    const todaySalesCount = todaySalesList.length;

    // 8. আজকের Profit (Today's Profit)
    const todayProfit = todaySalesList.reduce((acc, s) => {
      const profit = s.profit !== undefined ? s.profit : (s.totalAmount - (s.totalCost || 0) - (Number(s.vatAmount) || 0));
      return acc + Number(profit);
    }, 0);

    // VAT Statistics
    const totalVatCollected = sales.reduce((acc, s) => acc + (Number(s.vatAmount) || 0), 0);
    const todayVatCollected = todaySalesList.reduce((acc, s) => acc + (Number(s.vatAmount) || 0), 0);

    // Additional statistics
    const totalStockValue = products.reduce((acc, p) => acc + ((Number(p.stock) || 0) * (Number(p.sellPrice) || 0)), 0);
    const profitMargin = totalSales > 0 ? ((totalProfit / totalSales) * 100).toFixed(1) : 0;
    const todayProfitMargin = todaySales > 0 ? ((todayProfit / todaySales) * 100).toFixed(1) : 0;

    return {
      totalProducts,
      totalStock,
      totalSales,
      totalPurchase,
      totalProfit,
      lowStockCount,
      lowStockList,
      todaySales,
      todaySalesCount,
      todayProfit,
      totalStockValue,
      profitMargin,
      todayProfitMargin,
      totalVatCollected,
      todayVatCollected
    };
  }, [products, sales, purchases]);

  // Actions
  const addSale = (saleData) => {
    const newSale = {
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      vatRate: saleData.vatRate !== undefined ? saleData.vatRate : (isVatEnabled ? vatRate : 0),
      vatAmount: saleData.vatAmount !== undefined ? Number(saleData.vatAmount) : 0,
      ...saleData
    };

    // Deduct stock
    setProducts(prev =>
      prev.map(p => {
        if (p.id === saleData.productId) {
          const newStock = Math.max(0, p.stock - saleData.qty);
          return { ...p, stock: newStock };
        }
        return p;
      })
    );

    setSales(prev => [newSale, ...prev]);
    return newSale;
  };

  const addPurchase = (purchaseData) => {
    const newPurchase = {
      id: `PUR-${Math.floor(500 + Math.random() * 500)}`,
      date: new Date().toISOString(),
      ...purchaseData
    };

    // Increase stock
    setProducts(prev =>
      prev.map(p => {
        if (p.id === purchaseData.productId) {
          return { ...p, stock: p.stock + purchaseData.qty };
        }
        return p;
      })
    );

    setPurchases(prev => [newPurchase, ...prev]);
    return newPurchase;
  };

  const addProduct = (productData) => {
    const newProduct = {
      id: `prod-${Date.now()}`,
      sku: productData.sku || `MS-${Math.floor(100 + Math.random() * 900)}`,
      minAlert: 5,
      unit: 'পিস',
      ...productData
    };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };

  const addCategory = (newCat) => {
    if (!newCat || !newCat.trim()) return null;
    const trimmed = newCat.trim();
    setCategories(prev => {
      const list = Array.isArray(prev) ? prev : [];
      if (list.includes(trimmed)) return list;
      const updated = [...list, trimmed];
      localStorage.setItem('mehrima_categories', JSON.stringify(updated));
      return updated;
    });
    return trimmed;
  };

  const deleteCategory = (catToDelete) => {
    setCategories(prev => {
      const updated = prev.filter(c => c !== catToDelete);
      localStorage.setItem('mehrima_categories', JSON.stringify(updated));
      return updated;
    });
  };

  const updateProduct = (id, updatedData) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const deleteSale = (saleId) => {
    const saleToDelete = sales.find(s => s.id === saleId);
    if (saleToDelete) {
      // Restore product stock
      setProducts(prev =>
        prev.map(p => {
          if (p.id === saleToDelete.productId) {
            return { ...p, stock: p.stock + saleToDelete.qty };
          }
          return p;
        })
      );
      setSales(prev => prev.filter(s => s.id !== saleId));
    }
  };

  const updateVatSettings = (rate, enabled) => {
    setVatRate(Number(rate) || 0);
    setIsVatEnabled(Boolean(enabled));
  };

  const clearAllData = () => {
    setProducts([]);
    setSales([]);
    setPurchases([]);
    localStorage.removeItem('mehrima_products');
    localStorage.removeItem('mehrima_sales');
    localStorage.removeItem('mehrima_purchases');
  };

  const toggleLanguage = () => {
    setLang(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        sales,
        purchases,
        categories,
        addCategory,
        deleteCategory,
        shopInfo,
        metrics,
        lang,
        vatRate,
        isVatEnabled,
        setVatRate,
        setIsVatEnabled,
        updateVatSettings,
        selectedReceipt,
        setSelectedReceipt,
        addSale,
        addPurchase,
        addProduct,
        updateProduct,
        deleteProduct,
        deleteSale,
        clearAllData,
        resetToDemo: clearAllData,
        toggleLanguage
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
