import { Pill } from '../ui/Pill'
import { SearchInput } from '../ui/SearchInput'
import type { Category } from '../../types'

interface CatalogToolbarProps {
  categories: Category[]
  activeCategory: string
  onCategoryChange: (id: Category['id']) => void
  search: string
  onSearchChange: (value: string) => void
  resultCount?: number
}

export function CatalogToolbar({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
  resultCount,
}: CatalogToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search staples…"
          className="w-full sm:max-w-sm"
        />
        {resultCount !== undefined && (
          <p className="text-sm text-cream/40">
            {resultCount} product{resultCount !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((cat) => (
          <Pill
            key={cat.id}
            label={cat.label}
            active={activeCategory === cat.id}
            onClick={() => onCategoryChange(cat.id)}
          />
        ))}
      </div>
    </div>
  )
}
