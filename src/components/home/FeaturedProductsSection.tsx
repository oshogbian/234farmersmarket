import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { formatUsd } from '../../store/useCartStore'
import { useProductStore } from '../../store/useProductStore'

export function FeaturedProductsSection() {
  const products = useProductStore((s) => s.products)
  const loading = useProductStore((s) => s.loading)

  return (
    <section className="relative overflow-hidden bg-evergreen py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,_rgba(212,175,55,0.08),_transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-label text-gold/80">Our Collection</p>
            <h2 className="text-display-md mt-3 text-gold">Five essentials, one perfect box</h2>
            <p className="text-lead mt-4 max-w-lg">
              Hand-picked staples for soups, stews, and home cooking — each sold by weight, packed with care.
            </p>
          </div>
          <Link to="/shop" className="shrink-0">
            <Button variant="secondary">View full catalog</Button>
          </Link>
        </div>

        {loading ? (
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {products.map((product) => (
              <Link
                key={product.id}
                to="/build"
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-transparent transition duration-300 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#f5f3ef]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain p-3 transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#071510]/80 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base leading-snug text-cream group-hover:text-gold">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-cream/45">{product.weightLabel}</p>
                  <p className="text-price mt-auto pt-3 text-sm text-gold">
                    from {formatUsd(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-body-sm text-cream/40">
          Minimum 5 kg per box · Choose exact weights on the{' '}
          <Link to="/build" className="text-gold/80 underline-offset-2 hover:text-gold hover:underline">
            box builder
          </Link>
        </p>
      </div>
    </section>
  )
}
