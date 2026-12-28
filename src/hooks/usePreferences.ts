import { useEffect, useState } from 'react'
import type { Language } from '../types/portfolio'

type Theme = 'light' | 'dark'

// Fondo blanco por defecto; el oscuro solo si la persona lo elige.
const themeKey = 'portfolio-theme-choice'

const getInitialTheme = (): Theme =>
  window.localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light'

// Solo se guarda cuando la persona cambia el idioma a mano.
const languageKey = 'portfolio-language-choice'

// Español por defecto; inglés solo si la persona lo elige.
const getInitialLanguage = (): Language =>
  window.localStorage.getItem(languageKey) === 'en' ? 'en' : 'es'

export function usePreferences() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  const setLanguage = (next: Language) => {
    window.localStorage.setItem(languageKey, next)
    setLanguageState(next)
  }

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b172b' : '#ffffff')
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return {
    language,
    setLanguage,
    theme,
    toggleTheme: () => {
      const next = theme === 'dark' ? 'light' : 'dark'
      window.localStorage.setItem(themeKey, next)
      setTheme(next)
    },
  }
}
