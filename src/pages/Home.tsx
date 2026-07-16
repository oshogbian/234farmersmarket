import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { HeroSection } from '../components/home/HeroSection'
import { TrustStrip } from '../components/home/TrustStrip'

export function Home() {
  return (
    <div>
      <HeroSection />
      <TrustStrip />

      {/* How it works */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <h2 className="text-display-md text-gold">How It Works</h2>
          <p className="text-body-sm mt-3 text-cream/50">Three simple steps to authentic African flavours</p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: '01', title: 'Select', desc: 'Browse our catalog and pick your favourite dry goods by the kilogram.' },
              { step: '02', title: 'Pack', desc: 'Watch your selections drop into your personalised delivery box in 3D.' },
              { step: '03', title: 'Deliver', desc: 'We pack fresh and ship worldwide — shelf-stable goods that last.' },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="font-display text-3xl font-medium text-gold/25">{item.step}</span>
                <h3 className="mt-2 text-lg font-semibold text-gold">{item.title}</h3>
                <p className="text-body-sm mt-2 text-cream/50">{item.desc}</p>
              </div>
            ))}
          </div>

          <Link to="/build" className="mt-10 inline-block">
            <Button variant="secondary">Start Building →</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
