import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-evergreen">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="" className="h-12 w-12 rounded-full" />
              <div>
                <p className="font-display text-lg font-medium text-gold">234 Farmers Market</p>
                <p className="text-body-sm text-cream/50">Premium African essentials</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/50">
              Connecting the African diaspora with authentic, shelf-stable African dry goods —
              carefully sourced, naturally dried, and delivered worldwide.
            </p>
          </div>

          <div>
            <h3 className="text-label mb-4 text-gold">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-cream/50">
              <li><Link to="/shop" className="hover:text-gold">Shop</Link></li>
              <li><Link to="/build" className="hover:text-gold">Build Your Box</Link></li>
              <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-gold">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-label mb-4 text-gold">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-cream/50">
              <li>hello@234farmersmarket.com</li>
              <li>Lagos, Africa</li>
              <li>Mon – Sat, 9am – 6pm WAT</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-cream/30">
          © {new Date().getFullYear()} 234 Farmers Market. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
