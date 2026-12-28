import { useEffect, useState } from 'react'
import { List, Moon, Sun, X } from '@phosphor-icons/react'
import logoWhite from '../assets/logo-white.svg'
import logo from '../assets/logo.svg'
import { translations } from '../data/translations'
import { useActiveSection } from '../hooks/useActiveSection'
import type { Language } from '../types/portfolio'
import { withTransition } from '../utils/withTransition'

interface HeaderProps {
  language: Language
  onLanguageChange: (language: Language) => void
  theme: 'light' | 'dark'
  onThemeChange: () => void
}

const sections = ['experience', 'projects', 'contact'] as const

export function Header({ language, onLanguageChange, theme, onThemeChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(sections)
  const copy = translations[language]

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const links = sections.map((section) => (
    <a
      key={section}
      href={`#${section}`}
      className="nav-link"
      aria-current={active === section ? 'location' : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {copy.nav[section]}
    </a>
  ))

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="glass relative mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-pill py-2 pr-2 pl-5">
        <a href="#home" className="shrink-0" aria-label="Jean Carlos Ortiz">
          <img src={theme === 'dark' ? logoWhite : logo} alt="" width="42" height="33" />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label={copy.nav.label}>
          {links}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="icon-button text-sm font-medium"
            onClick={() => withTransition(() => onLanguageChange(language === 'es' ? 'en' : 'es'))}
            aria-label={copy.nav.language}
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => withTransition(onThemeChange)}
            aria-label={theme === 'dark' ? copy.theme.light : copy.theme.dark}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="icon-button md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <List size={18} aria-hidden="true" />}
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="mobile-navigation"
            className="menu-panel menu-in absolute top-[calc(100%+0.5rem)] right-0 flex w-56 flex-col rounded-card p-3 md:hidden"
            aria-label={copy.nav.label}
          >
            {links}
          </nav>
        ) : null}
      </div>
    </header>
  )
}
