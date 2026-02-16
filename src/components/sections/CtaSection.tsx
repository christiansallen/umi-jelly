import { motion } from 'framer-motion'
import { UmiJellyMark } from '../logo/UmiJellyMark'
import { MotionReveal } from '../motion/MotionReveal'

export function CtaSection() {
  return (
    <section
      id="contact"
      className="relative bg-umi-ink text-white py-24 md:py-32 px-6 overflow-hidden"
    >
      {/* Large floating watermark */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none"
        animate={{ y: [0, -8, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      >
        <UmiJellyMark size={320} color="white" />
      </motion.div>

      <div className="relative max-w-2xl mx-auto text-center">
        <MotionReveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight">
            Let's Build Something That Works
          </h2>
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <p className="mt-6 text-lg text-slate-300 leading-relaxed">
            Have a GHL project that needs real engineering? Let's talk scope,
            timeline, and architecture.
          </p>
        </MotionReveal>
        <MotionReveal delay={0.2}>
          <a
            href="mailto:hello@umijelly.com"
            className="inline-flex items-center justify-center mt-10 bg-umi-coral text-white font-medium px-10 py-4 rounded-lg hover:bg-umi-coral-hover transition-colors text-lg"
          >
            Get in Touch
          </a>
        </MotionReveal>
      </div>
    </section>
  )
}
