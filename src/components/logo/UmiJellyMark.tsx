interface UmiJellyMarkProps {
  size?: number
  color?: string
  className?: string
}

export function UmiJellyMark({
  size = 48,
  color = 'currentColor',
  className,
}: UmiJellyMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Umi Jelly Logo Mark"
    >
      {/* Abstract Jellyfish Dome */}
      <path
        d="M8 26C8 16.0589 15.1634 8 24 8C32.8366 8 40 16.0589 40 26"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tentacle 1 - Left */}
      <path
        d="M14 26V30C14 32.2091 12.2091 34 10 34"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tentacle 2 - Center */}
      <path
        d="M24 26V36C24 38.2091 25.7909 40 28 40"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tentacle 3 - Right */}
      <path
        d="M34 26V30C34 32.2091 35.7909 34 38 34"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
