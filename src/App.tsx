import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { ServicePillars } from './components/sections/ServicePillars'
import { WhySection } from './components/sections/WhySection'
import { ProcessSection } from './components/sections/ProcessSection'
import { WorkSection } from './components/sections/WorkSection'
import { CtaSection } from './components/sections/CtaSection'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-umi-coral selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <ServicePillars />
        <WhySection />
        <ProcessSection />
        <WorkSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
