import { PageHeader } from '../components/ui/PageHeader'
import { PremiumCard } from '../components/ui/PremiumCard'
import { PageCta } from '../components/ui/PageCta'
import { ProductSourceCard } from '../components/sourcing/ProductSourceCard'
import { otherProductSources } from '../data/sourcing'

const catfishPillars = [
  {
    title: 'Sustainable farming',
    detail:
      'Catfish are sustainably farmed with minimal environmental impact and responsible resource management — supporting long-term aquaculture viability in Nigeria.',
  },
  {
    title: 'Fresh daily harvest',
    detail:
      'Fish are harvested fresh every day, minimizing time from farm to processing and preserving natural taste and integrity.',
  },
  {
    title: 'Premium quality selection',
    detail:
      'Each fish is carefully selected against stringent quality standards — only the best make it to our smokehouse and your box.',
  },
  {
    title: 'Full traceability',
    detail:
      'A clear chain of custody from Sambal Aqual farms in Osun State through our facility — transparency you can trust.',
  },
]

const qualityStandards = [
  {
    title: 'Water quality monitoring',
    detail: 'Regular monitoring ensures a healthy, safe environment for the fish throughout the farming cycle.',
  },
  {
    title: 'Biosecurity measures',
    detail:
      'Approved disease-management practices maintain a healthy farming environment in line with national aquaculture guidelines.',
  },
  {
    title: 'Certification alignment',
    detail:
      'Operations reflect Nigeria\'s evolving aquaculture standards — with ongoing efforts toward certification and sector-wide quality improvement.',
  },
]

const references = [
  { label: 'Sambal Aqual', href: 'https://sambalaqual.com' },
  {
    label: 'Aquaculture certification in Nigeria (ScienceDirect)',
    href: 'https://www.sciencedirect.com/science/article/pii/S0044848621014927',
  },
  {
    label: 'Water quality monitoring (FNAS Journals)',
    href: 'https://fnasjournals.com/index.php/FNAS-JBER/article/download/825/950',
  },
  {
    label: 'Nigeria National Aquaculture Strategy (FAOLEX)',
    href: 'https://faolex.fao.org/docs/pdf/nig189027.pdf',
  },
  {
    label: 'National Aquaculture Biosecurity Guidelines (FMLD)',
    href: 'https://fmld.gov.ng/media/documents/National_Aquaculture_Biosecurity_Guidelines-1.pdf',
  },
]

export function Sourcing() {
  return (
    <div className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-6 md:py-20">
        <PageHeader
          label="Traceability"
          title="Our Sourcing"
          lead="Five staples, verified partners across Nigeria — full traceability from farm and processor to your box."
        />

        <PremiumCard className="mt-14 p-8 md:p-10">
          <p className="text-label text-gold/70">Philosophy</p>
          <h2 className="mt-2 font-display text-2xl text-gold md:text-3xl">Farm-to-Box</h2>
          <p className="mt-5 text-body leading-relaxed text-cream/60">
            We work directly with NEPC-registered exporters, aquaculture farms, and agricultural
            partners across Nigeria. Every product in our catalog is tied to a named supplier with
            documented quality standards — so you know exactly where your staples come from.
          </p>
        </PremiumCard>

        <PremiumCard className="mt-10 overflow-hidden border-gold/20 p-0">
          <div className="border-b border-white/[0.06] bg-gradient-to-r from-gold/[0.08] to-transparent px-8 py-6 md:px-10">
            <p className="text-label text-gold/80">Smoked catfish</p>
            <h2 className="mt-2 font-display text-2xl text-gold md:text-3xl">
              Sambal Aqual
            </h2>
            <p className="mt-3 max-w-2xl text-body-sm leading-relaxed text-cream/60">
              Our sole catfish partner — sustainably farmed, freshly harvested, fully traceable
              from{' '}
              <a
                href="https://sambalaqual.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold transition hover:text-gold-light"
              >
                sambalaqual.com
              </a>
              .
            </p>
          </div>

          <div className="px-8 py-8 md:px-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl text-cream">Premium Nigerian Catfish</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-leaf">
                  Whole authentic smoked catfish
                </p>
              </div>
              <span className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-label text-gold">
                Osun State, Nigeria
              </span>
            </div>

            <p className="mt-5 text-body-sm leading-relaxed text-cream/55">
              Sambal Aqual is a dedicated aquaculture farm in Osun State, focused on delivering
              premium Nigerian catfish to local and global markets.
            </p>

            <h4 className="mt-8 text-label text-gold/70">Sourcing practices</h4>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {catfishPillars.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                  <p className="font-medium text-cream">{item.title}</p>
                  <p className="mt-2 text-body-sm leading-relaxed text-cream/50">{item.detail}</p>
                </div>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {qualityStandards.map((item) => (
                <li key={item.title} className="flex gap-3 text-body-sm text-cream/55">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  <span>
                    <span className="font-medium text-cream/80">{item.title}</span>
                    {' — '}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>

            <details className="mt-8 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
              <summary className="cursor-pointer text-sm font-medium text-cream/60 transition hover:text-gold">
                References & further reading
              </summary>
              <ul className="mt-3 space-y-2 border-t border-white/[0.06] pt-3">
                {references.map((ref) => (
                  <li key={ref.href}>
                    <a
                      href={ref.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gold/80 underline-offset-2 transition hover:text-gold hover:underline"
                    >
                      {ref.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </PremiumCard>

        <div className="mt-10 space-y-8">
          {otherProductSources.map((product) => (
            <ProductSourceCard key={product.id} product={product} />
          ))}
        </div>

        <PremiumCard className="mt-10 border-gold/20 bg-gradient-to-br from-gold/[0.06] to-transparent p-8 text-center md:p-10">
          <h2 className="font-display text-2xl text-gold">Packing & export standards</h2>
          <p className="mx-auto mt-4 max-w-xl text-body-sm leading-relaxed text-cream/60">
            After sourcing, all products undergo moisture content testing, visual inspection, and
            vacuum sealing before leaving our Lagos packing facility. Full ingredient documentation
            included for U.S. customs clearance.
          </p>
        </PremiumCard>

        <PageCta
          title="Taste the difference direct sourcing makes"
          description="Five staples, verified suppliers — all in one custom box."
          buttonLabel="Explore our products"
          buttonTo="/shop"
          secondaryLabel="Build your box"
          secondaryTo="/build"
        />
      </div>
    </div>
  )
}
