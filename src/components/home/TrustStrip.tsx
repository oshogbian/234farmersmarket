function FreshIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4 4-6 8-6 12a6 6 0 0012 0c0-4-2-8-6-12z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15V3" />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3c2.5 2.8 4 6.2 4 9s-1.5 6.2-4 9M12 3c-2.5 2.8-4 6.2-4 9s1.5 6.2 4 9" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L5.7 21l2.3-7-6-4.6h7.6L12 2z" />
    </svg>
  )
}

function TruckIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 17h8M5 17H3v-5l2-4h9v9H8zM13 17h4l3-3V9h-5v8z" />
      <circle cx="7.5" cy="17.5" r="1.5" fill="currentColor" />
      <circle cx="17.5" cy="17.5" r="1.5" fill="currentColor" />
    </svg>
  )
}

const items = [
  {
    icon: FreshIcon,
    title: '100% Fresh',
    detail: 'Naturally dried, vacuum sealed for peak flavour and shelf life.',
  },
  {
    icon: GlobeIcon,
    title: 'International',
    detail: 'UK, US, Canada, UAE & Europe — customs-ready documentation included.',
  },
  {
    icon: StarIcon,
    title: 'Top Rated',
    detail: 'Trusted by diaspora families who refuse to compromise on taste.',
  },
  {
    icon: TruckIcon,
    title: 'Fast Delivery',
    detail: 'Dispatched within 2–3 business days from our Lagos facility.',
  },
]

export function TrustStrip() {
  return (
    <section className="relative bg-[#071510]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {items.map((item) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-sm transition duration-300 hover:border-gold/25 hover:from-white/[0.08]"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/[0.04] blur-2xl transition group-hover:bg-gold/[0.08]" />

              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-black/25 shadow-inner shadow-black/20">
                <item.icon />
              </div>

              <h3 className="relative mt-5 font-display text-xl text-cream">{item.title}</h3>
              <p className="relative mt-2 text-body-sm leading-relaxed text-cream/55">{item.detail}</p>

              <div className="relative mt-5 h-px w-10 bg-gold/40 transition-all duration-300 group-hover:w-16 group-hover:bg-gold/70" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
