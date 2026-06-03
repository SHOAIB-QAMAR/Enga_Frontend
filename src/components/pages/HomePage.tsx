import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Services } from "@/components/sections/Services"
import { Ecosystem } from "@/components/sections/Ecosystem"
import { IntelligenceEdge } from "@/components/sections/IntelligenceEdge"

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Offset for fixed navbar */}
        <Hero />
        <Services />
        <Ecosystem />
        <IntelligenceEdge />
      </main>

      <Footer />
    </div>
  )
}
