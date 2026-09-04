import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react'
import type { ContactKind } from '../types/portfolio'

const contacts: Array<{ kind: ContactKind; href: string; label: string }> = [
  { kind: 'email', href: 'mailto:hello@jeancarlosortiz.com', label: 'Email' },
  { kind: 'whatsapp', href: 'https://wa.me/18099569709', label: 'WhatsApp' },
  { kind: 'github', href: 'https://github.com/jeanortiz02', label: 'GitHub' },
  {
    kind: 'linkedin',
    href: 'https://www.linkedin.com/in/jean-carlos-ortiz-636119187/',
    label: 'LinkedIn',
  },
]

const icons = {
  email: EnvelopeSimple,
  whatsapp: WhatsappLogo,
  github: GithubLogo,
  linkedin: LinkedinLogo,
}

interface ContactLinksProps {
  inverse?: boolean
  compact?: boolean
}

export function ContactLinks({ inverse = false, compact = false }: ContactLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Contact links">
      {contacts.map(({ kind, href, label }) => {
        const Icon = icons[kind]
        const isExternal = href.startsWith('http')

        return (
          <a
            key={kind}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            aria-label={label}
            title={label}
            className={`group inline-flex items-center justify-center rounded-xl border transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
              compact ? 'size-9' : 'size-11'
            } ${
              inverse
                ? 'border-white/15 bg-white/8 text-zinc-300 hover:border-white/30 hover:bg-white/14 hover:text-white focus-visible:ring-offset-zinc-950'
                : 'border-black/6 bg-white/60 text-zinc-600 shadow-sm hover:border-black/10 hover:bg-white hover:text-zinc-950 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-offset-zinc-950'
            }`}
          >
            <Icon size={compact ? 16 : 19} weight="regular" aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}
