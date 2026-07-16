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
          ? 'bg-gold text-evergreen'
          : 'border border-white/10 text-cream/60 hover:border-gold/30 hover:text-cream'
      }`}
    >
      {label}
    </button>
  )
}
