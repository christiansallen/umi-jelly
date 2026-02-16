import { motion } from 'framer-motion'
import { UmiJellyMark } from '../logo/UmiJellyMark'
import { easings } from '../motion/constants'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easings.smooth },
  },
}

const particles = Array.from({ length: 15 }, (_, i) => ({
  x: `${5 + (i * 37 + 13) % 90}%`,
  y: `${10 + (i * 53 + 7) % 80}%`,
  size: 3 + (i % 4),
  color: i % 3 === 0 ? '#FF6B6B' : '#55D6C2',
  duration: 6 + (i % 5) * 2,
  delay: (i % 7) * 0.8,
}))

const jellyfish = [
  { size: 50, x: '5%', y: '20%', opacity: 0.15, duration: 24, delay: 0, glow: 15 },
  { size: 80, x: '88%', y: '65%', opacity: 0.12, duration: 28, delay: 3, glow: 20 },
  { size: 35, x: '92%', y: '15%', opacity: 0.1, duration: 22, delay: 1.5, glow: 12 },
]

export function HeroDrift() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-t from-[#060d16] via-umi-ink to-[#0a1a2e]">
      {/* Subtle jellyfish accents — edges only */}
      {jellyfish.map((jf, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: jf.x, top: jf.y }}
          animate={{
            y: [0, -15, 5, -10, 0],
            x: [0, 8, -5, 4, 0],
            opacity: [jf.opacity, jf.opacity * 1.2, jf.opacity * 0.8, jf.opacity],
            filter: [
              `drop-shadow(0 0 ${jf.glow}px rgba(85,214,194,0.3))`,
              `drop-shadow(0 0 ${jf.glow * 1.3}px rgba(85,214,194,0.4))`,
              `drop-shadow(0 0 ${jf.glow}px rgba(85,214,194,0.3))`,
            ],
          }}
          transition={{
            duration: jf.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: jf.delay,
          }}
        >
          <UmiJellyMark size={jf.size} color="#55D6C2" />
        </motion.div>
      ))}

      {/* Floating particles */}
      {particles.map((p, i) => (
        <motion.div
          key={`p-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -40, -80],
            opacity: [0, 0.6, 0],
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
      <motion.div
        className="relative max-w-3xl mx-auto text-center z-10"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp}>
          <span className="inline-block text-sm font-medium text-umi-seafoam bg-umi-seafoam/10 px-4 py-1.5 rounded-full mb-6">
            GoHighLevel Development
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight"
        >
          Custom Code for GHL That Actually Works in Production
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto"
        >
          Marketplace apps, workflow integrations, and automation systems — typed, tested, and built to run at 3 AM without you.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center bg-umi-coral text-white font-medium px-8 py-3.5 rounded-lg hover:bg-umi-coral-hover transition-colors text-base"
          >
            Let's Talk
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center border border-white/20 text-white font-medium px-8 py-3.5 rounded-lg hover:border-white/40 hover:bg-white/5 transition-colors text-base"
          >
            See Services
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
