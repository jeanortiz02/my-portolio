import { Header } from './components/Header'
import { translations } from './data/translations'
import { usePreferences } from './hooks/usePreferences'
import { Contact } from './sections/Contact'
import { ExperienceSection } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

function App() {
  const { language, setLanguage, theme, toggleTheme } = usePreferences()

  return (
    <div className="min-h-screen overflow-hidden">
      <a className="skip-link" href="#main-content">
        {translations[language].skip}
      </a>
      <div className="ambient-background" aria-hidden="true" />
      <Header
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeChange={toggleTheme}
      />
      <Hero language={language} />
      <Projects language={language} />
      <Skills language={language} />
      <ExperienceSection language={language} />
      <Contact language={language} />
    </div>
  )
}

export default App
