import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'
import { AuthModal } from '../components/auth/AuthModal'
import { getUserOrders } from '../services/orderService'
import { formatUsd } from '../store/useCartStore'
import { formatWeight } from '../lib/weight'
import type { Order } from '../types'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { PremiumCard } from '../components/ui/PremiumCard'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { PageCta } from '../components/ui/PageCta'

const statusColors: Record<string, string> = {
  pending: 'bg-leaf/10 text-leaf border-leaf/25',
  confirmed: 'bg-leaf/10 text-leaf border-leaf/25',
  shipped: 'bg-blue-500/10 text-blue-300 border-blue-400/25',
  delivered: 'bg-leaf/10 text-leaf border-leaf/25',
  cancelled: 'bg-red-500/10 text-red-300 border-red-400/25',
}

const statusLabels: Record<string, string> = {
  pending: 'Confirmed',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

const statusHints: Record<string, string> = {
  pending: 'We received your order and will dispatch within 2–3 business days.',
  confirmed: 'We received your order and will dispatch within 2–3 business days.',
  shipped: 'Your box is on its way.',
  delivered: 'Delivered — enjoy your staples.',
  cancelled: 'This order was cancelled.',
}

function OrderStatusBadge({ status }: { status: string }) {
  const colors = statusColors[status] ?? 'bg-white/5 text-cream/60 border-white/10'
  const label = statusLabels[status] ?? status
  return (
    <span className={`rounded-full border px-3 py-1 text-label ${colors}`}>
      {label}
    </span>
  )
}

export function Orders() {
  const { user, loading: authLoading, firebaseEnabled } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }

    getUserOrders(user.uid)
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [user])

  if (authLoading || loading) {
    return (
      <div className="relative bg-[#071510]">
        <LoadingSpinner label="Loading orders…" />
      </div>
    )
  }

  if (!firebaseEnabled) {
    return (
      <div className="relative bg-[#071510]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="mx-auto max-w-lg px-5 py-20 text-center sm:px-6">
          <PageHeader title="My Orders" lead="Connect Firebase to view order history." />
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="relative bg-[#071510]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="mx-auto max-w-lg px-5 py-20 text-center sm:px-6">
          <PageHeader title="My Orders" lead="Sign in to view your order history and track deliveries." />
          <Button className="mt-8 rounded-xl" size="lg" onClick={() => setAuthOpen(true)}>
            Sign In
          </Button>
          <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
        </div>
      </div>
    )
  }

  return (
    <div className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-6 md:py-20">
        <PageHeader
          label="Account"
          title="My Orders"
          lead="Track your 234 Farmers Market orders and delivery status."
          align="left"
        />

        {orders.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              title="No orders yet"
              description="Build your first custom box and we'll keep your order history here."
              icon={
                <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              }
              action={
                <Link to="/build">
                  <Button size="lg" className="rounded-xl">Build Your First Box</Button>
                </Link>
              }
            />
          </div>
        ) : (
          <ul className="mt-10 space-y-4">
            {orders.map((order) => (
              <li key={order.id}>
                <PremiumCard className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-sm text-gold">#{order.id.slice(0, 8)}</p>
                      <p className="mt-1 text-xs text-cream/40">
                        {order.createdAt.toLocaleDateString('en-NG', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>

                  {statusHints[order.status] && (
                    <p className="mt-3 text-body-sm text-leaf/80">{statusHints[order.status]}</p>
                  )}

                  <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4">
                    {order.items.map((item) => (
                      <li key={item.productId} className="flex justify-between text-sm">
                        <span className="text-cream/70">{item.name}</span>
                        <span className="text-cream/45">{formatWeight(item.weightKg)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-cream/40">{formatWeight(order.totalWeight)} total</span>
                    <span className="text-price text-lg text-gold">{formatUsd(order.subtotal)}</span>
                  </div>
                </PremiumCard>
              </li>
            ))}
          </ul>
        )}

        {orders.length > 0 && (
          <PageCta
            title="Need more staples?"
            buttonLabel="Build another box"
            buttonTo="/build"
            secondaryLabel="Browse shop"
            secondaryTo="/shop"
          />
        )}
      </div>
    </div>
  )
}
