import { HeroSection } from '../components/home/HeroSection'
import { TrustStrip } from '../components/home/TrustStrip'
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection'
import { HowItWorksSection } from '../components/home/HowItWorksSection'
import { HomeCtaSection } from '../components/home/HomeCtaSection'

export function Home() {
  return (
    <div>
      <HeroSection />
      <TrustStrip />
      <FeaturedProductsSection />
      <HowItWorksSection />
      <HomeCtaSection />
    </div>
  )
}
