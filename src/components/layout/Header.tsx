import { Link, NavLink } from 'react-router-dom'
import { useCartStore } from '../../store/useCartStore'
import { useAuth } from '../../context/AuthProvider'
import { logOut } from '../../services/authService'
import { useState } from 'react'
import { MobileNav } from './MobileNav'
import { AuthModal } from '../auth/AuthModal'

const navLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/sourcing', label: 'Sourcing' },
  { to: '/faq', label: 'FAQ' },
]

export function Header() {
  const totalWeight = useCartStore((s) => s.totalWeight())
  const { user, firebaseEnabled } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  async function handleSignOut() {
    await logOut()
    setAccountOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#071510]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="234 Farmers Market"
              className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12"
            />
            <span className="font-display hidden text-base font-medium tracking-wide text-gold sm:block">
              234 Farmers Market
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-nav transition-colors ${
                    isActive ? 'text-gold' : 'text-cream/60 hover:text-gold'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {firebaseEnabled && (
              <div className="relative hidden md:block">
                {user ? (
                  <>
                    <button
                      type="button"
                      aria-label="Account menu"
                      onClick={() => setAccountOpen((v) => !v)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition hover:bg-gold/20"
                    >
                      {user.email?.[0]?.toUpperCase() ?? '?'}
                    </button>
                    {accountOpen && (
                      <>
                        <div className="fixed inset-0" onClick={() => setAccountOpen(false)} aria-hidden />
                        <div className="absolute right-0 top-11 w-48 rounded-xl border border-white/10 bg-evergreen-light py-2 shadow-xl">
                          <p className="truncate px-4 py-2 text-xs text-cream/50">{user.email}</p>
                          <Link
                            to="/orders"
                            onClick={() => setAccountOpen(false)}
                            className="block px-4 py-2 text-sm text-cream/70 hover:bg-white/5 hover:text-gold"
                          >
                            My Orders
                          </Link>
                          <button
                            type="button"
                            onClick={handleSignOut}
                            className="block w-full px-4 py-2 text-left text-sm text-cream/70 hover:bg-white/5 hover:text-gold"
                          >
                            Sign Out
                          </button>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    aria-label="Sign in"
                    onClick={() => setAuthOpen(true)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/30 hover:text-gold"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            <Link
              to="/build"
              aria-label={`Shopping cart, ${totalWeight.toFixed(1)} kg`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition hover:border-gold/30 hover:text-gold"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalWeight > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-0.5 text-[9px] font-bold text-evergreen">
                  {totalWeight >= 10 ? '10+' : totalWeight.toFixed(0)}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} onSignIn={() => setAuthOpen(true)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  )
}
