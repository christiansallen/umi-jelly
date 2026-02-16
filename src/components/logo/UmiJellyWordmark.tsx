interface UmiJellyWordmarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: string
  className?: string
  showDescriptor?: boolean
  descriptor?: 'Studio' | 'Works'
}

export function UmiJellyWordmark({
  size = 'md',
  color = 'currentColor',
  className = '',
  showDescriptor = false,
  descriptor = 'Studio',
}: UmiJellyWordmarkProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl',
  }

  const descriptorSizeClasses = {
    sm: 'text-[0.6rem]',
    md: 'text-xs',
    lg: 'text-sm',
    xl: 'text-base',
  }

  return (
    <div
      className={`flex flex-col items-start leading-none ${className}`}
      style={{ color }}
    >
      <div className={`font-sans tracking-tight ${sizeClasses[size]}`}>
        <span className="font-semibold">Umi</span>
        <span className="font-medium ml-[0.15em]">Jelly</span>
      </div>
      {showDescriptor && (
        <span
          className={`uppercase tracking-[0.2em] font-medium opacity-60 mt-1 ${descriptorSizeClasses[size]}`}
        >
          {descriptor}
        </span>
      )}
    </div>
  )
}
