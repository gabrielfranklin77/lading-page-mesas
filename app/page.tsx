import { SmoothScroll } from "@/components/smooth-scroll"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero-section"
import { StatsBar } from "@/components/stats-bar"
import { CreativesShowcase } from "@/components/creatives-showcase"
import { BentoGrid } from "@/components/features-grid"
import { FeatureShowcase } from "@/components/feature-showcase"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { FAQ } from "@/components/faq"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[oklch(0.07_0.01_260)]">
        <Navbar />
        <Hero />
        <StatsBar />
        <CreativesShowcase />
        <BentoGrid />
        <FeatureShowcase />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScroll>
  )
}
