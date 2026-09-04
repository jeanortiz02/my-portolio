import { useEffect, useState } from 'react'
import { List, Moon, Sun, X } from '@phosphor-icons/react'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

interface HeaderProps {
  language: Language
  onLanguageChange: (language: Language) => void
  theme: 'light' | 'dark'
  onThemeChange: () => void
}

const anchors = [
  ['home', 'home'],
  ['projects', 'projects'],
  ['skills', 'skills'],
  ['experience', 'experience'],
  ['contact', 'contact'],
] as const

export function Header({ language, onLanguageChange, theme, onThemeChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const copy = translations[language]

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('hashchange', closeMenu)
    return () => window.removeEventListener('hashchange', closeMenu)
  }, [])

  return (
    <header className="sticky top-0 z-50 px-4 pb-2 pt-3 sm:px-8 sm:pt-4">
      <div className="glass-nav relative mx-auto flex w-fit max-w-full items-center gap-2 rounded-full border border-white/80 px-2 py-2 dark:border-white/10">
        <a
          href="#home"
          className="ml-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-display text-[11px] font-semibold text-white md:hidden dark:bg-white dark:text-zinc-950"
          aria-label="Jean Carlos Ortiz"
        >
          JC
        </a>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary navigation">
          {anchors.map(([key, anchor]) => (
            <a
              key={key}
              className="rounded-full px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-zinc-500 transition hover:bg-white/70 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/8 dark:hover:text-white"
              href={`#${anchor}`}
            >
              {copy.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 md:border-l md:border-black/8 md:pl-2 dark:md:border-white/10">
          <button
            type="button"
            onClick={() => onLanguageChange(language === 'es' ? 'en' : 'es')}
            className="h-8 min-w-9 rounded-full border border-black/6 bg-white/60 px-2 font-mono text-[11px] font-semibold text-zinc-700 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10"
            aria-label={language === 'es' ? 'Switch to English' : 'Cambiar a español'}
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            onClick={onThemeChange}
            className="flex size-8 items-center justify-center rounded-full border border-black/6 bg-white/60 text-zinc-600 shadow-sm transition hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-label={theme === 'dark' ? copy.theme.light : copy.theme.dark}
          >
            {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>
          <a
            href="#contact"
            className="hidden h-8 items-center rounded-full bg-zinc-950 px-3.5 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-zinc-800 sm:inline-flex dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
          >
            {copy.nav.cta}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex size-8 items-center justify-center rounded-full text-zinc-600 transition hover:bg-white/70 hover:text-zinc-950 md:hidden dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <List size={17} aria-hidden="true" />}
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-navigation"
            className="glass-nav absolute right-0 top-[calc(100%+0.6rem)] w-56 rounded-2xl border border-white/80 p-2 shadow-xl dark:border-white/10 md:hidden"
            aria-label="Mobile navigation"
          >
            {anchors.map(([key, anchor]) => (
              <a
                key={key}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-white/80 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/8 dark:hover:text-white"
                href={`#${anchor}`}
                onClick={() => setMenuOpen(false)}
              >
                {copy.nav[key]}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  )
}
