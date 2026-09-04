import { ContactLinks } from '../components/ContactLinks'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

interface ContactProps {
  language: Language
}

export function Contact({ language }: ContactProps) {
  const copy = translations[language].contact

  return (
    <footer id="contact" className="scroll-mt-24 px-4 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:pt-14">
      <div className="contact-panel relative mx-auto max-w-272 overflow-hidden rounded-[1.75rem] border border-white/10 px-6 py-12 text-center text-white shadow-[0_28px_70px_-28px_rgba(0,0,0,0.7)] sm:px-10 sm:py-20">
        <div className="contact-glow" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 font-mono text-[11px] text-zinc-200">
            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="mt-5 max-w-lg font-display text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">{copy.title}</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">{copy.description}</p>
          <div className="mt-8">
            <ContactLinks inverse />
          </div>
        </div>

        <div className="relative mt-12 flex items-center justify-center border-t border-white/10 pt-5 text-center font-mono text-[10px] text-zinc-400">
          <p>© {new Date().getFullYear()} Jean Carlos Ortiz · {copy.rights}</p>
        </div>
      </div>
    </footer>
  )
}
