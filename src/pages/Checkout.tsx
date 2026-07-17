import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { PremiumCard } from '../components/ui/PremiumCard'
import { useAuth } from '../context/AuthProvider'
import { AuthModal } from '../components/auth/AuthModal'
import { createOrder } from '../services/orderService'
import { sendOrderNotificationEmail } from '../services/orderNotificationService'
import { formatUsd, MIN_BOX_WEIGHT_KG, MAX_WEIGHT_KG, useCartStore } from '../store/useCartStore'
import { useProductStore } from '../store/useProductStore'
import { formatWeight, lineTotal, productPricePerKg } from '../lib/weight'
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

const inputClass =
  'w-full rounded-xl border border-white/[0.08] bg-[#071510] px-4 py-2.5 text-sm text-cream transition focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20'

const labelClass = 'mb-1.5 block text-label text-cream/45'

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
  const totalLines = useCartStore((s) => s.totalLines())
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
      <div className="relative bg-[#071510]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="mx-auto max-w-lg px-5 py-20 text-center sm:px-6">
          <PageHeader
            title="Checkout"
            lead={`Your box needs at least ${MIN_BOX_WEIGHT_KG} kg and must be within the ${MAX_WEIGHT_KG} kg limit before checkout.`}
          />
          <Link to="/build" className="mt-10 inline-block">
            <Button size="lg" className="rounded-xl">← Back to Builder</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (orderId) {
    return (
      <div className="relative bg-[#071510]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="mx-auto max-w-lg px-5 py-20 sm:px-6">
          <PremiumCard className="border-leaf/25 bg-gradient-to-b from-leaf/10 to-transparent p-10 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-leaf/40 bg-leaf/20">
              <svg className="h-8 w-8 text-leaf" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-6 font-display text-3xl text-gold">Order Confirmed!</h1>
            <p className="mt-4 text-body text-cream/60">
              Your order{' '}
              <span className="font-mono text-gold">#{orderId.slice(0, 8)}</span>{' '}
              is confirmed. We&apos;ll dispatch within 2–3 business days.
            </p>
            <p className="mt-3 text-sm text-cream/50">
              Track status anytime under{' '}
              <span className="text-cream/70">Account → My Orders</span>.
            </p>
            <p className="mt-2 text-sm text-cream/40">
              {formatUsd(subtotal)} · {formatWeight(totalWeight)}
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link to="/orders">
                <Button className="w-full rounded-xl">View My Orders</Button>
              </Link>
              <Link to="/">
                <Button className="w-full rounded-xl" variant="ghost">
                  Return Home
                </Button>
              </Link>
            </div>
          </PremiumCard>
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
          weightKg: item.weightKg,
          pricePerKg: productPricePerKg(product),
          lineTotal: lineTotal(product, item.weightKg),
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

      // Notify store owner (free via Web3Forms — order still succeeds if email fails)
      try {
        await sendOrderNotificationEmail(id, {
          items: orderItems,
          subtotal,
          totalWeight,
          shipping,
        })
      } catch (emailErr) {
        console.error('[Orders] Email notification failed:', emailErr)
      }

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

  const orderLineItems = items
    .map((item) => {
      const product = getProduct(item.productId)
      if (!product) return null
      return { product, weightKg: item.weightKg }
    })
    .filter((i): i is { product: NonNullable<ReturnType<typeof getProduct>>; weightKg: number } => i !== null)

  return (
    <div className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 md:py-20">
        <PageHeader
          label="Almost there"
          title="Checkout"
          lead="Enter your shipping details to complete your order."
          align="left"
          className="mb-10"
        />

        {!user && firebaseEnabled && (
          <PremiumCard className="mb-8 border-gold/20 bg-gold/[0.04] p-4 text-sm text-cream/70">
            <button type="button" onClick={() => setAuthOpen(true)} className="font-medium text-gold hover:underline">
              Sign in
            </button>{' '}
            or create an account to place your order and track delivery.
          </PremiumCard>
        )}

        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          <fieldset className="space-y-4">
            <PremiumCard className="p-6 md:p-8">
              <legend className="font-display text-xl text-gold">Shipping Address</legend>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className={labelClass}>Full Name</label>
                  <input id="fullName" required value={shipping.fullName} onChange={(e) => updateField('fullName', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="checkout-email" className={labelClass}>Email</label>
                  <input id="checkout-email" type="email" required value={shipping.email} onChange={(e) => updateField('email', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Phone</label>
                  <input id="phone" type="tel" required value={shipping.phone} onChange={(e) => updateField('phone', e.target.value)} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine1" className={labelClass}>Address</label>
                  <input id="addressLine1" required value={shipping.addressLine1} onChange={(e) => updateField('addressLine1', e.target.value)} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="addressLine2" className={labelClass}>Address Line 2 (optional)</label>
                  <input id="addressLine2" value={shipping.addressLine2 ?? ''} onChange={(e) => updateField('addressLine2', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="city" className={labelClass}>City</label>
                  <input id="city" required value={shipping.city} onChange={(e) => updateField('city', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="state" className={labelClass}>State / Province</label>
                  <input id="state" required value={shipping.state} onChange={(e) => updateField('state', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="country" className={labelClass}>Country</label>
                  <input id="country" required value={shipping.country} onChange={(e) => updateField('country', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label htmlFor="postalCode" className={labelClass}>Postal Code</label>
                  <input id="postalCode" required value={shipping.postalCode} onChange={(e) => updateField('postalCode', e.target.value)} className={inputClass} />
                </div>
              </div>
            </PremiumCard>

            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row lg:hidden">
              <Button type="submit" className="flex-1 rounded-xl" disabled={submitting}>
                {submitting ? 'Placing Order…' : 'Place Order'}
              </Button>
              <Link to="/build" className="flex-1">
                <Button type="button" variant="secondary" className="w-full rounded-xl">← Back to Box</Button>
              </Link>
            </div>
          </fieldset>

          <div className="lg:sticky lg:top-24">
            <PremiumCard className="p-6">
              <h2 className="font-display text-xl text-gold">Order Summary</h2>

              <ul className="mt-5 space-y-3 border-b border-white/[0.06] pb-5">
                {orderLineItems.map(({ product, weightKg }) => (
                  <li key={product.id} className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-lg bg-[#f5f3ef] object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-cream">{product.name}</p>
                      <p className="text-xs text-cream/45">{formatWeight(weightKg)}</p>
                    </div>
                    <span className="text-sm text-gold">{formatUsd(lineTotal(product, weightKg))}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-cream/50">Products</span>
                  <span className="text-cream">{totalLines}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/50">Weight</span>
                  <span className="text-cream">{totalWeight.toFixed(1)} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream/50">Est. Delivery</span>
                  <span className="text-cream">2 – 3 days</span>
                </div>
                <div className="flex justify-between border-t border-white/[0.06] pt-3">
                  <span className="text-base text-cream">Total</span>
                  <span className="text-price text-xl text-gold">{formatUsd(subtotal)}</span>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-cream/40">
                Payment (Paystack/Stripe) coming soon. Orders are saved as pending until payment is enabled.
              </p>

              <div className="mt-5 hidden flex-col gap-3 lg:flex">
                <Button type="submit" className="w-full rounded-xl" disabled={submitting}>
                  {submitting ? 'Placing Order…' : 'Place Order'}
                </Button>
                <Link to="/build">
                  <Button type="button" variant="secondary" className="w-full rounded-xl">← Back to Box</Button>
                </Link>
              </div>

              <div className="mt-5 flex justify-center gap-4 text-[10px] uppercase tracking-wider text-cream/30">
                <span>100% Fresh</span>
                <span>Secure</span>
                <span>Fast Delivery</span>
              </div>
            </PremiumCard>
          </div>
        </form>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}
