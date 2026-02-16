import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ServicePillars } from './components/sections/ServicePillars'
import { WhySection } from './components/sections/WhySection'
import { ProcessSection } from './components/sections/ProcessSection'
import { WorkSection } from './components/sections/WorkSection'
import { CtaSection } from './components/sections/CtaSection'
import { HeroDrift } from './components/sections/HeroDrift'
import { HeroBioluminescent } from './components/sections/HeroBioluminescent'
import { HeroOcean } from './components/sections/HeroOcean'
import { AmbientParticles } from './components/motion/AmbientParticles'
import { ScrollGlowLine } from './components/motion/ScrollGlowLine'
import { SectionDivider } from './components/motion/SectionDivider'

const heroRoutes: Record<string, () => React.JSX.Element> = {
  '/hero1': () => <HeroDrift />,
  '/hero2': () => <HeroBioluminescent />,
  '/hero3': () => <HeroOcean />,
}

export default function App() {
  const path = window.location.pathname
  const HeroPreview = heroRoutes[path]

  if (HeroPreview) {
    return (
      <div className="min-h-screen font-sans selection:bg-umi-coral selection:text-white">
        <HeroPreview />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-umi-ink font-sans text-white selection:bg-umi-coral selection:text-white">
      <AmbientParticles />
      <ScrollGlowLine />
      <Navbar />
      <main className="relative z-10">
        <HeroDrift />
        <SectionDivider />
        <ServicePillars />
        <SectionDivider />
        <WhySection />
        <SectionDivider />
        <ProcessSection />
        <SectionDivider />
        <WorkSection />
        <SectionDivider />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
