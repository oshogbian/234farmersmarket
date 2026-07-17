import { Link, useLocation } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'

export function MobileCartFab() {
  const totalWeight = useCartStore((s) => s.totalWeight())
  const location = useLocation()

  if (location.pathname === '/build' || totalWeight === 0) return null

  return (
    <Link
      to="/build"
      aria-label={`View box with ${totalWeight.toFixed(1)} kg`}
      className="safe-bottom fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-evergreen shadow-lg shadow-gold/20 transition active:scale-95 hover:bg-gold-light md:hidden"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-evergreen px-0.5 text-[9px] font-bold text-gold ring-2 ring-gold">
        {totalWeight >= 10 ? '10+' : totalWeight.toFixed(1)}
      </span>
    </Link>
  )
}
