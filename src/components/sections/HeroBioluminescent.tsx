import { motion } from 'framer-motion'
import { UmiJellyMark } from '../logo/UmiJellyMark'
import { easings } from '../motion/constants'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easings.smooth },
  },
}

const particles = Array.from({ length: 25 }, (_, i) => ({
  x: `${5 + (i * 37 + 13) % 90}%`,
  y: `${10 + (i * 53 + 7) % 80}%`,
  size: 3 + (i % 4),
  color: i % 3 === 0 ? '#FF6B6B' : '#55D6C2',
  duration: 6 + (i % 5) * 2,
  delay: (i % 7) * 0.8,
}))

export function HeroBioluminescent() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-umi-ink">
      {/* Radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(85,214,194,0.08)_0%,_transparent_60%)]" />

      {/* Central jellyfish with glow pulse */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        animate={{
          scale: [1, 1.05, 1],
          filter: [
            'drop-shadow(0 0 40px rgba(85,214,194,0.3))',
            'drop-shadow(0 0 60px rgba(255,107,107,0.4))',
            'drop-shadow(0 0 40px rgba(85,214,194,0.3))',
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <UmiJellyMark size={280} color="#55D6C2" />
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
          <span className="inline-block text-sm font-medium text-umi-coral bg-umi-coral/10 px-4 py-1.5 rounded-full mb-6">
            Automation Engineering
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight"
          style={{ textShadow: '0 0 30px rgba(85,214,194,0.2)' }}
        >
          Engineering for the GoHighLevel Ecosystem
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto"
          style={{ textShadow: '0 0 20px rgba(85,214,194,0.1)' }}
        >
          Marketplace apps and custom code solutions built with the rigor your
          business automation deserves.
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
