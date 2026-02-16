import { Search, PenTool, Rocket } from 'lucide-react'
import { SectionWrapper } from '../layout/SectionWrapper'
import { MotionReveal } from '../motion/MotionReveal'
import { MotionStagger, MotionStaggerItem } from '../motion/MotionStagger'
import { TiltCard } from '../motion/TiltCard'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description:
      'We map your workflows, integrations, and edge cases to understand what needs to be built — and what doesn\'t.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Architecture',
    description:
      'Technical design before code. Data models, API contracts, and system diagrams so we build it right the first time.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Build & Ship',
    description:
      'Iterative development with staging environments, testing cycles, and a clean handoff you can maintain.',
  },
]

export function ProcessSection() {
  return (
    <SectionWrapper bg="deep" id="process">
      <MotionReveal className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          How We Work
        </h2>
        <p className="mt-4 text-slate-400 max-w-xl mx-auto">
          A straightforward process designed to minimize surprises and maximize
          working software.
        </p>
      </MotionReveal>

      <MotionStagger className="grid md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <MotionStaggerItem key={step.number}>
            <TiltCard className="relative bg-white/5 rounded-2xl p-8 border border-white/10">
              <span className="text-5xl font-bold text-umi-coral/10 absolute top-6 right-8">
                {step.number}
              </span>
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5">
                <step.icon className="w-6 h-6 text-umi-seafoam" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {step.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </TiltCard>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionWrapper>
  )
}
