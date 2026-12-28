import { useEffect, useState } from 'react'
import type { Language } from '../types/portfolio'

type Theme = 'light' | 'dark'

// Fondo blanco por defecto; el oscuro solo si la persona lo elige.
const themeKey = 'portfolio-theme-choice'

const getInitialTheme = (): Theme =>
  window.localStorage.getItem(themeKey) === 'dark' ? 'dark' : 'light'

// Solo se guarda cuando la persona cambia el idioma a mano.
const languageKey = 'portfolio-language-choice'

const getInitialLanguage = (): Language => {
  const savedLanguage = window.localStorage.getItem(languageKey)

  if (savedLanguage === 'es' || savedLanguage === 'en') {
    return savedLanguage
  }

  // El primer idioma del navegador que la web tenga; si ninguno, inglés.
  const preferred = window.navigator.languages
    .map((tag) => tag.slice(0, 2).toLowerCase())
    .find((code): code is Language => code === 'es' || code === 'en')

  return preferred ?? 'en'
}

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
