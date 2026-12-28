import { useState } from 'react'
import { Check, Copy, WhatsappLogo } from '@phosphor-icons/react'
import { ContactLinks } from '../components/ContactLinks'
import { contactEmail, whatsappUrl } from '../config/links'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

export function Contact({ language }: { language: Language }) {
  const copy = translations[language].contact
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    window.setTimeout(() => setStatus('idle'), 2500)
  }

  const copyLabel = { idle: copy.copy, copied: copy.copied, failed: copy.copyFailed }[status]

  return (
    <section id="contact" className="panel-wrap mt-24 sm:mt-36" aria-labelledby="contact-title">
      <div data-reveal className="cta panel inset grid justify-items-center gap-5 rounded-panel py-16 text-center sm:py-20">
        <h2 id="contact-title" className="section-title cta-title">
          {copy.title}
        </h2>
        <p className="max-w-sm text-lg leading-8 text-muted">{copy.description}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
            <WhatsappLogo size={18} aria-hidden="true" />
            {copy.write}
          </a>
          <button type="button" className="btn btn-soft" onClick={copyEmail}>
            {status === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>
        <ContactLinks />
      </div>
      <footer className="pt-10 text-center text-sm text-muted">© {new Date().getFullYear()} Jean Carlos Ortiz</footer>
    </section>
  )
}
