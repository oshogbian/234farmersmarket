import { PremiumCard } from '../ui/PremiumCard'
import type { ProductSource } from '../../data/sourcing'

export function ProductSourceCard({ product }: { product: ProductSource }) {
  return (
    <PremiumCard className="overflow-hidden border-white/[0.08] p-0">
      <div className="border-b border-white/[0.06] bg-gradient-to-r from-white/[0.04] to-transparent px-6 py-6 md:px-8">
        <p className="text-label text-gold/70">{product.label}</p>
        <h2 className="mt-1 font-display text-2xl text-gold">{product.title}</h2>
        <p className="mt-3 max-w-2xl text-body-sm leading-relaxed text-cream/55">{product.intro}</p>
      </div>

      <div className="px-6 py-6 md:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-label text-cream/40">Primary partner</p>
            <p className="mt-1 font-display text-lg text-cream">
              {product.partnerHref ? (
                <a
                  href={product.partnerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  {product.partner}
                </a>
              ) : (
                product.partner
              )}
            </p>
          </div>
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-label text-cream/60">
            {product.location}
          </span>
        </div>

        <ul className="mt-6 space-y-3">
          {product.highlights.map((item) => (
            <li key={item} className="flex gap-3 text-body-sm text-cream/55">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </PremiumCard>
  )
}
