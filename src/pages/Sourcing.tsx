import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

const partners = [
  {
    name: 'Lagos Smokehouse Co-op',
    region: 'Lagos State',
    products: 'Smoked catfish, dried tilapia',
    desc: 'A collective of 40+ fish smokers along the Lagos lagoon, using traditional smoking methods passed down for generations.',
  },
  {
    name: 'Northern Pepper Farmers Union',
    region: 'Kano State',
    products: 'Dried peppers, locust beans',
    desc: 'Sun-dried scotch bonnet and habanero peppers from the fertile plains of northern Africa.',
  },
  {
    name: 'Cassava Processors Guild',
    region: 'Ogun State',
    products: 'Garri, staples',
    desc: 'Fine-milled yellow garri processed from locally grown cassava within 48 hours of harvest.',
  },
  {
    name: 'Coastal Crayfish Collective',
    region: 'Cross River State',
    products: 'Crayfish, dried seafood',
    desc: 'Premium ground crayfish sourced from coastal communities with sustainable harvesting practices.',
  },
]

export function Sourcing() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <div className="text-center">
        <h1 className="text-display-lg text-gold">Our Sourcing</h1>
        <p className="mt-4 text-lg text-cream/60">
          Direct partnerships with African farmers and processors — no middlemen, full traceability.
        </p>
      </div>

      <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8">
        <h2 className="font-display text-2xl font-medium text-gold">Farm-to-Box Philosophy</h2>
        <p className="mt-4 leading-relaxed text-cream/60">
          We work directly with farming cooperatives and small-scale processors across Africa.
          Every product can be traced back to its origin — the farm, the region, and the people
          who prepared it. This direct relationship ensures fair prices for producers and
          authentic quality for you.
        </p>
      </section>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {partners.map((partner) => (
          <article
            key={partner.name}
            className="rounded-2xl border border-white/10 bg-evergreen-light/20 p-6"
          >
            <div className="mb-3 inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              {partner.region}
            </div>
            <h3 className="text-lg font-semibold text-cream">{partner.name}</h3>
            <p className="mt-1 text-xs text-leaf">{partner.products}</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/50">{partner.desc}</p>
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-2xl border border-gold/20 bg-gold/5 p-8 text-center">
        <h2 className="text-lg font-semibold text-gold">Quality Assurance</h2>
        <p className="mt-3 text-sm leading-relaxed text-cream/60">
          All products undergo moisture content testing, visual inspection, and vacuum sealing
          before leaving our Lagos packing facility. We comply with international food export
          standards and provide full ingredient documentation for customs clearance.
        </p>
      </section>

      <div className="mt-10 text-center">
        <Link to="/build">
          <Button variant="secondary">Explore Our Products →</Button>
        </Link>
      </div>
    </div>
  )
}
