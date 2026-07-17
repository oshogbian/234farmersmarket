import { collection, doc, getDoc, getDocs } from 'firebase/firestore'
import { getFirebaseDb, isFirebaseConfigured } from '../lib/firebase'
import { productsMock } from '../data/products.mock'
import type { Product } from '../types'

function docToProduct(id: string, data: Record<string, unknown>): Product {
  const weightKg = Number(data.weightKg ?? 0)
  const price = Number(data.price ?? 0)
  const pricePerKg =
    Number(data.pricePerKg ?? 0) || (weightKg > 0 ? price / weightKg : 0)

  return {
    id,
    name: String(data.name ?? ''),
    category: data.category as Product['category'],
    pricePerKg,
    price: price || Math.round(pricePerKg * weightKg * 100) / 100,
    weightKg,
    weightLabel: String(data.weightLabel ?? ''),
    description: String(data.description ?? ''),
    image: String(data.image ?? ''),
    color: String(data.color ?? '#8B6914'),
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!isFirebaseConfigured()) {
    return productsMock
  }

  try {
    const snapshot = await getDocs(collection(getFirebaseDb(), 'products'))
    if (snapshot.empty) {
      console.warn('[Firebase] products collection empty — using local mock data')
      return productsMock
    }
    return snapshot.docs.map((d) => docToProduct(d.id, d.data()))
  } catch (error) {
    console.error('[Firebase] Failed to fetch products:', error)
    return productsMock
  }
}

export async function getProductById(id: string): Promise<Product | undefined> {
  if (!isFirebaseConfigured()) {
    return productsMock.find((p) => p.id === id)
  }

  try {
    const snapshot = await getDoc(doc(getFirebaseDb(), 'products', id))
    if (!snapshot.exists()) return undefined
    return docToProduct(snapshot.id, snapshot.data())
  } catch (error) {
    console.error('[Firebase] Failed to fetch product:', error)
    return productsMock.find((p) => p.id === id)
  }
}
