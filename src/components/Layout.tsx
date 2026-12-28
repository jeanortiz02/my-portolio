import { useEffect, type ReactNode } from 'react'
import { translations } from '../data/translations'
import { usePreferences } from '../hooks/usePreferences'
import { useReveal } from '../hooks/useReveal'
import type { Language, Page } from '../types/portfolio'
import { Header } from './Header'
import { ScrollTop } from './ScrollTop'

export function Layout({ page, children }: { page: Page; children: (language: Language) => ReactNode }) {
  const { language, setLanguage, theme, toggleTheme } = usePreferences()
  useReveal()

  // Al llegar desde otra página (/#projects) la sección aún no existe cuando el navegador busca el ancla.
  useEffect(() => {
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip pb-12">
      <a className="skip-link" href="#main-content">
        {translations[language].skip}
      </a>
      <Header
        page={page}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeChange={toggleTheme}
      />
      <main id="main-content" tabIndex={-1}>
        {children(language)}
      </main>
      <ScrollTop label={translations[language].toTop} />
    </div>
  )
}
