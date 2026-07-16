import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import {
  formatNaira,
  MAX_WEIGHT_KG,
  useCartStore,
} from '../../store/useCartStore'
import { useProductStore } from '../../store/useProductStore'

export function BoxSummary() {
  const items = useCartStore((s) => s.items)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = useCartStore((s) => s.subtotal())
  const totalItems = useCartStore((s) => s.totalItems())
  const totalWeight = useCartStore((s) => s.totalWeight())
  const isValid = useCartStore((s) => s.isValid())
  const isNearCapacity = useCartStore((s) => s.isNearCapacity())
  const isOverCapacity = useCartStore((s) => s.isOverCapacity())
  const getProduct = useProductStore((s) => s.getProduct)

  return (
    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gold">Your Box</h2>
        <span className="text-xs text-cream/50">{totalItems} items</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto" aria-live="polite">
        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-cream/40">
            Your box is empty. Add products to get started.
          </p>
        ) : (
          items.map((item) => {
            const product = getProduct(item.productId)
            if (!product) return null
            return (
              <div
                key={item.productId}
                className="flex items-center gap-3 rounded-lg border border-white/5 bg-evergreen/50 p-3"
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-10 w-10 rounded-lg object-contain"
                  style={{ background: `${product.color}22` }}
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium text-cream">{product.name}</p>
                  <p className="text-xs text-cream/50">{product.weightLabel}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name}`}
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-cream/50 hover:text-gold"
                  >
                    −
                  </button>
                  <span className="min-w-[1rem] text-center text-xs text-cream">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name}`}
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-cream/50 hover:text-gold"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gold">
                    {formatNaira(product.price * item.quantity)}
                  </p>
                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeItem(item.productId)}
                    className="text-xs text-cream/30 hover:text-red-400"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-cream/50">Subtotal</span>
          <span className="text-cream">{formatNaira(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-cream/50">Est. Delivery</span>
          <span className="text-cream">2 – 3 days</span>
        </div>
        <div
          className={`flex justify-between text-sm ${
            isOverCapacity ? 'text-red-400' : isNearCapacity ? 'text-amber-warn' : 'text-cream/50'
          }`}
        >
          <span>Weight</span>
          <span>
            {totalWeight.toFixed(1)} / {MAX_WEIGHT_KG} kg
          </span>
        </div>
        <div className="flex justify-between pt-2">
          <span className="text-base text-cream">Total</span>
          <span className="text-price text-xl text-gold">{formatNaira(subtotal)}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Link to="/checkout" className="block">
          <Button className="w-full" disabled={!isValid}>
            Proceed to Checkout →
          </Button>
        </Link>
        <Button variant="ghost" className="w-full" onClick={clearCart} disabled={items.length === 0}>
          🗑 Clear Box
        </Button>
      </div>

      <div className="mt-4 flex justify-center gap-4 text-label text-cream/30">
        <span>100% Fresh</span>
        <span>Secure Payment</span>
        <span>Fast Delivery</span>
      </div>
    </div>
  )
}
