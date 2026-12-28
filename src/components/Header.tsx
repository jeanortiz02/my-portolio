import { useEffect, useState } from 'react'
import { List, Moon, Sun, X } from '@phosphor-icons/react'
import logoWhite from '../assets/logo-white.svg'
import logo from '../assets/logo.svg'
import { portfolioLinks } from '../config/links'
import { translations } from '../data/translations'
import type { Language, Page } from '../types/portfolio'
import { withTransition } from '../utils/withTransition'

interface HeaderProps {
  page: Page
  language: Language
  onLanguageChange: (language: Language) => void
  theme: 'light' | 'dark'
  onThemeChange: () => void
}

const sections = ['experience', 'projects', 'about', 'contact'] as const

export function Header({ page, language, onLanguageChange, theme, onThemeChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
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
      // «Sobre mí» es otra página; el contacto existe en las dos.
      href={
        section === 'about' ? '/sobre-mi/' : section === 'contact' || page === 'home' ? `#${section}` : `/#${section}`
      }
      aria-current={section === 'about' && page === 'about' ? 'page' : undefined}
      className="nav-link"
      onClick={() => setMenuOpen(false)}
    >
      {copy.nav[section]}
    </a>
  ))

  return (
    <header className="panel-wrap relative z-50 pt-3">
      <div
        className="panel inset relative flex items-center justify-between gap-3 py-2"
      >
        <a href={page === 'home' ? '#home' : '/'} className="flex shrink-0 items-center gap-2 font-semibold text-heading" aria-label="Jean Carlos Ortiz">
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
          <a href={portfolioLinks.cv[language]} target="_blank" rel="noreferrer" className="btn btn-primary btn-cv max-sm:hidden" data-cv-control>
            CV
          </a>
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
            <a href={portfolioLinks.cv[language]} target="_blank" rel="noreferrer" className="nav-link sm:hidden">
              CV
            </a>
          </nav>
        ) : null}
      </div>
    </header>
  )
}
