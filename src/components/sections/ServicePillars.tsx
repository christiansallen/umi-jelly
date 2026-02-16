import { Blocks, Code2, Network } from 'lucide-react'
import { SectionWrapper } from '../layout/SectionWrapper'
import { MotionStagger, MotionStaggerItem } from '../motion/MotionStagger'
import { MotionReveal } from '../motion/MotionReveal'
import { TiltCard } from '../motion/TiltCard'

const services = [
  {
    icon: Blocks,
    title: 'Marketplace Apps',
    description:
      'Full-lifecycle GHL marketplace app development — from OAuth flows and API integration to listing approval and ongoing maintenance.',
  },
  {
    icon: Code2,
    title: 'Custom Code Solutions',
    description:
      'Workflow actions, custom functions, and webhook integrations that extend GHL beyond its native capabilities.',
  },
  {
    icon: Network,
    title: 'Systems Architecture',
    description:
      'Technical design for multi-location setups, complex automations, and integrations that need to scale reliably.',
  },
]

export function ServicePillars() {
  return (
    <SectionWrapper bg="deep" id="services">
      <MotionReveal className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          What We Build
        </h2>
        <p className="mt-4 text-slate-400 max-w-xl mx-auto">
          Specialized in the GoHighLevel ecosystem, from marketplace apps to
          deep platform integrations.
        </p>
      </MotionReveal>

      <MotionStagger className="grid md:grid-cols-3 gap-8">
        {services.map((service) => (
          <MotionStaggerItem key={service.title}>
            <TiltCard className="bg-white/5 rounded-2xl p-8 h-full border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-xl bg-umi-coral/15 flex items-center justify-center mb-5">
                <service.icon className="w-6 h-6 text-umi-coral" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </TiltCard>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionWrapper>
  )
}
