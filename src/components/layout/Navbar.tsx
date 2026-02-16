import { motion, useScroll, useTransform } from 'framer-motion'
import { UmiJellyLockup } from '../logo/UmiJellyLockup'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1])
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.08])

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(14, 23, 38, ${v * 0.85})`),
        borderBottom: useTransform(
          borderOpacity,
          (v) => `1px solid rgba(85, 214, 194, ${v})`
        ),
        backdropFilter: useTransform(bgOpacity, (v) =>
          v > 0.1 ? 'blur(12px)' : 'none'
        ),
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <a href="#" className="text-white">
          <UmiJellyLockup size="sm" color="white" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm font-medium bg-umi-coral text-white px-5 py-2.5 rounded-lg hover:bg-umi-coral-hover transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
