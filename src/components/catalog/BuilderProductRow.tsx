import type { Product } from '../../types'
import { formatWeight, lineTotal, productPricePerKg } from '../../lib/weight'
import { formatUsd, useCartStore } from '../../store/useCartStore'
import { WeightSelector } from '../ui/WeightSelector'

interface BuilderProductRowProps {
  product: Product
  selected?: boolean
  onSelect?: () => void
}

export function BuilderProductRow({ product, selected, onSelect }: BuilderProductRowProps) {
  const cartWeight = useCartStore((s) => s.getItemWeight(product.id))
  const setItemWeight = useCartStore((s) => s.setItemWeight)
  const inBox = cartWeight > 0
  const isActive = selected || inBox

  return (
    <article
      className={`rounded-2xl border transition-all duration-200 ${
        isActive
          ? 'border-gold/35 bg-gold/[0.04]'
          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex w-full items-center gap-4 p-4 text-left sm:gap-5 sm:p-5"
      >
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#eceae4] sm:h-24 sm:w-24">
          <img
            src={product.image}
            alt=""
            className="h-full w-full object-contain p-1.5"
          />
          {inBox && (
            <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-evergreen">
              ✓
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg text-cream sm:text-xl">{product.name}</h3>
          <p className="mt-0.5 text-xs text-cream/45">
            {formatUsd(productPricePerKg(product))}/kg · {product.weightLabel}
          </p>
          <p className="mt-2 text-price text-sm text-gold sm:text-base">
            {inBox
              ? `${formatUsd(lineTotal(product, cartWeight))} · ${formatWeight(cartWeight)}`
              : `${formatUsd(productPricePerKg(product))}/kg`}
          </p>
        </div>

        <svg
          className={`h-5 w-5 shrink-0 text-cream/30 transition ${selected ? 'rotate-180 text-gold' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {selected && (
        <div className="border-t border-white/[0.06] px-4 pb-5 pt-4 sm:px-5">
          <WeightSelector
            product={product}
            cartWeight={cartWeight}
            layout="inline"
            onCommit={(w) => (w <= 0 ? setItemWeight(product.id, 0) : setItemWeight(product.id, w))}
          />
        </div>
      )}
    </article>
  )
}
