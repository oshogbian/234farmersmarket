import { create } from 'zustand'
import { getProducts } from '../services/productService'
import type { Product } from '../types'

interface ProductStore {
  products: Product[]
  loading: boolean
  error: string | null
  source: 'firebase' | 'mock'
  loadProducts: () => Promise<void>
  getProduct: (id: string) => Product | undefined
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  source: 'mock',

  loadProducts: async () => {
    set({ loading: true, error: null })
    try {
      const products = await getProducts()
      const hasFirebaseEnv = Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID)
      set({
        products,
        loading: false,
        source: hasFirebaseEnv && products.length > 0 ? 'firebase' : 'mock',
      })
    } catch (error) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load products',
      })
    }
  },

  getProduct: (id) => get().products.find((p) => p.id === id),
}))
