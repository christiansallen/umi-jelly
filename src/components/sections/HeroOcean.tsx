import { motion } from 'framer-motion'

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const springUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 80, damping: 15 },
  },
}

export function HeroOcean() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-b from-white to-umi-cloud">
      {/* SVG path-drawing jellyfish */}
      <motion.svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20"
        width={320}
        height={320}
        viewBox="0 0 48 48"
        fill="none"
      >
        {/* Dome */}
        <motion.path
          d="M8 26C8 16.0589 15.1634 8 24 8C32.8366 8 40 16.0589 40 26"
          stroke="#FF6B6B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
        {/* Tentacle 1 - Left */}
        <motion.path
          d="M14 26V30C14 32.2091 12.2091 34 10 34"
          stroke="#FF6B6B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut', delay: 1.8 }}
        />
        {/* Tentacle 2 - Center */}
        <motion.path
          d="M24 26V36C24 38.2091 25.7909 40 28 40"
          stroke="#FF6B6B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: 'easeInOut', delay: 2.0 }}
        />
        {/* Tentacle 3 - Right */}
        <motion.path
          d="M34 26V30C34 32.2091 35.7909 34 38 34"
          stroke="#FF6B6B"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut', delay: 2.2 }}
        />
      </motion.svg>

      {/* Content */}
      <motion.div
        className="relative max-w-3xl mx-auto text-center z-10"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={springUp}>
          <span className="inline-block text-sm font-medium text-umi-coral bg-umi-coral/10 px-4 py-1.5 rounded-full mb-6">
            Automation Engineering
          </span>
        </motion.div>

        <motion.h1
          variants={springUp}
          className="text-4xl md:text-6xl font-bold text-umi-ink leading-tight tracking-tight"
        >
          Engineering for the GoHighLevel Ecosystem
        </motion.h1>

        <motion.p
          variants={springUp}
          className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto"
        >
          Marketplace apps and custom code solutions built with the rigor your
          business automation deserves.
        </motion.p>

        <motion.div
          variants={springUp}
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

      {/* Animated waves at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-40 pointer-events-none overflow-hidden">
        {/* Wave 1 - back */}
        <motion.svg
          className="absolute bottom-0 w-[200%] h-24"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          animate={{ x: [0, -720] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M0 64L60 58.7C120 53 240 43 360 42.7C480 43 600 53 720 58.7C840 64 960 64 1080 58.7C1200 53 1320 43 1380 37.3L1440 32V96H1380C1320 96 1200 96 1080 96C960 96 840 96 720 96C600 96 480 96 360 96C240 96 120 96 60 96H0V64Z"
            fill="#55D6C2"
            fillOpacity="0.12"
          />
        </motion.svg>

        {/* Wave 2 - middle */}
        <motion.svg
          className="absolute bottom-0 w-[200%] h-20"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          animate={{ x: [-720, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M0 48L60 42.7C120 37 240 27 360 32C480 37 600 59 720 64C840 69 960 59 1080 48C1200 37 1320 27 1380 21.3L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V48Z"
            fill="#55D6C2"
            fillOpacity="0.18"
          />
        </motion.svg>

        {/* Wave 3 - front */}
        <motion.svg
          className="absolute bottom-0 w-[200%] h-16"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          animate={{ x: [0, -720] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        >
          <path
            d="M0 32L60 37.3C120 43 240 53 360 53.3C480 53 600 43 720 37.3C840 32 960 32 1080 37.3C1200 43 1320 53 1380 58.7L1440 64V64H1380C1320 64 1200 64 1080 64C960 64 840 64 720 64C600 64 480 64 360 64C240 64 120 64 60 64H0V32Z"
            fill="#55D6C2"
            fillOpacity="0.25"
          />
        </motion.svg>
      </div>
    </section>
  )
}
