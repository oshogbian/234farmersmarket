import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/build', label: 'Build Your Box' },
  { to: '/about', label: 'About Us' },
  { to: '/sourcing', label: 'Our Sourcing' },
  { to: '/faq', label: 'FAQ' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 transition opacity-90 hover:opacity-100">
              <img
                src="/images/logo.png"
                alt=""
                className="h-14 w-14 rounded-full ring-1 ring-gold/25"
              />
              <div>
                <p className="font-display text-xl text-gold">234 Farmers Market</p>
                <p className="text-label mt-0.5 text-cream/45">Premium African essentials</p>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-body-sm leading-relaxed text-cream/55">
              Connecting the African diaspora with authentic, shelf-stable dry goods — carefully sourced,
              naturally dried, vacuum sealed, and delivered worldwide.
            </p>
            <Link
              to="/build"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition hover:text-gold-light"
            >
              Start building your box
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2">
            <div>
              <h3 className="text-label mb-4 text-gold/90">Quick links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-cream/55 transition hover:text-gold"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-label mb-4 text-gold/90">Contact</h3>
              <ul className="space-y-3 text-sm text-cream/55">
                <li>
                  <a
                    href="mailto:hello@234farmersmarket.com"
                    className="transition hover:text-gold"
                  >
                    hello@234farmersmarket.com
                  </a>
                </li>
                <li>Lagos, Africa</li>
                <li>Mon – Sat, 9am – 6pm WAT</li>
              </ul>

              <div className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <p className="text-label text-gold/70">Shipping</p>
                <p className="mt-1 text-xs leading-relaxed text-cream/45">
                  International delivery with full customs documentation on every order.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-xs text-cream/35">
            © {new Date().getFullYear()} 234 Farmers Market. All rights reserved.
          </p>
          <p className="text-label text-cream/30">
            Naturally dried · Vacuum sealed · Diaspora trusted
          </p>
        </div>
      </div>
    </footer>
  )
}
