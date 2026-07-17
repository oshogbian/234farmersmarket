import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent px-6 py-16 text-center">
      {icon && (
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-black/25">
          {icon}
        </div>
      )}
      <p className="font-display text-xl text-cream">{title}</p>
      {description && <p className="mt-2 max-w-sm text-body-sm text-cream/50">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
