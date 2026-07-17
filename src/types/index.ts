export type ProductCategory =
  | 'all'
  | 'proteins'
  | 'staples'
  | 'oils'
  | 'spices'
  | 'snacks'

export interface Product {
  id: string
  name: string
  category: Exclude<ProductCategory, 'all'>
  /** USD per kg — primary pricing unit for cart calculations */
  pricePerKg: number
  /** Reference pack price in USD (pricePerKg × weightKg) */
  price: number
  weightKg: number
  weightLabel: string
  description: string
  image: string
  color: string
}

export interface CartItem {
  productId: string
  weightKg: number
}

export interface Category {
  id: ProductCategory
  label: string
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  productId: string
  name: string
  weightKg: number
  pricePerKg: number
  lineTotal: number
}

export interface ShippingAddress {
  fullName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  country: string
  postalCode: string
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  subtotal: number
  totalWeight: number
  shipping: ShippingAddress
  status: OrderStatus
  createdAt: Date
}

export interface CreateOrderInput {
  items: OrderItem[]
  subtotal: number
  totalWeight: number
  shipping: ShippingAddress
}
