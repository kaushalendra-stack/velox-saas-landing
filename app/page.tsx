import MagicNavbar from '@/components/MagicNavbar'
import MagicHero from '@/components/MagicHero'
import MagicFeatures from '@/components/MagicFeatures'
import MagicPricing from '@/components/MagicPricing'
import MagicTestimonials from '@/components/MagicTestimonials'
import MagicFAQ from '@/components/MagicFAQ'
import MagicCTA from '@/components/MagicCTA'
import MagicFooter from '@/components/MagicFooter'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#09090b]">
      <MagicNavbar />
      <MagicHero />
      <MagicFeatures />
      <MagicPricing />
      <MagicTestimonials />
      <MagicFAQ />
      <MagicCTA />
      <MagicFooter />
    </main>
  )
}
