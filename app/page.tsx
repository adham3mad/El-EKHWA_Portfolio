import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { RepairWorkSection } from '@/components/repair-work-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TrucksSection } from '@/components/trucks-section'
import { UnitsSection } from '@/components/units-section'
import { WorkshopSection } from '@/components/workshop-section'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <UnitsSection />
        <TrucksSection />
        <WorkshopSection />
        <RepairWorkSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
