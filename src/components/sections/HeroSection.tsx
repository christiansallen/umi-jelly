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

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA0MCAwIEwgMCAwIDAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2UyZThmMCIgc3Ryb2tlLXdpZHRoPSIwLjUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')]"
    >
      {/* Floating jellyfish mark */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none"
        animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <UmiJellyMark size={400} color="#0E1726" />
      </motion.div>

      <motion.div
        className="relative max-w-3xl mx-auto text-center"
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
          className="text-4xl md:text-6xl font-bold text-umi-ink leading-tight tracking-tight"
        >
          Engineering for the GoHighLevel Ecosystem
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto"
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
            className="inline-flex items-center justify-center border border-slate-200 text-slate-700 font-medium px-8 py-3.5 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors text-base"
          >
            See Services
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
