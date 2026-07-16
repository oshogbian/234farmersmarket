import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function About() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <div className="text-center">
        <img
          src="/images/logo.png"
          alt=""
          className="mx-auto h-24 w-24 rounded-full"
        />
        <h1 className="mt-6 text-display-lg text-gold">About 234 Farmers Market</h1>
        <p className="mt-4 text-lg leading-relaxed text-cream/60">
          Bridging the gap between Africa&apos;s rich agricultural heritage and the African diaspora worldwide.
        </p>
      </div>

      <div className="mt-16 space-y-8">
        <section className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="font-display text-2xl font-medium text-gold">Our Story</h2>
          <p className="mt-4 leading-relaxed text-cream/60">
            234 Farmers Market was born from a simple longing — the taste of home. Founded by Africans
            who understand what it means to miss the smoky aroma of stockfish soup or the fiery kick of
            sun-dried peppers, we set out to deliver authentic, shelf-stable African dry goods to
            doorsteps across the globe.
          </p>
          <p className="mt-4 leading-relaxed text-cream/60">
            Every product in our catalog is carefully sourced from trusted farmers and processors across
            Africa, naturally dried using traditional methods, and vacuum sealed to preserve freshness
            during international transit.
          </p>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/5 p-8">
          <h2 className="font-display text-2xl font-medium text-gold">For the Diaspora</h2>
          <p className="mt-4 leading-relaxed text-cream/60">
            Whether you&apos;re in London, Houston, Toronto, or Dubai — we understand the challenge of
            finding genuine African ingredients abroad. Our custom box builder lets you curate exactly
            what you need, packed with care and shipped with full customs documentation.
          </p>
        </section>

        <div className="grid gap-px overflow-hidden rounded-xl border border-white/5 bg-white/[0.03] sm:grid-cols-3">
          {[
            { title: '100% Natural', detail: 'Traditionally prepared' },
            { title: 'Global Reach', detail: 'Shipped worldwide' },
            { title: 'Reliable Delivery', detail: '2–3 day dispatch' },
          ].map((item) => (
            <div key={item.title} className="bg-evergreen/40 px-5 py-6 text-center">
              <p className="text-sm font-medium text-cream">{item.title}</p>
              <p className="mt-1 text-body-sm text-cream/40">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link to="/build">
          <Button>Build Your Box →</Button>
        </Link>
      </div>
    </div>
  )
}
