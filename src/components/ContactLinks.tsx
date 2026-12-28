import {
  BehanceLogo,
  EnvelopeSimple,
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react'
import { contactEmail } from '../config/links'
import type { ContactKind } from '../types/portfolio'

const contacts: Array<{ kind: ContactKind; href: string; label: string }> = [
  { kind: 'email', href: `mailto:${contactEmail}`, label: 'Email' },
  { kind: 'whatsapp', href: 'https://wa.me/18099569709', label: 'WhatsApp' },
  { kind: 'github', href: 'https://github.com/jeanortiz02', label: 'GitHub' },
  {
    kind: 'linkedin',
    href: 'https://www.linkedin.com/in/jean-carlos-ortiz-636119187/',
    label: 'LinkedIn',
  },
]

// Perfiles de diseño y redes: solo en «Sobre mí».
const socialContacts: typeof contacts = [
  { kind: 'behance', href: 'https://www.behance.net/jeancaortizp', label: 'Behance' },
  { kind: 'instagram', href: 'https://www.instagram.com/jeancarlosortiz02/', label: 'Instagram' },
]

const icons = {
  behance: BehanceLogo,
  instagram: InstagramLogo,
  email: EnvelopeSimple,
  whatsapp: WhatsappLogo,
  github: GithubLogo,
  linkedin: LinkedinLogo,
}

export function ContactLinks({ social = false }: { social?: boolean }) {
  return (
    <ul className="flex flex-wrap items-center gap-3">
      {(social ? [...contacts, ...socialContacts] : contacts).map(({ kind, href, label }) => {
        const Icon = icons[kind]
        const isExternal = href.startsWith('http')

        return (
          <li key={kind}>
            <a
              href={href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer' : undefined}
              aria-label={label}
              title={label}
              className="icon-button size-12"
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
