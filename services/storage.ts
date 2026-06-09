import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppData, Category, Product, SalesStats, Settings } from '@/types';

const STORAGE_KEY = '@cafe_order_data';

const DEFAULT_CATEGORIES: Category[] = [
  { id: '1', name: 'Coffee', order: 0 },
  { id: '2', name: 'Milk Tea', order: 1 },
  { id: '3', name: 'Tea', order: 2 },
  { id: '4', name: 'Juice', order: 3 },
  { id: '5', name: 'Smoothie', order: 4 },
  { id: '6', name: 'Food', order: 5 },
  { id: '7', name: 'Snack', order: 6 },
  { id: '8', name: 'Other', order: 7 },
];

const DEFAULT_SETTINGS: Settings = {
  storeName: 'Quán Cà Phê',
  ownerName: '',
  storeAddress: '',
  phoneNumber: '',
  email: '',
  taxCode: '',
  openingHours: '',
  receiptHeader: '',
  receiptFooter: 'Cảm ơn quý khách!',
};

const DEFAULT_SALES_STATS: SalesStats = {
  totalItemsSold: 0,
  totalRevenue: 0,
};

const DEFAULT_DATA: AppData = {
  categories: DEFAULT_CATEGORIES,
  products: [],
  settings: DEFAULT_SETTINGS,
  salesStats: DEFAULT_SALES_STATS,
};

export async function loadData(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as AppData;
    return {
      categories: parsed.categories ?? DEFAULT_CATEGORIES,
      products: parsed.products ?? [],
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
      salesStats: { ...DEFAULT_SALES_STATS, ...parsed.salesStats },
    };
  } catch {
    return DEFAULT_DATA;
  }
}

export async function saveData(data: AppData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
