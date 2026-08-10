import { create } from 'zustand';
import type { Product, CartItem, Order, ProductFilters, SortOption } from './types';

// ─── Sample Products ───
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    sku: 'NBL-PRO-01',
    title: 'Nebula Pro Headphones',
    description: 'Wireless noise-cancelling headphones with spatial audio and 40-hour battery life.',
    price: 349.99,
    image: '/products/headphones.jpg',
    category: 'Audio',
    stock: 24,
    status: 'active'
  },
  {
    id: 'p2',
    sku: 'QMK-02',
    title: 'Quantum Mechanical Keyboard',
    description: 'Hot-swappable mechanical keyboard with per-key RGB and aluminum frame.',
    price: 189.99,
    image: '/products/keyboard.jpg',
    category: 'Peripherals',
    stock: 42,
    status: 'active'
  },
  {
    id: 'p3',
    sku: 'ECL-U32-03',
    title: 'Eclipse Ultra Monitor',
    description: '32" 4K OLED monitor with 0.1ms response time and 240Hz refresh rate.',
    price: 1299.99,
    image: '/products/monitor.jpg',
    category: 'Displays',
    stock: 8,
    status: 'active'
  },
  {
    id: 'p4',
    sku: 'PH-M-04',
    title: 'Phantom Gaming Mouse',
    description: 'Ultra-lightweight wireless gaming mouse with 8K polling rate and glass skates.',
    price: 129.99,
    image: '/products/mouse.jpg',
    category: 'Peripherals',
    stock: 56,
    status: 'active'
  },
  {
    id: 'p5',
    sku: 'AET-L-05',
    title: 'Aether Desk Lamp',
    description: 'Smart ambient desk lamp with 16M colors, circadian rhythm sync, and voice control.',
    price: 79.99,
    image: '/products/lamp.jpg',
    category: 'Lifestyle',
    stock: 33,
    status: 'active'
  },
  {
    id: 'p6',
    sku: 'VOID-S-06',
    title: 'Void Portable Speaker',
    description: 'Bluetooth 5.4 portable speaker with 360° sound and IP68 waterproof rating.',
    price: 149.99,
    image: '/products/speaker.jpg',
    category: 'Audio',
    stock: 19,
    status: 'active'
  },
  {
    id: 'p7',
    sku: 'PR-W-07',
    title: 'Prism Webcam 4K',
    description: 'AI-powered 4K webcam with auto-framing, noise reduction, and studio lighting.',
    price: 199.99,
    image: '/products/webcam.jpg',
    category: 'Peripherals',
    stock: 27,
    status: 'active'
  },
  {
    id: 'p8',
    sku: 'ZEN-D-08',
    title: 'Zenith Standing Desk',
    description: 'Electric standing desk with memory presets, cable management, and bamboo top.',
    price: 699.99,
    image: '/products/desk.jpg',
    category: 'Lifestyle',
    stock: 11,
    status: 'active'
  },
];

// ─── Store Interface ───
interface StoreState {
  // Products
  products: Product[];
  filters: ProductFilters;
  setFilter: (key: keyof ProductFilters, value: string) => void;
  getFilteredProducts: () => Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  deleteProducts: (ids: string[]) => void;
  updateProductsStatus: (ids: string[], status: 'active' | 'draft' | 'archived') => void;
  updateProductsCategory: (ids: string[], category: string) => void;
  updateProductsPrice: (ids: string[], percentage: number) => void;

  // Cart
  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: 'pending' | 'confirmed' | 'shipped') => void;

  // Admin
  isAdminAuth: boolean;
  authenticateAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
}

// ─── Helper: Sort & Filter ───
function applyFilters(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];

  // Category filter
  if (filters.category && filters.category !== 'All') {
    result = result.filter((p) => p.category === filters.category);
  }

  // Search filter
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  // Sort
  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }

  return result;
}

// ─── Zustand Store ───
export const useStore = create<StoreState>((set, get) => ({
  // ── Products ──
  products: SAMPLE_PRODUCTS,
  filters: { category: 'All', search: '', sort: 'default' as SortOption },

  setFilter: (key, value) =>
    set((s) => ({ filters: { ...s.filters, [key]: value } })),

  getFilteredProducts: () => applyFilters(get().products, get().filters),

  addProduct: (product) =>
    set((s) => ({ products: [...s.products, product] })),

  updateProduct: (id, updates) =>
    set((s) => ({
      products: s.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    })),

  deleteProduct: (id) =>
    set((s) => ({
      products: s.products.filter((p) => p.id !== id),
    })),
    
  deleteProducts: (ids) =>
    set((s) => ({
      products: s.products.filter((p) => !ids.includes(p.id))
    })),
    
  updateProductsStatus: (ids, status) => 
    set((s) => ({
      products: s.products.map(p => ids.includes(p.id) ? { ...p, status } : p)
    })),
    
  updateProductsCategory: (ids, category) => 
    set((s) => ({
      products: s.products.map(p => ids.includes(p.id) ? { ...p, category } : p)
    })),
    
  updateProductsPrice: (ids, percentage) => 
    set((s) => ({
      products: s.products.map(p => ids.includes(p.id) ? { ...p, price: p.price * (1 + percentage/100) } : p)
    })),

  // ── Cart ──
  cart: [],
  cartOpen: false,
  setCartOpen: (open) => set({ cartOpen: open }),

  addToCart: (product) =>
    set((s) => {
      const existing = s.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: s.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...s.cart, { product, quantity: 1 }] };
    }),

  removeFromCart: (productId) =>
    set((s) => ({
      cart: s.cart.filter((item) => item.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((s) => {
      if (quantity <= 0) {
        return { cart: s.cart.filter((item) => item.product.id !== productId) };
      }
      return {
        cart: s.cart.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        ),
      };
    }),

  clearCart: () => set({ cart: [] }),

  getCartTotal: () =>
    get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

  getCartCount: () =>
    get().cart.reduce((sum, item) => sum + item.quantity, 0),

  // ── Orders ──
  orders: [],
  addOrder: (order) =>
    set((s) => ({ orders: [order, ...s.orders] })),
  updateOrderStatus: (orderId, status) =>
    set((s) => ({
      orders: s.orders.map((o) =>
        o.orderId === orderId ? { ...o, status } : o
      ),
    })),

  // ── Admin ──
  isAdminAuth: sessionStorage.getItem('ambient_admin') === 'true',

  authenticateAdmin: (passcode) => {
    const expected = localStorage.getItem('adminPassword') || import.meta.env.VITE_ADMIN_PASSCODE || 'admin123';
    if (passcode === expected) {
      sessionStorage.setItem('ambient_admin', 'true');
      set({ isAdminAuth: true });
      return true;
    }
    return false;
  },

  logoutAdmin: () => {
    sessionStorage.removeItem('ambient_admin');
    set({ isAdminAuth: false });
  },
}));
