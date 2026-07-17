import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BuilderScene, BuilderSceneFallback } from '../three/BuilderScene'
import { Button } from '../ui/Button'
import {
  formatUsd,
  MAX_WEIGHT_KG,
  MIN_BOX_WEIGHT_KG,
  useCartStore,
} from '../../store/useCartStore'
import { formatWeight, lineTotal } from '../../lib/weight'
import { useProductStore } from '../../store/useProductStore'

interface BuilderWorkspaceProps {
  webgl: boolean
  isMobile: boolean
  collapsed?: boolean
  onToggleCollapse?: () => void
}

export function BuilderWorkspace({
  webgl,
  isMobile,
  collapsed = false,
  onToggleCollapse,
}: BuilderWorkspaceProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [aspect, setAspect] = useState(1)
  const [enable3DControls, setEnable3DControls] = useState(false)

  const items = useCartStore((s) => s.items)
  const totalWeight = useCartStore((s) => s.totalWeight())
  const subtotal = useCartStore((s) => s.subtotal())
  const isValid = useCartStore((s) => s.isValid())
  const isOverCapacity = useCartStore((s) => s.isOverCapacity())
  const weightRemaining = useCartStore((s) => s.weightRemaining())
  const getProduct = useProductStore((s) => s.getProduct)

  useEffect(() => {
    const el = sceneRef.current
    if (!el || collapsed) return
    const update = () => {
      const { width, height } = el.getBoundingClientRect()
      setAspect(width / Math.max(height, 1))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [collapsed])

  const statusMessage = isOverCapacity
    ? 'Over weight limit'
    : weightRemaining > 0
      ? `${weightRemaining.toFixed(1)} kg to minimum`
      : 'Ready to checkout'

  const percent = Math.min((totalWeight / MAX_WEIGHT_KG) * 100, 100)

  return (
    <div className="flex flex-col gap-4 lg:sticky lg:top-20">
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-evergreen-light/30 to-[#071510]">
        {isMobile && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="flex w-full items-center justify-between border-b border-white/[0.06] px-4 py-3 text-left"
          >
            <span className="text-sm font-medium text-cream">
              3D preview {totalWeight > 0 && `· ${totalWeight.toFixed(1)} kg`}
            </span>
            <span className="text-xs text-gold">{collapsed ? 'Show' : 'Hide'}</span>
          </button>
        )}

        {!collapsed && (
          <div ref={sceneRef} className="relative">
            {webgl ? (
              <BuilderScene
                enableControls={enable3DControls || isMobile}
                isMobile={isMobile}
                aspect={aspect}
              />
            ) : (
              <BuilderSceneFallback totalWeight={totalWeight} />
            )}

            <div
              className={`pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full px-3 py-1.5 text-[11px] font-medium backdrop-blur-sm ${
                isOverCapacity
                  ? 'bg-red-500/25 text-red-200'
                  : weightRemaining > 0
                    ? 'bg-black/50 text-cream/70'
                    : 'bg-leaf/25 text-leaf'
              }`}
            >
              {statusMessage}
            </div>

            {!isMobile && webgl && (
              <button
                type="button"
                onClick={() => setEnable3DControls((v) => !v)}
                className={`absolute bottom-3 right-3 z-20 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  enable3DControls ? 'bg-gold text-evergreen' : 'bg-black/40 text-cream/60'
                }`}
              >
                {enable3DControls ? 'Drag view' : 'Auto rotate'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-transparent p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-gold">Your box</h2>
          <span className="text-sm text-cream/45">
            {totalWeight.toFixed(1)} / {MAX_WEIGHT_KG} kg
          </span>
        </div>

        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={`h-full rounded-full transition-all ${isOverCapacity ? 'bg-red-400' : 'bg-gold/70'}`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {totalWeight < MIN_BOX_WEIGHT_KG && (
          <p className="mt-2 text-xs text-cream/40">Minimum {MIN_BOX_WEIGHT_KG} kg required</p>
        )}

        {items.length === 0 ? (
          <p className="mt-6 py-4 text-center text-sm text-cream/40">
            Select a product and add weight to begin
          </p>
        ) : (
          <ul className="mt-4 max-h-48 space-y-2 overflow-y-auto">
            {items.map((item) => {
              const product = getProduct(item.productId)
              if (!product) return null
              return (
                <li
                  key={item.productId}
                  className="flex items-center justify-between gap-3 rounded-xl bg-black/20 px-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img src={product.image} alt="" className="h-9 w-9 rounded-lg bg-[#eceae4] object-contain p-0.5" />
                    <span className="truncate text-sm text-cream/80">{product.name}</span>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-xs text-cream/45">{formatWeight(item.weightKg)}</p>
                    <p className="text-sm text-gold">{formatUsd(lineTotal(product, item.weightKg))}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <span className="text-cream/50">Total</span>
          <span className="text-price text-xl text-gold">{formatUsd(subtotal)}</span>
        </div>

        <Link to="/checkout" className="mt-4 block">
          <Button className="w-full rounded-xl py-3.5" disabled={!isValid}>
            Proceed to checkout
          </Button>
        </Link>
      </div>
    </div>
  )
}
