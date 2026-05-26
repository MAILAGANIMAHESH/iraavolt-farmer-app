import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product) => set((state) => ({
    items: [...state.items, product],
  })),
  removeItem: (productId) => set((state) => ({
    items: state.items.filter(item => item.id !== productId),
  })),
  clearCart: () => set({ items: [] }),
}));

export const useProductStore = create((set) => ({
  products: [],
  loading: false,
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
}));
