import { useState, useMemo } from 'react'
import { Pill } from '../components/ui/Pill'
import { ProductCard } from '../components/ui/ProductCard'
import { BoxSummary } from '../components/builder/BoxSummary'
import { BuilderScene, BuilderSceneFallback } from '../components/three/BuilderScene'
import { categories } from '../data/categories.mock'
import { useProductStore } from '../store/useProductStore'
import { useCartStore } from '../store/useCartStore'
import { useWebGLSupport } from '../hooks/useWebGLSupport'
import { useIsMobile } from '../hooks/useMediaQuery'
import type { ProductCategory } from '../types'

type MobileTab = 'browse' | 'box' | 'summary'

export function Builder() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all')
  const [search, setSearch] = useState('')
  const [enable3DControls, setEnable3DControls] = useState(false)
  const [mobileTab, setMobileTab] = useState<MobileTab>('browse')

  const itemsRemaining = useCartStore((s) => s.itemsRemaining())
  const totalItems = useCartStore((s) => s.totalItems())
  const isOverCapacity = useCartStore((s) => s.isOverCapacity())

  const webgl = useWebGLSupport()
  const isMobile = useIsMobile()
  const show3D = webgl && mobileTab !== 'summary'

  const products = useProductStore((s) => s.products)
  const productsLoading = useProductStore((s) => s.loading)

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      const matchesSearch =
        search === '' ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search, products])

  const statusMessage = isOverCapacity
    ? 'Box is over weight limit — remove items to continue'
    : itemsRemaining > 0
      ? `Add at least ${itemsRemaining} more item${itemsRemaining !== 1 ? 's' : ''} to complete your box`
      : 'Your box is ready for checkout!'

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-8 text-center md:text-left">
        <h1 className="text-display-md text-gold md:text-display-lg">
          Build Your Own Box
        </h1>
        <p className="mt-2 text-cream/50">
          Pick your favorite products and we&apos;ll pack them fresh.
        </p>
      </div>

      {/* Mobile tabs */}
      {isMobile && (
        <div className="mb-4 flex rounded-full border border-white/10 bg-white/5 p-1 md:hidden">
          {(['browse', 'box', 'summary'] as MobileTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMobileTab(tab)}
              className={`flex-1 rounded-full py-2.5 text-sm font-medium transition ${
                mobileTab === tab ? 'bg-gold text-evergreen' : 'text-cream/50'
              }`}
            >
              {tab === 'browse' ? 'Browse' : tab === 'box' ? 'View Box' : 'Summary'}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr_0.9fr]">
        {/* Left — Product selection */}
        <div className={`${isMobile && mobileTab !== 'browse' ? 'hidden' : ''}`}>
          <h2 className="text-label mb-4 text-cream/50">
            Select Products
          </h2>

          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Pill
                key={cat.id}
                label={cat.label}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>

          {productsLoading ? (
            <p className="py-8 text-center text-sm text-cream/40">Loading products…</p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} compact />
                ))}
              </div>
              {filteredProducts.length === 0 && (
                <p className="py-8 text-center text-sm text-cream/40">No products found.</p>
              )}
            </>
          )}

          <div className="mt-4 flex gap-2">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cream placeholder:text-cream/30 focus:border-gold/40 focus:outline-none"
              aria-label="Search products"
            />
          </div>
        </div>

        {/* Center — 3D Box */}
        <div
          className={`relative flex flex-col ${isMobile && mobileTab !== 'box' ? 'hidden' : ''}`}
        >
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-evergreen-light/40 to-evergreen">
            {show3D && !isMobile ? (
              <BuilderScene enableControls={enable3DControls} />
            ) : show3D && isMobile ? (
              <BuilderScene enableControls={false} />
            ) : (
              <BuilderSceneFallback itemCount={totalItems} />
            )}

            <div
              className={`absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium ${
                isOverCapacity
                  ? 'bg-red-500/20 text-red-300'
                  : itemsRemaining > 0
                    ? 'bg-white/10 text-cream/70'
                    : 'bg-leaf/20 text-leaf'
              }`}
              role="status"
            >
              {statusMessage}
            </div>

            {show3D && (
              <button
                type="button"
                onClick={() => setEnable3DControls((v) => !v)}
                className={`absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition ${
                  enable3DControls
                    ? 'bg-gold text-evergreen'
                    : 'border border-white/20 text-cream/60 hover:border-gold/40'
                }`}
                aria-pressed={enable3DControls}
                aria-label="Toggle 3D rotation controls"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                3D
              </button>
            )}
          </div>
        </div>

        {/* Right — Cart summary */}
        <div className={`${isMobile && mobileTab !== 'summary' ? 'hidden' : ''}`}>
          <BoxSummary />
        </div>
      </div>
    </div>
  )
}
