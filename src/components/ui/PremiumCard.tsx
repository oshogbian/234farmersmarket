import type { ReactNode } from 'react'

interface PremiumCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function PremiumCard({ children, className = '', hover = false }: PremiumCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-sm ${
        hover
          ? 'transition duration-300 hover:border-gold/25 hover:from-white/[0.08]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
