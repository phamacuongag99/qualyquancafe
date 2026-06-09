export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  imageUri?: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Settings {
  storeName: string;
  ownerName: string;
  storeAddress: string;
  phoneNumber: string;
  email: string;
  taxCode: string;
  openingHours: string;
  receiptHeader: string;
  receiptFooter: string;
}

export interface SalesStats {
  totalItemsSold: number;
  totalRevenue: number;
}

export interface AppData {
  categories: Category[];
  products: Product[];
  settings: Settings;
  salesStats: SalesStats;
}
