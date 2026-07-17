interface PillProps {
  label: string
  active?: boolean
  onClick?: () => void
}

export function Pill({ label, active = false, onClick }: PillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
        active
          ? 'bg-gold text-evergreen shadow-sm shadow-gold/20'
          : 'border border-white/[0.08] bg-white/[0.02] text-cream/60 hover:border-gold/30 hover:bg-white/[0.04] hover:text-cream'
      }`}
    >
      {label}
    </button>
  )
}
