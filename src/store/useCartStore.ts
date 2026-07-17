import { create } from 'zustand'
import { useProductStore } from './useProductStore'
import {
  clampWeight,
  lineTotal,
  MAX_WEIGHT_KG,
  MIN_BOX_WEIGHT_KG,
  productMinKg,
  WEIGHT_STEP,
} from '../lib/weight'
import type { CartItem } from '../types'

/** @deprecated Use MIN_BOX_WEIGHT_KG — kept for FAQ imports */
export const MIN_ITEMS = MIN_BOX_WEIGHT_KG
export { MAX_WEIGHT_KG, MIN_BOX_WEIGHT_KG, WEIGHT_STEP }

interface CartStore {
  items: CartItem[]
  setItemWeight: (productId: string, weightKg: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  getItemWeight: (productId: string) => number
  totalLines: () => number
  totalWeight: () => number
  subtotal: () => number
  weightRemaining: () => number
  isValid: () => boolean
  isNearCapacity: () => boolean
  isOverCapacity: () => boolean
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  setItemWeight: (productId, weightKg) => {
    const product = useProductStore.getState().getProduct(productId)
    if (!product) return

    const min = productMinKg(product)
    const normalized = clampWeight(weightKg, min)

    if (normalized <= 0) {
      get().removeItem(productId)
      return
    }

    set((state) => {
      const existing = state.items.find((i) => i.productId === productId)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.productId === productId ? { ...i, weightKg: normalized } : i,
          ),
        }
      }
      return { items: [...state.items, { productId, weightKg: normalized }] }
    })
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((i) => i.productId !== productId),
    }))
  },

  clearCart: () => set({ items: [] }),

  getItemWeight: (productId) => {
    return get().items.find((i) => i.productId === productId)?.weightKg ?? 0
  },

  totalLines: () => get().items.length,

  totalWeight: () => {
    return get().items.reduce((sum, item) => sum + item.weightKg, 0)
  },

  subtotal: () => {
    const getProduct = useProductStore.getState().getProduct
    return get().items.reduce((sum, item) => {
      const product = getProduct(item.productId)
      if (!product) return sum
      return sum + lineTotal(product, item.weightKg)
    }, 0)
  },

  weightRemaining: () => {
    return Math.max(0, MIN_BOX_WEIGHT_KG - get().totalWeight())
  },

  isValid: () => {
    const state = get()
    return state.totalWeight() >= MIN_BOX_WEIGHT_KG && !state.isOverCapacity()
  },

  isNearCapacity: () => {
    const weight = get().totalWeight()
    return weight >= MAX_WEIGHT_KG * 0.8 && weight <= MAX_WEIGHT_KG
  },

  isOverCapacity: () => {
    return get().totalWeight() > MAX_WEIGHT_KG
  },
}))

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
