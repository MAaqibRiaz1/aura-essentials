// ─── Product ───
export interface Product {
  id: string;
  sku?: string;
  title: string;
  description: string;
  price: number;
  salePrice?: number;
  image: string;
  category: string;
  stock: number;
  status: 'active' | 'draft' | 'archived';
}

// ─── Cart ───
export interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Order ───
export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  email: string;
  address: string;
  items: OrderItem[];
  total: number;
  timestamp: string;
  status: 'pending' | 'confirmed' | 'shipped';
}

export interface OrderPayload {
  orderId: string;
  customerName: string;
  email: string;
  address: string;
  items: OrderItem[];
  total: number;
  timestamp: string;
}

// ─── Filters ───
export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

export interface ProductFilters {
  category: string;
  search: string;
  sort: SortOption;
}
