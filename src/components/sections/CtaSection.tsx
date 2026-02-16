import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MotionReveal } from '../motion/MotionReveal'

const particles = Array.from({ length: 30 }, (_, i) => ({
  x: `${(i * 29 + 11) % 100}%`,
  y: `${(i * 43 + 17) % 100}%`,
  size: 2 + (i % 4),
  color: i % 3 === 0 ? '#FF6B6B' : '#55D6C2',
  duration: 5 + (i % 5) * 2,
  delay: (i % 8) * 0.6,
}))

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-[#060d16] text-white py-32 md:py-44 px-6 overflow-hidden"
    >
      {/* Parallax radial glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(85,214,194,0.08)_0%,_transparent_70%)]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[radial-gradient(ellipse_at_center,_rgba(255,107,107,0.05)_0%,_transparent_70%)]" />
      </motion.div>

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -30, -60],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}

      {/* Content */}
      <div className="relative max-w-2xl mx-auto text-center z-10">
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
          <motion.a
            href="mailto:hello@umijelly.com"
            className="inline-flex items-center justify-center mt-10 bg-umi-coral text-white font-medium px-10 py-4 rounded-lg text-lg"
            whileHover={{
              scale: 1.03,
              boxShadow:
                '0 0 20px rgba(255,107,107,0.4), 0 0 60px rgba(255,107,107,0.15)',
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Get in Touch
          </motion.a>
        </MotionReveal>
      </div>
    </section>
  )
}
