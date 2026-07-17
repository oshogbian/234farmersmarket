import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'

interface MobileNavProps {
  open: boolean
  onClose: () => void
  onSignIn?: () => void
}

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/build', label: 'Build Your Box' },
  { to: '/about', label: 'About' },
  { to: '/sourcing', label: 'Sourcing' },
  { to: '/faq', label: 'FAQ' },
]

export function MobileNav({ open, onClose, onSignIn }: MobileNavProps) {
  const { user, firebaseEnabled } = useAuth()

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <nav
        className="absolute right-0 top-0 flex h-full w-[min(20rem,85vw)] flex-col border-l border-white/[0.08] bg-[#071510] shadow-2xl"
        aria-label="Mobile navigation"
      >
        <div className="border-b border-white/[0.06] px-6 py-5">
          <div className="flex items-center justify-between">
            <Link to="/" onClick={onClose} className="flex items-center gap-3">
              <img src="/images/logo.png" alt="" className="h-10 w-10 rounded-full border border-gold/20" />
              <span className="font-display text-sm text-gold">234 Farmers Market</span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/30 hover:text-gold"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <ul className="flex-1 overflow-y-auto px-4 py-4">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-gold/10 text-gold'
                      : 'text-cream/60 hover:bg-white/[0.04] hover:text-cream'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}

          {firebaseEnabled && user && (
            <li>
              <NavLink
                to="/orders"
                onClick={onClose}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-gold/10 text-gold'
                      : 'text-cream/60 hover:bg-white/[0.04] hover:text-cream'
                  }`
                }
              >
                My Orders
              </NavLink>
            </li>
          )}
        </ul>

        {firebaseEnabled && !user && onSignIn && (
          <div className="border-t border-white/[0.06] p-4">
            <button
              type="button"
              onClick={() => {
                onSignIn()
                onClose()
              }}
              className="w-full rounded-xl border border-gold/30 bg-gold/10 py-3 text-sm font-medium text-gold transition hover:bg-gold/20"
            >
              Sign In
            </button>
          </div>
        )}

        <div className="border-t border-white/[0.06] p-4">
          <Link
            to="/build"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-xl bg-gold py-3 text-sm font-semibold text-evergreen transition hover:bg-gold/90"
          >
            Build Your Box
          </Link>
        </div>
      </nav>
    </div>
  )
}
