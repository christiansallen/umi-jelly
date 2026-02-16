import { UmiJellyMark } from './UmiJellyMark'
import { UmiJellyWordmark } from './UmiJellyWordmark'

interface UmiJellyLockupProps {
  variant?: 'horizontal' | 'stacked'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: string
  showDescriptor?: boolean
  descriptor?: 'Studio' | 'Works'
  className?: string
}

export function UmiJellyLockup({
  variant = 'horizontal',
  size = 'md',
  color = 'currentColor',
  showDescriptor = false,
  descriptor = 'Studio',
  className = '',
}: UmiJellyLockupProps) {
  const markSizes = {
    sm: 24,
    md: 32,
    lg: 48,
    xl: 80,
  }

  const gapClasses = {
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4',
    xl: 'gap-6',
  }

  const isStacked = variant === 'stacked'

  return (
    <div
      className={`flex ${isStacked ? 'flex-col items-center text-center' : 'flex-row items-center'} ${gapClasses[size]} ${className}`}
      style={{ color }}
    >
      <UmiJellyMark size={markSizes[size]} color={color} />
      <UmiJellyWordmark
        size={size}
        color={color}
        showDescriptor={showDescriptor}
        descriptor={descriptor}
        className={isStacked ? 'items-center' : ''}
      />
    </div>
  )
}
