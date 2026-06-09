import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { generateId, loadData, saveData } from '@/services/storage';
import type { Category, OrderItem, Product, SalesStats, Settings } from '@/types';

interface AppContextValue {
  categories: Category[];
  products: Product[];
  settings: Settings;
  salesStats: SalesStats;
  order: OrderItem[];
  billSnapshot: OrderItem[];
  isLoading: boolean;
  addCategory: (name: string) => void;
  updateCategory: (id: string, name: string) => void;
  deleteCategory: (id: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  updateSettings: (settings: Settings) => void;
  addToOrder: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  confirmSale: () => boolean;
  clearBill: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const EMPTY_STATS: SalesStats = { totalItemsSold: 0, totalRevenue: 0 };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<Settings>({
    storeName: '',
    ownerName: '',
    storeAddress: '',
    phoneNumber: '',
    email: '',
    taxCode: '',
    openingHours: '',
    receiptHeader: '',
    receiptFooter: '',
  });
  const [salesStats, setSalesStats] = useState<SalesStats>(EMPTY_STATS);
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [billSnapshot, setBillSnapshot] = useState<OrderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData().then((data) => {
      setCategories(data.categories);
      setProducts(data.products);
      setSettings(data.settings);
      setSalesStats(data.salesStats);
      setIsLoading(false);
    });
  }, []);

  const persist = useCallback(
    (
      cats: Category[],
      prods: Product[],
      sett: Settings,
      stats: SalesStats
    ) => {
      saveData({ categories: cats, products: prods, settings: sett, salesStats: stats });
    },
    []
  );

  const addCategory = useCallback(
    (name: string) => {
      const newCat: Category = { id: generateId(), name, order: categories.length };
      const updated = [...categories, newCat];
      setCategories(updated);
      persist(updated, products, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const updateCategory = useCallback(
    (id: string, name: string) => {
      const updated = categories.map((c) => (c.id === id ? { ...c, name } : c));
      setCategories(updated);
      persist(updated, products, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      const updated = categories.filter((c) => c.id !== id);
      const updatedProducts = products.filter((p) => p.categoryId !== id);
      setCategories(updated);
      setProducts(updatedProducts);
      persist(updated, updatedProducts, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const addProduct = useCallback(
    (product: Omit<Product, 'id'>) => {
      const newProduct: Product = { ...product, id: generateId() };
      const updated = [...products, newProduct];
      setProducts(updated);
      persist(categories, updated, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const updateProduct = useCallback(
    (id: string, product: Omit<Product, 'id'>) => {
      const updated = products.map((p) => (p.id === id ? { ...product, id } : p));
      setProducts(updated);
      persist(categories, updated, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      setOrder((prev) => prev.filter((item) => item.productId !== id));
      persist(categories, updated, settings, salesStats);
    },
    [categories, products, settings, salesStats, persist]
  );

  const updateSettings = useCallback(
    (newSettings: Settings) => {
      setSettings(newSettings);
      persist(categories, products, newSettings, salesStats);
    },
    [categories, products, salesStats, persist]
  );

  const addToOrder = useCallback((productId: string) => {
    setOrder((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }, []);

  const increaseQuantity = useCallback((productId: string) => {
    setOrder((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }, []);

  const decreaseQuantity = useCallback((productId: string) => {
    setOrder((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const confirmSale = useCallback(() => {
    if (order.length === 0) return false;

    let itemCount = 0;
    let revenue = 0;
    for (const item of order) {
      const product = products.find((p) => p.id === item.productId);
      if (product) {
        itemCount += item.quantity;
        revenue += product.price * item.quantity;
      }
    }

    const newStats: SalesStats = {
      totalItemsSold: salesStats.totalItemsSold + itemCount,
      totalRevenue: salesStats.totalRevenue + revenue,
    };

    setBillSnapshot([...order]);
    setOrder([]);
    setSalesStats(newStats);
    persist(categories, products, settings, newStats);
    return true;
  }, [order, products, salesStats, categories, settings, persist]);

  const clearBill = useCallback(() => {
    setBillSnapshot([]);
  }, []);

  const value = useMemo(
    () => ({
      categories,
      products,
      settings,
      salesStats,
      order,
      billSnapshot,
      isLoading,
      addCategory,
      updateCategory,
      deleteCategory,
      addProduct,
      updateProduct,
      deleteProduct,
      updateSettings,
      addToOrder,
      increaseQuantity,
      decreaseQuantity,
      confirmSale,
      clearBill,
    }),
    [
      categories,
      products,
      settings,
      salesStats,
      order,
      billSnapshot,
      isLoading,
      addCategory,
      updateCategory,
      deleteCategory,
      addProduct,
      updateProduct,
      deleteProduct,
      updateSettings,
      addToOrder,
      increaseQuantity,
      decreaseQuantity,
      confirmSale,
      clearBill,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
