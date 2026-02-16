import type { ReactNode } from 'react'

interface SectionWrapperProps {
  children: ReactNode
  bg?: 'white' | 'cloud' | 'ink' | 'deep'
  id?: string
  className?: string
}

const bgClasses = {
  white: 'bg-white text-slate-900',
  cloud: 'bg-umi-cloud text-slate-900',
  ink: 'bg-umi-ink text-white',
  deep: 'bg-[#0a1a2e] text-white',
}

export function SectionWrapper({
  children,
  bg = 'white',
  id,
  className = '',
}: SectionWrapperProps) {
  return (
    <section id={id} className={`py-20 md:py-28 px-6 ${bgClasses[bg]} ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  )
}
