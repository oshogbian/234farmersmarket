import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { WeightSelector } from '../ui/WeightSelector'
import { PremiumCard } from '../ui/PremiumCard'
import {
  formatUsd,
  MAX_WEIGHT_KG,
  MIN_BOX_WEIGHT_KG,
  useCartStore,
} from '../../store/useCartStore'
import { formatWeight, lineTotal } from '../../lib/weight'
import { useProductStore } from '../../store/useProductStore'

export function BoxSummary() {
  const items = useCartStore((s) => s.items)
  const setItemWeight = useCartStore((s) => s.setItemWeight)
  const removeItem = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clearCart)
  const subtotal = useCartStore((s) => s.subtotal())
  const totalLines = useCartStore((s) => s.totalLines())
  const totalWeight = useCartStore((s) => s.totalWeight())
  const isValid = useCartStore((s) => s.isValid())
  const isNearCapacity = useCartStore((s) => s.isNearCapacity())
  const isOverCapacity = useCartStore((s) => s.isOverCapacity())
  const getProduct = useProductStore((s) => s.getProduct)

  const weightPercent = Math.min((totalWeight / MAX_WEIGHT_KG) * 100, 100)

  return (
    <PremiumCard className="flex h-full flex-col p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl text-gold">Your Box</h2>
          <p className="mt-0.5 text-xs text-cream/45">
            {totalLines} product{totalLines !== 1 ? 's' : ''} · {formatWeight(totalWeight)}
          </p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-cream/45">
          <span>Box weight</span>
          <span className={isOverCapacity ? 'text-red-400' : isNearCapacity ? 'text-amber-warn' : ''}>
            {totalWeight.toFixed(1)} / {MAX_WEIGHT_KG} kg
          </span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isOverCapacity ? 'bg-red-400' : isNearCapacity ? 'bg-amber-warn' : 'bg-gold/70'
            }`}
            style={{ width: `${weightPercent}%` }}
          />
        </div>
        {totalWeight < MIN_BOX_WEIGHT_KG && (
          <p className="mt-1.5 text-xs text-cream/35">Minimum {MIN_BOX_WEIGHT_KG} kg to checkout</p>
        )}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto" aria-live="polite">
        {items.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/20">
              <svg className="h-5 w-5 text-cream/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8l-9-5-9 5 9 5 9-5z" />
              </svg>
            </div>
            <p className="mt-4 text-sm text-cream/40">Your box is empty</p>
            <p className="mt-1 text-xs text-cream/30">Set a weight and add products to get started</p>
          </div>
        ) : (
          items.map((item) => {
            const product = getProduct(item.productId)
            if (!product) return null
            return (
              <div
                key={item.productId}
                className="rounded-xl border border-white/[0.06] bg-[#071510]/60 p-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={product.image}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-lg bg-[#f5f3ef] object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-sm font-medium text-cream">{product.name}</p>
                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeItem(item.productId)}
                        className="shrink-0 rounded p-0.5 text-cream/30 transition hover:bg-white/5 hover:text-red-400"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-medium text-gold">
                      {formatUsd(lineTotal(product, item.weightKg))}
                    </p>
                    <div className="mt-2">
                      <WeightSelector
                        product={product}
                        cartWeight={item.weightKg}
                        layout="inline"
                        onCommit={(weightKg) => {
                          if (weightKg <= 0) removeItem(item.productId)
                          else setItemWeight(item.productId, weightKg)
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
        <div className="flex justify-between text-sm">
          <span className="text-cream/50">Subtotal</span>
          <span className="text-cream">{formatUsd(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-cream/50">Est. Delivery</span>
          <span className="text-cream">2 – 3 days</span>
        </div>
        <div className="flex justify-between pt-2">
          <span className="text-base text-cream">Total</span>
          <span className="text-price text-xl text-gold">{formatUsd(subtotal)}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Link to="/checkout" className="block">
          <Button className="w-full rounded-xl" disabled={!isValid}>
            Proceed to Checkout →
          </Button>
        </Link>
        <Button
          variant="ghost"
          className="w-full rounded-xl text-cream/40"
          onClick={clearCart}
          disabled={items.length === 0}
        >
          Clear box
        </Button>
      </div>

      <div className="mt-4 flex justify-center gap-4 text-[10px] uppercase tracking-wider text-cream/30">
        <span>100% Fresh</span>
        <span>Secure</span>
        <span>Fast Delivery</span>
      </div>
    </PremiumCard>
  )
}
