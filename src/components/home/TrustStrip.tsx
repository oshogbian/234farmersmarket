const items = [
  { title: '100% Fresh', detail: 'Naturally dried goods' },
  { title: 'International', detail: 'Worldwide shipping' },
  { title: 'Top Rated', detail: 'Loved by diaspora' },
  { title: 'Fast Delivery', detail: '2–3 day dispatch' },
]

export function TrustStrip() {
  return (
    <section className="border-t border-white/5">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/5 bg-white/[0.03] sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.title}
              className="group relative bg-evergreen/40 px-6 py-7 transition-colors hover:bg-white/[0.03]"
            >
              <div className="mb-3 h-px w-8 bg-gold/50 transition-all group-hover:w-12 group-hover:bg-gold" />
              <p className="text-sm font-medium text-cream">{item.title}</p>
              <p className="mt-1 text-body-sm text-cream/40">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
