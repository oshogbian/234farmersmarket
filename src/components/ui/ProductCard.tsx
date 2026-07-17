import type { Product } from '../../types'
import { formatWeight, lineTotal, productPricePerKg } from '../../lib/weight'
import { formatUsd, useCartStore } from '../../store/useCartStore'
import { WeightSelector } from './WeightSelector'

interface ProductCardProps {
  product: Product
}

/** Compact card for home / secondary grids */
export function ProductCard({ product }: ProductCardProps) {
  const cartWeight = useCartStore((s) => s.getItemWeight(product.id))
  const setItemWeight = useCartStore((s) => s.setItemWeight)
  const inBox = cartWeight > 0

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
        inBox
          ? 'border-gold/40 bg-gold/[0.04]'
          : 'border-white/[0.08] bg-white/[0.02] hover:border-gold/25'
      }`}
    >
      <div className="relative flex h-44 items-center justify-center bg-[#eceae4] p-4">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full w-full object-contain transition group-hover:scale-105"
        />
        {inBox && (
          <span className="absolute right-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-evergreen">
            {formatWeight(cartWeight)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg text-cream">{product.name}</h3>
        <p className="mt-1 text-xs text-cream/45">
          {formatUsd(productPricePerKg(product))}/kg · {product.weightLabel}
        </p>
        <p className="text-price mt-2 text-gold">
          {inBox ? formatUsd(lineTotal(product, cartWeight)) : `${formatUsd(productPricePerKg(product))}/kg`}
        </p>
        <div className="mt-3">
          <WeightSelector
            product={product}
            cartWeight={cartWeight}
            layout="inline"
            onCommit={(w) => (w <= 0 ? setItemWeight(product.id, 0) : setItemWeight(product.id, w))}
          />
        </div>
      </div>
    </article>
  )
}
