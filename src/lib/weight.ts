import type { Product } from '../types'

export const WEIGHT_STEP = 0.5
export const MIN_BOX_WEIGHT_KG = 5
export const MAX_WEIGHT_KG = 20

export function productMinKg(_product: Product): number {
  return WEIGHT_STEP
}

export function clampWeight(kg: number, min = WEIGHT_STEP): number {
  if (Number.isNaN(kg) || kg <= 0) return 0
  const rounded = Math.round(kg / WEIGHT_STEP) * WEIGHT_STEP
  return rounded < min ? min : rounded
}

export function formatWeight(kg: number): string {
  if (kg <= 0) return '0 kg'
  if (kg < 1) return `${Math.round(kg * 1000)} g`
  return `${kg % 1 === 0 ? kg.toFixed(0) : kg.toFixed(1)} kg`
}

export function productPricePerKg(product: Product): number {
  return product.pricePerKg
}

export function lineTotal(product: Product, weightKg: number): number {
  return productPricePerKg(product) * weightKg
}

export function packagesForWeight(product: Product, weightKg: number): number {
  if (weightKg <= 0) return 0
  return Math.min(8, Math.max(1, Math.ceil(weightKg / product.weightKg)))
}
