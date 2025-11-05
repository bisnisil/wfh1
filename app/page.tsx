"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Preloader } from "@/components/preloader"
import { HeroSection } from "@/components/hero-section"
import { IntroductionSection } from "@/components/introduction-section"
import { AirdropSlider } from "@/components/airdrop-slider"
import { ExchangesSection } from "@/components/exchanges-section"
import { ExploreMoreSection } from "@/components/explore-more-section"
import { PartnersUpdated } from "@/components/partners-updated"
import { PartnershipSection } from "@/components/partnership-section"
import { FAQ } from "@/components/faq"
import { ScrollProgress } from "@/components/scroll-progress"
import { PartnershipModal } from "@/components/partnership-modal"
import { getAirdropsByStatus } from "@/lib/airdrops"

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true)

  const activeAirdrops = getAirdropsByStatus("active")

  return (
    <>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      <ScrollProgress />
      <PartnershipModal />

      <Navbar />

      <HeroSection />

      <IntroductionSection />

      <AirdropSlider airdrops={activeAirdrops} />

      <ExploreMoreSection />

      <PartnersUpdated />

      <ExchangesSection />

      <section className="bg-background" id="faq">
        <FAQ />
      </section>

      <Footer />
    </>
  )
}
