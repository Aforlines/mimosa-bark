import { Hero } from '@/components/hero'
import { OfferSection } from '@/components/offer-section'
import { PoliciesSection } from '@/components/policies-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { UsesSection } from '@/components/uses-section'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <UsesSection />
        <OfferSection />
        <PoliciesSection />
      </main>
      <SiteFooter />
    </>
  )
}
