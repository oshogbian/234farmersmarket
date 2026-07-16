import { Link } from 'react-router-dom'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/build', label: 'Build Your Box' },
  { to: '/about', label: 'About' },
  { to: '/sourcing', label: 'Sourcing' },
  { to: '/faq', label: 'FAQ' },
]

export function MobileNav({ open, onClose }: MobileNavProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />
      <nav
        className="absolute right-0 top-0 flex h-full w-72 flex-col bg-evergreen-light p-6 shadow-2xl"
        aria-label="Mobile navigation"
      >
        <div className="mb-8 flex items-center justify-between">
          <img src="/images/logo.png" alt="" className="h-10 w-10 rounded-full" />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="text-cream/60 hover:text-cream"
          >
            ✕
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={onClose}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-cream/70 transition hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
