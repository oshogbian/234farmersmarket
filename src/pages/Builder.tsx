import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CatalogToolbar } from '../components/catalog/CatalogToolbar'
import { BuilderProductRow } from '../components/catalog/BuilderProductRow'
import { BuilderWorkspace } from '../components/builder/BuilderWorkspace'
import { BoxProgressStrip } from '../components/catalog/BoxProgressStrip'
import { EmptyState } from '../components/ui/EmptyState'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'
import { Button } from '../components/ui/Button'
import { categories } from '../data/categories.mock'
import { useProductStore } from '../store/useProductStore'
import { useCartStore } from '../store/useCartStore'
import { useWebGLSupport } from '../hooks/useWebGLSupport'
import { useIsMobile } from '../hooks/useMediaQuery'
import type { ProductCategory } from '../types'

export function Builder() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [sceneCollapsed, setSceneCollapsed] = useState(true)
  const [didAutoExpand, setDidAutoExpand] = useState(false)

  const totalWeight = useCartStore((s) => s.totalWeight())
  const isValid = useCartStore((s) => s.isValid())

  const webgl = useWebGLSupport()
  const isMobile = useIsMobile()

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

  useEffect(() => {
    if (!isMobile) setSceneCollapsed(false)
  }, [isMobile])

  useEffect(() => {
    if (!didAutoExpand && filteredProducts.length > 0) {
      setExpandedId(filteredProducts[0].id)
      setDidAutoExpand(true)
    }
  }, [filteredProducts, didAutoExpand])

  function toggleProduct(id: string) {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className={`relative min-h-screen bg-[#071510] ${isMobile && totalWeight > 0 ? 'pb-28' : ''}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="border-b border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 md:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-label text-gold/80">Custom box</p>
              <h1 className="text-display-lg mt-2 text-gold">Build your box</h1>
              <p className="text-lead mt-3 max-w-xl">
                Tap a product, set the weight in kg, and watch your box fill in real time.
              </p>
            </div>
            {totalWeight > 0 && (
              <div className="w-full lg:max-w-md">
                <BoxProgressStrip compact showCheckout={false} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 md:py-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-14">
          {/* Product picker */}
          <div className="min-w-0">
            <CatalogToolbar
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              search={search}
              onSearchChange={setSearch}
              resultCount={filteredProducts.length}
            />

            <div className="mt-6 space-y-3">
              {productsLoading ? (
                <LoadingSpinner label="Loading products…" />
              ) : filteredProducts.length === 0 ? (
                <EmptyState
                  title="No products found"
                  description="Try adjusting your search or filter."
                />
              ) : (
                filteredProducts.map((product) => (
                  <BuilderProductRow
                    key={product.id}
                    product={product}
                    selected={expandedId === product.id}
                    onSelect={() => toggleProduct(product.id)}
                  />
                ))
              )}
            </div>

            <p className="mt-6 text-center text-xs text-cream/35 lg:text-left">
              Tap any product to set weight · Min. 5 kg · Max. 20 kg per box
            </p>
          </div>

          {/* 3D + summary — desktop always visible; mobile collapsible 3D */}
          <div className="min-w-0">
            <BuilderWorkspace
              webgl={webgl}
              isMobile={isMobile}
              collapsed={isMobile && sceneCollapsed}
              onToggleCollapse={isMobile ? () => setSceneCollapsed((v) => !v) : undefined}
            />
          </div>
        </div>
      </div>

      {/* Mobile sticky checkout */}
      {isMobile && totalWeight > 0 && (
        <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#071510]/95 px-4 py-3 backdrop-blur-md">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSceneCollapsed(false)}
              className="flex h-12 items-center justify-center rounded-xl border border-white/10 px-4 text-sm text-cream/70"
            >
              3D
            </button>
            {isValid ? (
              <Link to="/checkout" className="flex-1">
                <Button className="h-12 w-full rounded-xl">Checkout · {totalWeight.toFixed(1)} kg</Button>
              </Link>
            ) : (
              <Button className="h-12 flex-1 rounded-xl" disabled>
                {totalWeight.toFixed(1)} kg — need 5 kg min
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
