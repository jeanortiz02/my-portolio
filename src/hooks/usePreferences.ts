import { useEffect, useState } from 'react'
import type { Language } from '../types/portfolio'

type Theme = 'light' | 'dark'

const getInitialTheme = (): Theme => {
  const savedTheme = window.localStorage.getItem('portfolio-theme')

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return 'light'
}

const getInitialLanguage = (): Language => {
  const savedLanguage = window.localStorage.getItem('portfolio-language')

  if (savedLanguage === 'es' || savedLanguage === 'en') {
    return savedLanguage
  }

  return 'en'
}

export function usePreferences() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b172b' : '#ffffff')
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('portfolio-language', language)
  }, [language])

  return {
    language,
    setLanguage,
    theme,
    toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  }
}
