import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="relative h-px w-full overflow-visible">
      {/* Base line */}
      <motion.div
        className="absolute inset-x-0 h-px"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          background:
            'linear-gradient(to right, transparent, #55D6C2 30%, #FF6B6B 70%, transparent)',
          opacity: 0.3,
        }}
      />

      {/* Glow layer */}
      <motion.div
        className="absolute inset-x-0 -top-px h-[3px]"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          isInView ? { scaleX: 1, opacity: [0, 0.6, 0.3] } : undefined
        }
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          background:
            'linear-gradient(to right, transparent, #55D6C2 30%, #FF6B6B 70%, transparent)',
          filter: 'blur(3px)',
        }}
      />
    </div>
  )
}
