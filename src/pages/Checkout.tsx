import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { useAuth } from '../context/AuthProvider'
import { AuthModal } from '../components/auth/AuthModal'
import { createOrder } from '../services/orderService'
import { formatNaira, useCartStore } from '../store/useCartStore'
import { useProductStore } from '../store/useProductStore'
import type { OrderItem, ShippingAddress } from '../types'

const emptyAddress: ShippingAddress = {
  fullName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  state: '',
  country: '',
  postalCode: '',
}

export function Checkout() {
  const { user, firebaseEnabled } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)
  const [shipping, setShipping] = useState<ShippingAddress>(emptyAddress)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [orderId, setOrderId] = useState<string | null>(null)

  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.subtotal())
  const totalWeight = useCartStore((s) => s.totalWeight())
  const totalItems = useCartStore((s) => s.totalItems())
  const isValid = useCartStore((s) => s.isValid())
  const clearCart = useCartStore((s) => s.clearCart)
  const getProduct = useProductStore((s) => s.getProduct)

  useEffect(() => {
    if (user?.email) {
      setShipping((prev) => ({ ...prev, email: user.email ?? prev.email }))
    }
  }, [user])

  if (!isValid && !orderId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center md:px-6">
        <h1 className="text-display-md text-gold">Checkout</h1>
        <p className="mt-4 text-cream/60">
          Your box needs at least 5 items and must be within the weight limit before checkout.
        </p>
        <Link to="/build" className="mt-8 inline-block">
          <Button>← Back to Builder</Button>
        </Link>
      </div>
    )
  }

  if (orderId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center md:px-6">
        <div className="rounded-2xl border border-leaf/30 bg-leaf/10 p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/20 text-3xl">
            ✓
          </div>
          <h1 className="mt-6 text-display-md text-gold">Order Placed!</h1>
          <p className="mt-4 text-cream/60">
            Your order <span className="font-mono text-gold">#{orderId.slice(0, 8)}</span> has been
            submitted. We&apos;ll confirm and dispatch within 2–3 business days.
          </p>
          <p className="mt-2 text-sm text-cream/40">{formatNaira(subtotal)} · {totalItems} items</p>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/orders">
              <Button className="w-full">View My Orders</Button>
            </Link>
            <Link to="/">
              <Button className="w-full" variant="ghost">
                Return Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!firebaseEnabled) {
      setError('Firebase is not configured. Add your credentials to .env to place orders.')
      return
    }

    if (!user) {
      setAuthOpen(true)
      return
    }

    const orderItems: OrderItem[] = items
      .map((item) => {
        const product = getProduct(item.productId)
        if (!product) return null
        return {
          productId: item.productId,
          name: product.name,
          quantity: item.quantity,
          unitPrice: product.price,
          weightKg: product.weightKg,
        }
      })
      .filter((i): i is OrderItem => i !== null)

    setSubmitting(true)
    try {
      const id = await createOrder(user.uid, {
        items: orderItems,
        subtotal,
        totalWeight,
        shipping,
      })
      clearCart()
      setOrderId(id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order')
    } finally {
      setSubmitting(false)
    }
  }

  function updateField(field: keyof ShippingAddress, value: string) {
    setShipping((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:px-6">
      <h1 className="text-display-md text-gold">Checkout</h1>
      <p className="mt-2 text-cream/50">Enter shipping details to complete your order.</p>

      {!user && firebaseEnabled && (
        <div className="mt-4 rounded-xl border border-gold/20 bg-gold/5 p-4 text-sm text-cream/70">
          <button type="button" onClick={() => setAuthOpen(true)} className="text-gold hover:underline">
            Sign in
          </button>{' '}
          or create an account to place your order.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <fieldset className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
          <legend className="px-2 text-base font-semibold text-gold">Shipping Address</legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Full Name</label>
              <input id="fullName" required value={shipping.fullName} onChange={(e) => updateField('fullName', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="checkout-email" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Email</label>
              <input id="checkout-email" type="email" required value={shipping.email} onChange={(e) => updateField('email', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Phone</label>
              <input id="phone" type="tel" required value={shipping.phone} onChange={(e) => updateField('phone', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="addressLine1" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Address</label>
              <input id="addressLine1" required value={shipping.addressLine1} onChange={(e) => updateField('addressLine1', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="addressLine2" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Address Line 2 (optional)</label>
              <input id="addressLine2" value={shipping.addressLine2 ?? ''} onChange={(e) => updateField('addressLine2', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="city" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">City</label>
              <input id="city" required value={shipping.city} onChange={(e) => updateField('city', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="state" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">State / Province</label>
              <input id="state" required value={shipping.state} onChange={(e) => updateField('state', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="country" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Country</label>
              <input id="country" required value={shipping.country} onChange={(e) => updateField('country', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="postalCode" className="mb-1 block text-xs uppercase tracking-wider text-cream/50">Postal Code</label>
              <input id="postalCode" required value={shipping.postalCode} onChange={(e) => updateField('postalCode', e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evergreen px-4 py-2.5 text-sm text-cream focus:border-gold/40 focus:outline-none" />
            </div>
          </div>
        </fieldset>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-base font-semibold text-gold">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-cream/50">Items</span><span>{totalItems}</span></div>
            <div className="flex justify-between"><span className="text-cream/50">Weight</span><span>{totalWeight.toFixed(1)} kg</span></div>
            <div className="flex justify-between border-t border-white/10 pt-2">
              <span className="text-base text-cream">Total</span>
              <span className="text-price text-xl text-gold">{formatNaira(subtotal)}</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-cream/40">Payment (Paystack/Stripe) will be added in a future update. Orders are saved as pending.</p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">{error}</p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" className="flex-1" disabled={submitting}>
            {submitting ? 'Placing Order…' : 'Place Order'}
          </Button>
          <Link to="/build" className="flex-1">
            <Button type="button" variant="secondary" className="w-full">← Back to Box</Button>
          </Link>
        </div>
      </form>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}
