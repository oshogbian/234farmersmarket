import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { CatalogToolbar } from '../components/catalog/CatalogToolbar'
import { ShopProductCard } from '../components/catalog/ShopProductCard'
import { BoxProgressStrip } from '../components/catalog/BoxProgressStrip'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { Button } from '../components/ui/Button'
import { categories } from '../data/categories.mock'
import { useProductStore } from '../store/useProductStore'
import { useCartStore } from '../store/useCartStore'
import { MIN_BOX_WEIGHT_KG } from '../store/useCartStore'
import type { ProductCategory } from '../types'

export function Shop() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all')
  const [search, setSearch] = useState('')

  const products = useProductStore((s) => s.products)
  const productsLoading = useProductStore((s) => s.loading)
  const totalWeight = useCartStore((s) => s.totalWeight())

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      const matchesSearch =
        search === '' || p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search, products])

  return (
    <div className="relative min-h-screen bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Hero band */}
      <div className="border-b border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 md:py-16">
          <p className="text-label text-gold/80">Our catalog</p>
          <h1 className="text-display-lg mt-2 text-gold">Shop all staples</h1>
          <p className="text-lead mt-4 max-w-2xl">
            Five premium African essentials — sold by weight, vacuum sealed, and ready for your custom box.
          </p>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-cream/45">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Min. {MIN_BOX_WEIGHT_KG} kg per box
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Set exact kg before adding
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              3D preview in box builder
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 md:py-14">
        {totalWeight > 0 && (
          <div className="mb-8">
            <BoxProgressStrip />
            <Link
              to="/build"
              className="mt-3 inline-flex items-center gap-1 text-sm text-gold transition hover:text-gold-light"
            >
              Open box builder to preview in 3D →
            </Link>
          </div>
        )}

        <CatalogToolbar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          search={search}
          onSearchChange={setSearch}
          resultCount={filteredProducts.length}
        />

        {productsLoading ? (
          <LoadingSpinner label="Loading products…" />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            title="No products found"
            description="Try a different search or category."
          />
        ) : (
          <div className="mt-8 space-y-6">
            {filteredProducts.map((product) => (
              <ShopProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-16 rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/[0.06] to-transparent p-8 text-center md:p-10">
          <h2 className="font-display text-2xl text-gold">See your box come together</h2>
          <p className="mx-auto mt-3 max-w-md text-body-sm text-cream/55">
            After adding items here, open the builder to watch each product drop into your delivery box in 3D.
          </p>
          <Link to="/build" className="mt-6 inline-block">
            <Button size="lg" className="rounded-xl px-8">
              Open box builder
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
