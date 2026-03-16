"use client"

import { HeroSection } from "@/components/sections/hero-section"
import { ProblemSection } from "@/components/sections/problem-section"
import { CasesSection } from "@/components/sections/cases-section"
import { MascotSection } from "@/components/sections/mascot-section"
import { StatsSection } from "@/components/sections/stats-section"
import { StrategySection } from "@/components/sections/strategy-section"
import { FooterSection } from "@/components/sections/footer-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <CasesSection />
      <MascotSection />
      <StatsSection />
      <StrategySection />
      <FooterSection />
    </main>
  )
}
