import type { Product } from '../../types'
import { formatWeight, lineTotal, productPricePerKg } from '../../lib/weight'
import { formatUsd, useCartStore } from '../../store/useCartStore'
import { WeightSelector } from '../ui/WeightSelector'

const categoryLabels: Record<Product['category'], string> = {
  proteins: 'Protein',
  staples: 'Staple',
  spices: 'Spice',
  oils: 'Oil',
  snacks: 'Snack',
}

interface ShopProductCardProps {
  product: Product
}

export function ShopProductCard({ product }: ShopProductCardProps) {
  const cartWeight = useCartStore((s) => s.getItemWeight(product.id))
  const setItemWeight = useCartStore((s) => s.setItemWeight)
  const inBox = cartWeight > 0

  return (
    <article
      className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
        inBox
          ? 'border-gold/40 bg-gradient-to-br from-gold/[0.07] via-transparent to-transparent shadow-lg shadow-gold/5'
          : 'border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-transparent hover:border-gold/25'
      }`}
    >
      <div className="grid md:grid-cols-[minmax(220px,32%)_1fr]">
        <div className="relative flex items-center justify-center bg-[#eceae4] p-6 md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(255,255,255,0.5),_transparent_70%)]" />
          <img
            src={product.image}
            alt={product.name}
            className="relative z-10 max-h-52 w-full object-contain transition duration-500 group-hover:scale-[1.03] md:max-h-64"
          />
          {inBox && (
            <span className="absolute right-4 top-4 z-20 rounded-full bg-gold px-3 py-1 text-label text-evergreen">
              In box · {formatWeight(cartWeight)}
            </span>
          )}
        </div>

        <div className="flex flex-col p-5 md:p-7 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-label text-gold/70">{categoryLabels[product.category]}</span>
              <h3 className="mt-1 font-display text-2xl leading-tight text-cream md:text-3xl">
                {product.name}
              </h3>
            </div>
            <div className="text-right">
              <p className="text-price text-xl text-gold md:text-2xl">
                {inBox ? formatUsd(lineTotal(product, cartWeight)) : formatUsd(productPricePerKg(product))}
              </p>
              <p className="mt-0.5 text-xs text-cream/40">
                {inBox ? formatWeight(cartWeight) : `${formatUsd(productPricePerKg(product))}/kg`}
                {!inBox && ` · pack ${product.weightLabel}`}
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-xl text-body-sm leading-relaxed text-cream/55">
            {product.description}
          </p>

          <div className="mt-auto pt-6 md:max-w-md">
            <WeightSelector
              product={product}
              cartWeight={cartWeight}
              onCommit={(w) => (w <= 0 ? setItemWeight(product.id, 0) : setItemWeight(product.id, w))}
            />
          </div>
        </div>
      </div>
    </article>
  )
}
