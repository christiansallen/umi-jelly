import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { SectionWrapper } from '../layout/SectionWrapper'
import { MotionReveal } from '../motion/MotionReveal'
import { MotionStagger, MotionStaggerItem } from '../motion/MotionStagger'

interface Project {
  title: string
  category: string
  description: string
  tags: string[]
}

const projects: readonly Project[] = [
  {
    title: 'Multi-Location Review Manager',
    category: 'Marketplace App',
    description:
      'Automated review request workflows across 200+ locations with smart throttling and response templates.',
    tags: ['GHL Marketplace', 'OAuth', 'Multi-location'],
  },
  {
    title: 'Custom Reporting Pipeline',
    category: 'Custom Code',
    description:
      'Nightly data aggregation from GHL, Google Ads, and Meta into a unified client-facing dashboard.',
    tags: ['Webhooks', 'REST API', 'Scheduled Jobs'],
  },
  {
    title: 'Lead Routing Engine',
    category: 'Systems Architecture',
    description:
      'Intelligent lead distribution based on capacity, geography, and performance scoring with real-time rebalancing.',
    tags: ['Custom Functions', 'Workflow Actions', 'Real-time'],
  },
] as const

export function WorkSection() {
  return (
    <SectionWrapper bg="white" id="work">
      <MotionReveal className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-umi-ink">
          Selected Work
        </h2>
        <p className="mt-4 text-slate-600 max-w-xl mx-auto">
          A sample of projects built with production-grade standards.
        </p>
      </MotionReveal>

      <MotionStagger className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <MotionStaggerItem key={project.title}>
            <motion.div
              className="group rounded-2xl border border-slate-100 overflow-hidden h-full flex flex-col"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="h-40 bg-umi-cloud flex items-center justify-center">
                <ExternalLink className="w-8 h-8 text-slate-300 group-hover:text-umi-coral transition-colors" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-medium text-umi-coral uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-semibold text-umi-ink mt-2 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-umi-cloud text-slate-500 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </SectionWrapper>
  )
}
