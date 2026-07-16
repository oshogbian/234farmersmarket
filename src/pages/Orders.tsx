import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'
import { AuthModal } from '../components/auth/AuthModal'
import { getUserOrders } from '../services/orderService'
import { formatNaira } from '../store/useCartStore'
import type { Order } from '../types'
import { Button } from '../components/ui/Button'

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
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    )
  }

  if (!firebaseEnabled) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-display-md text-gold">My Orders</h1>
        <p className="mt-4 text-cream/60">Connect Firebase to view order history.</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-display-md text-gold">My Orders</h1>
        <p className="mt-4 text-cream/60">Sign in to view your order history.</p>
        <Button className="mt-6" onClick={() => setAuthOpen(true)}>Sign In</Button>
        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="text-display-md text-gold">My Orders</h1>
      <p className="mt-2 text-cream/50">Track your 234 Farmers Market orders.</p>

      {orders.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-cream/50">No orders yet.</p>
          <Link to="/build" className="mt-6 inline-block">
            <Button>Build Your First Box</Button>
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((order) => (
            <li key={order.id} className="rounded-2xl border border-white/10 bg-white/5 p-6">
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
                <span className="rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                  {order.status}
                </span>
              </div>
              <ul className="mt-4 space-y-1 text-sm text-cream/60">
                {order.items.map((item) => (
                  <li key={item.productId}>
                    {item.name} × {item.quantity}
                  </li>
                ))}
              </ul>
              <p className="text-price mt-4 text-lg text-gold">{formatNaira(order.subtotal)}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
