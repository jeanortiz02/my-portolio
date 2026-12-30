import { useEffect, useState, useSyncExternalStore } from 'react'
import type { Language } from '../types/portfolio'

type Theme = 'light' | 'dark'

// Por defecto manda el tema del dispositivo; solo se guarda si la persona lo cambia a mano.
const themeKey = 'portfolio-theme-choice'
const darkQuery = '(prefers-color-scheme: dark)'

const getSavedTheme = (): Theme | null => {
  const saved = window.localStorage.getItem(themeKey)
  return saved === 'light' || saved === 'dark' ? saved : null
}

const getDeviceTheme = (): Theme => (window.matchMedia(darkQuery).matches ? 'dark' : 'light')

const subscribeToDeviceTheme = (onChange: () => void) => {
  const media = window.matchMedia(darkQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

// Solo se guarda cuando la persona cambia el idioma a mano.
const languageKey = 'portfolio-language-choice'

// Español por defecto; inglés solo si la persona lo elige.
const getInitialLanguage = (): Language =>
  window.localStorage.getItem(languageKey) === 'en' ? 'en' : 'es'

export function usePreferences() {
  const [savedTheme, setSavedTheme] = useState<Theme | null>(getSavedTheme)
  const deviceTheme = useSyncExternalStore(subscribeToDeviceTheme, getDeviceTheme)
  const theme = savedTheme ?? deviceTheme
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
      setSavedTheme(next)
    },
  }
}
