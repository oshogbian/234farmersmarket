import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

function SelectIcon() {
  return (
    <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
      <circle cx="8" cy="6" r="1.5" fill="currentColor" />
      <circle cx="14" cy="12" r="1.5" fill="currentColor" />
      <circle cx="10" cy="18" r="1.5" fill="currentColor" />
    </svg>
  )
}

function PackIcon() {
  return (
    <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8l-9-5-9 5 9 5 9-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8v8l9 5 9-5V8M12 13v8" />
    </svg>
  )
}

function DeliverIcon() {
  return (
    <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 18H3a1 1 0 01-1-1V8a1 1 0 011-1h12a1 1 0 011 1v2M5 18v2M19 18v2M5 18h14M19 18h2a1 1 0 001-1v-5h-4l-2-3H9" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  )
}

const steps = [
  {
    step: '01',
    icon: SelectIcon,
    title: 'Select',
    desc: 'Browse five premium staples and set the exact weight you need — by the kilogram, before it goes in your box.',
  },
  {
    step: '02',
    icon: PackIcon,
    title: 'Pack',
    desc: 'Watch each item drop into your branded delivery box in 3D. Adjust weights anytime before checkout.',
  },
  {
    step: '03',
    icon: DeliverIcon,
    title: 'Deliver',
    desc: 'We vacuum seal, document for customs, and ship worldwide. Shelf-stable goods that taste like home.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="relative bg-[#071510] py-16 md:py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-label text-gold/80">Simple process</p>
          <h2 className="text-display-md mt-3 text-gold">How it works</h2>
          <p className="text-lead mt-4">
            Three steps from pantry to doorstep — built for diaspora families who know exactly what they want.
          </p>
        </div>

        <div className="relative mt-14 lg:mt-16">
          <div
            className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-[3.25rem] hidden h-px bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10 lg:block"
            aria-hidden
          />

          <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {steps.map((item) => (
              <article
                key={item.step}
                className="relative flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-gold/20 bg-evergreen-light/50" />
                  <div className="absolute inset-1 rounded-full border border-gold/35 bg-black/30" />
                  <item.icon />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gold font-sans text-[10px] font-bold text-evergreen">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl text-cream">{item.title}</h3>
                <p className="mt-3 max-w-xs text-body-sm leading-relaxed text-cream/55">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link to="/build">
            <Button
              size="lg"
              className="rounded-xl px-10 shadow-lg shadow-black/25"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              }
            >
              Start building your box
            </Button>
          </Link>
          <Link to="/faq" className="text-sm text-cream/50 transition hover:text-gold">
            Questions? Read our FAQ
          </Link>
        </div>
      </div>
    </section>
  )
}
