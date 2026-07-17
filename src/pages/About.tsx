import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui/PageHeader'
import { PremiumCard } from '../components/ui/PremiumCard'
import { PageCta } from '../components/ui/PageCta'

const values = [
  {
    title: '100% Natural',
    detail: 'Traditionally prepared, never artificial',
    icon: (
      <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4 4-6 8-6 12a6 6 0 0012 0c0-4-2-8-6-12z" />
      </svg>
    ),
  },
  {
    title: 'Global Reach',
    detail: 'Shipped worldwide with customs docs',
    icon: (
      <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      </svg>
    ),
  },
  {
    title: 'Reliable Delivery',
    detail: '2–3 day dispatch from Lagos',
    icon: (
      <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M5 17H3v-5l2-4h9v9H8z" />
      </svg>
    ),
  },
]

export function About() {
  return (
    <div className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-6 md:py-20">
        <PageHeader
          label="Our story"
          title="About 234 Farmers Market"
          lead="Bridging Africa's rich agricultural heritage with the African diaspora worldwide — one vacuum-sealed box at a time."
        />

        <div className="mt-14 flex justify-center">
          <img
            src="/images/logo.png"
            alt=""
            className="h-28 w-28 rounded-full border-2 border-gold/30 shadow-lg shadow-black/30"
          />
        </div>

        <div className="mt-14 space-y-6">
          <PremiumCard className="p-8 md:p-10">
            <p className="text-label text-gold/70">Chapter one</p>
            <h2 className="mt-2 font-display text-2xl text-gold md:text-3xl">Our Story</h2>
            <p className="mt-5 text-body leading-relaxed text-cream/60">
              234 Farmers Market was born from a simple longing — the taste of home. Founded by Africans
              who understand what it means to miss the smoky aroma of catfish soup or the fiery kick of
              whole dried peppers, we set out to deliver authentic, shelf-stable African dry goods to
              doorsteps across the globe.
            </p>
            <p className="mt-4 text-body leading-relaxed text-cream/60">
              Every product in our catalog is carefully sourced from trusted farmers and processors across
              Africa, naturally dried using traditional methods, and vacuum sealed to preserve freshness
              during international transit.
            </p>
          </PremiumCard>

          <PremiumCard className="p-8 md:p-10">
            <p className="text-label text-gold/70">Built for you</p>
            <h2 className="mt-2 font-display text-2xl text-gold md:text-3xl">For the Diaspora</h2>
            <p className="mt-5 text-body leading-relaxed text-cream/60">
              Whether you&apos;re in London, Houston, Toronto, or Dubai — we understand the challenge of
              finding genuine African ingredients abroad. Our custom box builder lets you curate exactly
              what you need, packed with care and shipped with full customs documentation.
            </p>
            <Link to="/sourcing" className="mt-6 inline-block text-sm text-gold transition hover:text-gold/80">
              See how we source →
            </Link>
          </PremiumCard>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {values.map((item) => (
            <PremiumCard key={item.title} hover className="p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-black/25">
                {item.icon}
              </div>
              <p className="mt-4 font-display text-lg text-cream">{item.title}</p>
              <p className="mt-1 text-body-sm text-cream/45">{item.detail}</p>
            </PremiumCard>
          ))}
        </div>

        <PageCta
          title="Ready to taste home again?"
          description="Pick your staples by the kilogram and watch your box fill in 3D."
          buttonLabel="Build your box"
          buttonTo="/build"
          secondaryLabel="Browse the shop"
          secondaryTo="/shop"
        />
      </div>
    </div>
  )
}
