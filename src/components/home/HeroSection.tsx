import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function LeafIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4 4-6 8-6 12a6 6 0 0012 0c0-4-2-8-6-12z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15V3" />
    </svg>
  )
}

function SproutIcon() {
  return (
    <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V11M12 11C12 6 16 4 19 4c0 3-2 7-7 7zM12 11C12 6 8 4 5 4c0 3 2 7 7 7z" />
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

const valueProps = [
  { icon: LeafIcon, label: '100% Natural' },
  { icon: SproutIcon, label: 'Ethically Sourced' },
  { icon: TruckIcon, label: 'Nationwide Delivery' },
]

function HeroMedia({ reducedMotion }: { reducedMotion: boolean }) {
  if (reducedMotion) {
    return (
      <img
        src="/images/hero.png"
        alt=""
        className="block h-full w-full object-contain object-center"
        width={1024}
        height={576}
        fetchPriority="high"
        aria-hidden
      />
    )
  }

  return (
    <video
      className="block h-full w-full object-contain object-center"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
    >
      <source src="/videos/hero.mp4?v=do-not-add-description" type="video/mp4" />
    </video>
  )
}

function HeroContent({ stacked = false }: { stacked?: boolean }) {
  return (
    <>
      <h1 className="text-display-xl text-gold">
        Premium African
        <br />
        Essentials
      </h1>
      <p className={`text-lead mt-4 ${stacked ? 'max-w-none' : 'mt-5 max-w-sm'}`}>
        Carefully sourced. Naturally dried. Delivered to your door.
      </p>

      <Link to="/build" className={`mt-6 block ${stacked ? 'w-full' : 'mt-8 inline-block'}`}>
        <Button
          size="lg"
          className={`rounded-xl shadow-lg shadow-black/30 ${stacked ? 'w-full justify-center px-6' : 'px-10'}`}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          }
        >
          Build Your Own Box
        </Button>
      </Link>

      {stacked ? (
        <div className="mt-8 grid grid-cols-1 gap-3 min-[400px]:grid-cols-3">
          {valueProps.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 min-[400px]:flex-col min-[400px]:gap-2 min-[400px]:text-center"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-black/20">
                <item.icon />
              </div>
              <p className="text-label text-gold/90">{item.label}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="mt-10 hidden items-stretch sm:flex">
            {valueProps.map((item, index) => (
              <div key={item.label} className="flex items-center">
                {index > 0 && <div className="mx-4 h-10 w-px bg-gold/30 lg:mx-5" aria-hidden />}
                <div className="flex flex-col items-center gap-2 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-black/20 backdrop-blur-sm">
                    <item.icon />
                  </div>
                  <p className="text-label text-gold/90">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 sm:hidden">
            {valueProps.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-black/20 backdrop-blur-sm">
                  <item.icon />
                </div>
                <p className="text-label text-gold/90">{item.label}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  )
}

export function HeroSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="relative w-full overflow-hidden bg-[#071510]">
      {/* Mobile: stacked — video on top, copy below (no text-over-video overlap) */}
      <div className="md:hidden">
        <div className="relative mx-auto max-h-[40vh] min-h-[200px] w-full overflow-hidden bg-[#071510]">
          <HeroMedia reducedMotion={reducedMotion} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071510] to-transparent" />
        </div>
        <div className="px-5 pb-10 pt-6 safe-bottom">
          <HeroContent stacked />
        </div>
      </div>

      {/* Desktop / tablet: cinematic overlay */}
      <div className="relative hidden md:block">
        <div className="relative w-full">
          <HeroMedia reducedMotion={reducedMotion} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071510]/20 from-0% via-[#071510]/50 via-[45%] to-[#071510]/95 to-100%" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071510]/40 via-transparent to-transparent" />
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-8">
            <div className="max-w-md lg:max-w-lg">
              <HeroContent />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
