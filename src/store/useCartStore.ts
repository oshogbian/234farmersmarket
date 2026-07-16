import { create } from 'zustand'
import { useProductStore } from './useProductStore'
import type { CartItem } from '../types'

export const MIN_ITEMS = 5
export const MAX_WEIGHT_KG = 20

interface CartStore {
  items: CartItem[]
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getItemQuantity: (productId: string) => number
  totalItems: () => number
  totalWeight: () => number
  subtotal: () => number
  itemsRemaining: () => number
  isValid: () => boolean
  isNearCapacity: () => boolean
  isOverCapacity: () => boolean
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (productId) => {
    const product = useProductStore.getState().getProduct(productId)
    if (!product) return

    set((state) => {
      const existing = state.items.find((i) => i.productId === productId)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i,
          ),
        }
      }
      return { items: [...state.items, { productId, quantity: 1 }] }
    })
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    }))
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId)
      return
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.productId === productId ? { ...i, quantity } : i,
      ),
    }))
  },

  clearCart: () => set({ items: [] }),

  getItemQuantity: (productId) => {
    return get().items.find((i) => i.productId === productId)?.quantity ?? 0
  },

  totalItems: () => {
    return get().items.reduce((sum, i) => sum + i.quantity, 0)
  },

  totalWeight: () => {
    const getProduct = useProductStore.getState().getProduct
    return get().items.reduce((sum, item) => {
      const product = getProduct(item.productId)
      return sum + (product?.weightKg ?? 0) * item.quantity
    }, 0)
  },

  subtotal: () => {
    const getProduct = useProductStore.getState().getProduct
    return get().items.reduce((sum, item) => {
      const product = getProduct(item.productId)
      return sum + (product?.price ?? 0) * item.quantity
    }, 0)
  },

  itemsRemaining: () => {
    return Math.max(0, MIN_ITEMS - get().totalItems())
  },

  isValid: () => {
    const state = get()
    return state.totalItems() >= MIN_ITEMS && !state.isOverCapacity()
  },

  isNearCapacity: () => {
    const weight = get().totalWeight()
    return weight >= MAX_WEIGHT_KG * 0.8 && weight <= MAX_WEIGHT_KG
  },

  isOverCapacity: () => {
    return get().totalWeight() > MAX_WEIGHT_KG
  },
}))

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`
}
