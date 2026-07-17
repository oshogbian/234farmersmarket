import { useEffect, useState } from 'react'
import type { Product } from '../../types'
import { clampWeight, formatWeight, lineTotal, productMinKg, productPricePerKg, WEIGHT_STEP } from '../../lib/weight'
import { formatUsd } from '../../store/useCartStore'

interface WeightSelectorProps {
  product: Product
  cartWeight?: number
  onCommit: (weightKg: number) => void
  layout?: 'stacked' | 'inline'
}

export function WeightSelector({
  product,
  cartWeight = 0,
  onCommit,
  layout = 'stacked',
}: WeightSelectorProps) {
  const inCart = cartWeight > 0
  const min = productMinKg(product)
  const [draft, setDraft] = useState(inCart ? cartWeight : WEIGHT_STEP)

  useEffect(() => {
    setDraft(inCart ? cartWeight : WEIGHT_STEP)
  }, [cartWeight, inCart, product.id])

  const draftChanged = inCart && Math.abs(draft - cartWeight) > 0.001
  const previewWeight = draft > 0 ? clampWeight(draft, min) : 0
  const previewPrice = previewWeight > 0 ? lineTotal(product, previewWeight) : 0
  const pricePerKg = productPricePerKg(product)

  function snapDraft(value: number) {
    if (Number.isNaN(value) || value <= 0) return inCart ? cartWeight : WEIGHT_STEP
    return clampWeight(value, min)
  }

  function adjustDraft(delta: number) {
    setDraft((prev) => snapDraft(prev + delta))
  }

  function commitDraft() {
    const next = snapDraft(draft)
    if (next <= 0) {
      onCommit(0)
      setDraft(WEIGHT_STEP)
      return
    }
    setDraft(next)
    onCommit(next)
  }

  function removeFromBox() {
    onCommit(0)
    setDraft(WEIGHT_STEP)
  }

  const stepBtn =
    'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-black/20 text-lg text-gold transition active:scale-95 hover:border-gold/50 hover:bg-gold/10 disabled:opacity-30'

  const inputClass =
    'h-11 w-20 rounded-xl border border-white/10 bg-[#071510] text-center text-base font-medium text-cream focus:border-gold/40 focus:outline-none focus:ring-1 focus:ring-gold/20'

  const pricePreview = (
    <div className="text-sm">
      <p className="text-price text-lg text-gold">{formatUsd(previewPrice)}</p>
      <p className="mt-0.5 text-xs text-cream/45">
        {formatWeight(previewWeight)} × {formatUsd(pricePerKg)}/kg
        {!inCart && ' · adjusts as you change weight'}
      </p>
    </div>
  )

  const controls = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Decrease weight by 0.5 kg"
        onClick={() => adjustDraft(-WEIGHT_STEP)}
        disabled={previewWeight <= min && !inCart}
        className={stepBtn}
      >
        −
      </button>
      <div className="flex items-center gap-1.5">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={WEIGHT_STEP}
          value={Number.isNaN(draft) ? '' : draft}
          onChange={(e) => {
            const v = parseFloat(e.target.value)
            setDraft(Number.isNaN(v) ? 0 : v)
          }}
          onBlur={() => setDraft(snapDraft(draft))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (inCart && draftChanged) commitDraft()
              else if (!inCart) commitDraft()
            }
          }}
          aria-label={`Weight in kg for ${product.name}`}
          className={inputClass}
        />
        <span className="text-sm font-medium text-cream/50">kg</span>
      </div>
      <button
        type="button"
        aria-label="Increase weight by 0.5 kg"
        onClick={() => adjustDraft(WEIGHT_STEP)}
        className={stepBtn}
      >
        +
      </button>
    </div>
  )

  if (layout === 'inline') {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <p className="mb-2 text-label text-cream/40">Weight (0.5 kg steps)</p>
            {controls}
          </div>
          {pricePreview}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {!inCart ? (
            <button
              type="button"
              onClick={commitDraft}
              className="h-11 rounded-xl bg-gold px-5 text-sm font-semibold text-evergreen transition hover:bg-gold-light"
            >
              Add to box · {formatUsd(previewPrice)}
            </button>
          ) : (
            <>
              {draftChanged && (
                <button
                  type="button"
                  onClick={commitDraft}
                  className="h-11 rounded-xl bg-gold px-5 text-sm font-semibold text-evergreen transition hover:bg-gold-light"
                >
                  Update · {formatUsd(previewPrice)}
                </button>
              )}
              <button
                type="button"
                onClick={removeFromBox}
                className="text-sm text-cream/40 transition hover:text-red-400"
              >
                Remove
              </button>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {inCart && (
        <div className="flex items-center gap-2 text-sm text-leaf">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-leaf/20 text-xs">✓</span>
          In your box · {formatWeight(cartWeight)}
        </div>
      )}

      <div>
        <p className="mb-2 text-label text-cream/40">Weight (0.5 kg steps)</p>
        {controls}
      </div>

      {pricePreview}

      {!inCart ? (
        <button
          type="button"
          onClick={commitDraft}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-gold text-sm font-semibold text-evergreen shadow-md shadow-gold/10 transition hover:bg-gold-light"
        >
          Add to box · {formatUsd(previewPrice)}
        </button>
      ) : (
        <div className="space-y-2">
          {draftChanged && (
            <button
              type="button"
              onClick={commitDraft}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-gold text-sm font-semibold text-evergreen transition hover:bg-gold-light"
            >
              Update box · {formatUsd(previewPrice)}
            </button>
          )}
          <button
            type="button"
            onClick={removeFromBox}
            className="w-full py-2 text-center text-sm text-cream/40 transition hover:text-red-400"
          >
            Remove from box
          </button>
        </div>
      )}
    </div>
  )
}
