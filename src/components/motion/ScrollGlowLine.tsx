import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

export function ScrollGlowLine() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
  })
  const height = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const glowOpacity = useTransform(smoothProgress, [0, 0.1], [0, 1])

  return (
    <div className="fixed left-6 top-0 bottom-0 z-[60] pointer-events-none hidden md:block">
      {/* Track */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5" />

      {/* Glowing progress line */}
      <motion.div
        className="absolute left-0 top-0 w-px origin-top"
        style={{
          height,
          opacity: glowOpacity,
          background:
            'linear-gradient(to bottom, #55D6C2, #FF6B6B 60%, #55D6C2)',
          boxShadow:
            '0 0 8px rgba(85,214,194,0.6), 0 0 20px rgba(85,214,194,0.3)',
        }}
      />

      {/* Glow dot at the leading edge */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
        style={{
          top: height,
          opacity: glowOpacity,
          backgroundColor: '#55D6C2',
          boxShadow:
            '0 0 8px rgba(85,214,194,0.8), 0 0 24px rgba(85,214,194,0.5), 0 0 48px rgba(85,214,194,0.2)',
        }}
      />
    </div>
  )
}
