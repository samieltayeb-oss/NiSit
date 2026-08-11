import type { Metadata } from 'next'
import { META } from '@/lib/constants'
import Hero from '@/components/sections/Hero'
import TrustStrip from '@/components/sections/TrustStrip'
import LifeStagesPinned from '@/components/sections/LifeStagesPinned'
import ServicesEcosystem from '@/components/sections/ServicesEcosystem'
import JourneyTimeline from '@/components/sections/JourneyTimeline'
import WhyNisit from '@/components/sections/WhyNisit'
import FundingExplainer from '@/components/sections/FundingExplainer'
import CTASection from '@/components/sections/CTASection'

export const metadata: Metadata = {
  title: META.home.title,
  description: META.home.description,
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="relative z-10 bg-[#fdf8f5] rounded-t-[2.5rem] md:rounded-t-[4rem] overflow-hidden shadow-[0_-20px_40px_rgba(0,0,0,0.1)] pt-4 pb-4">
        <TrustStrip />
        <LifeStagesPinned />
        <ServicesEcosystem />
        <JourneyTimeline />
        <WhyNisit />
        <FundingExplainer />
        <CTASection
          variant="green"
          overline="Take the first step"
          headline="A conversation costs nothing. The right support changes everything."
          subtext="Tell us about your family's situation. We'll listen, and we'll find the right path forward — together."
          primaryCta={{ label: 'Book a Free Consultation', href: '/contact' }}
          secondaryCta={{ label: 'Explore Our Services', href: '/services' }}
          showPhone
        />
      </div>
    </>
  )
}
