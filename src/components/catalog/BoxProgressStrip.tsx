import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import {
  formatUsd,
  MAX_WEIGHT_KG,
  MIN_BOX_WEIGHT_KG,
  useCartStore,
} from '../../store/useCartStore'

interface BoxProgressStripProps {
  showCheckout?: boolean
  compact?: boolean
}

export function BoxProgressStrip({ showCheckout = true, compact = false }: BoxProgressStripProps) {
  const totalWeight = useCartStore((s) => s.totalWeight())
  const subtotal = useCartStore((s) => s.subtotal())
  const isValid = useCartStore((s) => s.isValid())
  const isOverCapacity = useCartStore((s) => s.isOverCapacity())
  const isNearCapacity = useCartStore((s) => s.isNearCapacity())
  const weightRemaining = useCartStore((s) => s.weightRemaining())

  if (totalWeight === 0) return null

  const percent = Math.min((totalWeight / MAX_WEIGHT_KG) * 100, 100)
  const barColor = isOverCapacity ? 'bg-red-400' : isNearCapacity ? 'bg-amber-warn' : 'bg-gold'

  return (
    <div
      className={`rounded-2xl border border-white/[0.08] bg-gradient-to-r from-white/[0.05] to-white/[0.02] ${
        compact ? 'p-3' : 'p-4 md:p-5'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl text-gold">{totalWeight.toFixed(1)} kg</span>
            <span className="text-sm text-cream/40">/ {MAX_WEIGHT_KG} kg</span>
          </div>
          {!compact && (
            <p className="mt-0.5 text-xs text-cream/45">
              {isOverCapacity
                ? 'Over weight limit — reduce items'
                : weightRemaining > 0
                  ? `${weightRemaining.toFixed(1)} kg more needed (min ${MIN_BOX_WEIGHT_KG} kg)`
                  : 'Ready for checkout'}
              {' · '}
              {formatUsd(subtotal)}
            </p>
          )}
        </div>

        {showCheckout && (
          <Link to="/checkout" className="shrink-0">
            <Button
              size={compact ? 'sm' : 'md'}
              className="rounded-xl px-5"
              disabled={!isValid}
            >
              Checkout
            </Button>
          </Link>
        )}
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
