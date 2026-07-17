import { Link } from 'react-router-dom'
import { Button } from '../ui/Button'

export function HomeCtaSection() {
  return (
    <section className="relative overflow-hidden bg-evergreen py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_50%,_rgba(118,160,79,0.12),_transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,_rgba(212,175,55,0.1),_transparent_45%)]" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6">
        <p className="text-label text-leaf">Ready when you are</p>
        <h2 className="text-display-md mt-4 text-gold">
          Taste home, wherever you are
        </h2>
        <p className="text-lead mx-auto mt-4 max-w-lg">
          Build a custom box of smoked catfish, egusi, crayfish, peppers, and peeled beans — weighed, packed, and shipped to you.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/build">
            <Button size="lg" className="rounded-xl px-10">
              Build your box
            </Button>
          </Link>
          <Link to="/sourcing">
            <Button variant="secondary" size="lg" className="rounded-xl">
              Meet our farmers
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
