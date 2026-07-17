import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, where } from 'firebase/firestore'
import { getFirebaseDb, isFirebaseConfigured } from '../lib/firebase'
import type { CreateOrderInput, Order, OrderItem } from '../types'

function docToOrder(id: string, data: Record<string, unknown>): Order {
  const createdAt = data.createdAt as { toDate?: () => Date } | undefined
  return {
    id,
    userId: String(data.userId ?? ''),
    items: (data.items as OrderItem[]) ?? [],
    subtotal: Number(data.subtotal ?? 0),
    totalWeight: Number(data.totalWeight ?? 0),
    shipping: data.shipping as Order['shipping'],
    status: (data.status as Order['status']) ?? 'pending',
    createdAt: createdAt?.toDate?.() ?? new Date(),
  }
}

export async function createOrder(userId: string, input: CreateOrderInput): Promise<string> {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured')
  }

  const docRef = await addDoc(collection(getFirebaseDb(), 'orders'), {
    userId,
    items: input.items,
    subtotal: input.subtotal,
    totalWeight: input.totalWeight,
    shipping: input.shipping,
    status: 'confirmed',
    createdAt: serverTimestamp(),
  })

  return docRef.id
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  if (!isFirebaseConfigured()) {
    return []
  }

  const q = query(
    collection(getFirebaseDb(), 'orders'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => docToOrder(d.id, d.data()))
}
