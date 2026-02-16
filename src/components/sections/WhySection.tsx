import { ShieldCheck, TestTube2, GitBranch, FileCode2 } from 'lucide-react'
import { SectionWrapper } from '../layout/SectionWrapper'
import { MotionReveal } from '../motion/MotionReveal'
import { MotionStagger, MotionStaggerItem } from '../motion/MotionStagger'

const proofPoints = [
  {
    icon: ShieldCheck,
    title: 'Production-Grade Code',
    description: 'Typed, linted, and reviewed — not copy-pasted from a chatbot.',
  },
  {
    icon: TestTube2,
    title: 'Tested Edge Cases',
    description:
      'Error handling, rate limits, and retry logic that keeps automations running at 3AM.',
  },
  {
    icon: GitBranch,
    title: 'Version Controlled',
    description:
      'Git-managed source code you own, with proper branching and deployment pipelines.',
  },
  {
    icon: FileCode2,
    title: 'Documented & Maintainable',
    description:
      'Clean architecture another engineer can pick up, not spaghetti only the original author understands.',
  },
]

export function WhySection() {
  return (
    <SectionWrapper bg="white" id="why">
      <MotionReveal className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-umi-ink">
          Software Engineering, Not Vibe Coding
        </h2>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          There's a difference between something that works in a demo and
          something that works in production. We build the latter.
        </p>
      </MotionReveal>

      <MotionStagger className="grid sm:grid-cols-2 gap-8">
        {proofPoints.map((point) => (
          <MotionStaggerItem key={point.title}>
            <div className="flex gap-5">
              <div className="w-11 h-11 shrink-0 rounded-lg bg-umi-seafoam/15 flex items-center justify-center">
                <point.icon className="w-5 h-5 text-umi-seafoam" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-umi-ink mb-1">
                  {point.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            </div>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionWrapper>
  )
}
