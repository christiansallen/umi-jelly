import { motion, useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { easings, durations } from './constants'

interface MotionRevealProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  distance?: number
  className?: string
}

const directionOffset = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
}

export function MotionReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = durations.normal,
  distance = 24,
  className,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const offset = directionOffset[direction]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: offset.x * distance, y: offset.y * distance }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : undefined}
      transition={{ duration, delay, ease: easings.smooth }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
