import { motion } from 'framer-motion'

const particles = Array.from({ length: 40 }, (_, i) => ({
  x: `${(i * 31 + 7) % 100}%`,
  y: `${(i * 47 + 13) % 100}%`,
  size: 2 + (i % 3),
  color: i % 4 === 0 ? '#FF6B6B' : '#55D6C2',
  duration: 8 + (i % 6) * 3,
  delay: (i % 9) * 0.7,
  drift: 15 + (i % 4) * 10,
}))

export function AmbientParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -p.drift, -(p.drift * 2)],
            x: [0, (i % 2 === 0 ? 1 : -1) * 8, 0],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        />
      ))}
    </div>
  )
}
