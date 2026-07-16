import type { Product } from '../../types'
import { formatNaira, useCartStore } from '../../store/useCartStore'

interface ProductCardProps {
  product: Product
  compact?: boolean
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const quantity = useCartStore((s) => s.getItemQuantity(product.id))
  const addItem = useCartStore((s) => s.addItem)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const isSelected = quantity > 0

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border transition-all duration-200 ${
        isSelected
          ? 'border-gold bg-gold/5 shadow-lg shadow-gold/10'
          : 'border-white/10 bg-white/5 hover:border-gold/30'
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${compact ? 'h-24' : 'h-32'}`}
        style={{ background: `linear-gradient(135deg, ${product.color}33, ${product.color}11)` }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="text-sm font-semibold text-cream">{product.name}</h3>
        <p className="mt-0.5 text-xs text-cream/50">{product.weightLabel}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-price text-sm text-gold">
            {formatNaira(product.price)}
          </span>

          {isSelected ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease ${product.name} quantity`}
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/40 text-gold transition hover:bg-gold/10"
              >
                −
              </button>
              <span className="min-w-[1.25rem] text-center text-sm font-medium text-cream">
                {quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase ${product.name} quantity`}
                onClick={() => addItem(product.id)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-evergreen transition hover:bg-gold-light"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label={`Add ${product.name} to box`}
              onClick={() => addItem(product.id)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-evergreen transition hover:bg-gold-light"
            >
              +
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
