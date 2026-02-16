import { UmiJellyLockup } from '../logo/UmiJellyLockup'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  return (
    <footer className="bg-umi-ink text-white py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <UmiJellyLockup size="md" color="white" />
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Umi Jelly. All rights reserved.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-slate-400">
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
