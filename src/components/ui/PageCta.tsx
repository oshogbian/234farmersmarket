import { Link } from 'react-router-dom'
import { Button } from './Button'

interface PageCtaProps {
  title: string
  description?: string
  buttonLabel: string
  buttonTo: string
  secondaryLabel?: string
  secondaryTo?: string
}

export function PageCta({
  title,
  description,
  buttonLabel,
  buttonTo,
  secondaryLabel,
  secondaryTo,
}: PageCtaProps) {
  return (
    <section className="relative mt-16 overflow-hidden rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/[0.08] via-transparent to-evergreen-light/30 p-8 text-center md:p-12">
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gold/[0.06] blur-3xl" aria-hidden />
      <h2 className="relative font-display text-2xl text-gold md:text-3xl">{title}</h2>
      {description && (
        <p className="relative mx-auto mt-3 max-w-md text-body-sm text-cream/60">{description}</p>
      )}
      <div className="relative mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link to={buttonTo}>
          <Button size="lg" className="rounded-xl px-8 shadow-lg shadow-black/20">
            {buttonLabel}
          </Button>
        </Link>
        {secondaryLabel && secondaryTo && (
          <Link to={secondaryTo} className="text-sm text-cream/50 transition hover:text-gold">
            {secondaryLabel}
          </Link>
        )}
      </div>
    </section>
  )
}
