import { motion, useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { staggerContainer, fadeUp } from './constants'

interface MotionStaggerProps {
  children: ReactNode
  className?: string
}

export function MotionStagger({ children, className }: MotionStaggerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MotionStaggerItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div variants={fadeUp} className={className}>
      {children}
    </motion.div>
  )
}
