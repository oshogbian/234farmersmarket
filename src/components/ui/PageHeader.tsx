interface PageHeaderProps {
  label?: string
  title: string
  lead?: string
  align?: 'center' | 'left'
  className?: string
  compact?: boolean
}

export function PageHeader({
  label,
  title,
  lead,
  align = 'center',
  className = '',
  compact = false,
}: PageHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'

  return (
    <header className={`${alignClass} ${className}`}>
      {label && <p className="text-label text-gold/80">{label}</p>}
      <h1
        className={`mt-2 text-gold ${
          compact ? 'text-display-md' : 'text-display-md sm:text-display-lg'
        }`}
      >
        {title}
      </h1>
      {lead && (
        <p className={`text-lead mt-3 sm:mt-4 ${compact ? 'text-base sm:text-lg' : ''}`}>{lead}</p>
      )}
      {!compact && (
        <div
          className={`mt-5 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent sm:mt-8 ${
            align === 'center' ? 'mx-auto max-w-xs' : 'max-w-xs'
          }`}
          aria-hidden
        />
      )}
    </header>
  )
}
