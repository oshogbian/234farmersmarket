import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Pill } from '../components/ui/Pill'
import { ProductCard } from '../components/ui/ProductCard'
import { Button } from '../components/ui/Button'
import { categories } from '../data/categories.mock'
import { useProductStore } from '../store/useProductStore'
import type { ProductCategory } from '../types'

export function Shop() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all')
  const [search, setSearch] = useState('')

  const products = useProductStore((s) => s.products)
  const productsLoading = useProductStore((s) => s.loading)

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory
      const matchesSearch =
        search === '' || p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search, products])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-display-lg text-gold">Shop</h1>
        <p className="mt-2 text-cream/50">
          Authentic African dry goods — add to your box or browse the full catalog.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <Pill
            key={cat.id}
            label={cat.label}
            active={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
          />
        ))}
      </div>

      <div className="mb-8 flex justify-center">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-gold/40 focus:outline-none"
          aria-label="Search products"
        />
      </div>

      {productsLoading ? (
        <p className="py-12 text-center text-cream/40">Loading products…</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!productsLoading && filteredProducts.length === 0 && (
        <p className="py-12 text-center text-cream/40">No products match your search.</p>
      )}

      <div className="mt-12 text-center">
        <Link to="/build">
          <Button variant="secondary">Build a Custom Box →</Button>
        </Link>
      </div>
    </div>
  )
}
