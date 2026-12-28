import { Header } from './components/Header'
import { ScrollTop } from './components/ScrollTop'
import { translations } from './data/translations'
import { usePreferences } from './hooks/usePreferences'
import { useReveal } from './hooks/useReveal'
import { Contact } from './sections/Contact'
import { ExperienceSection } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

function App() {
  const { language, setLanguage, theme, toggleTheme } = usePreferences()
  useReveal()

  return (
    <div className="min-h-screen overflow-x-clip pb-12">
      <a className="skip-link" href="#main-content">
        {translations[language].skip}
      </a>
      <Header
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeChange={toggleTheme}
      />
      <main id="main-content" tabIndex={-1}>
        <Hero language={language} />
        <ExperienceSection language={language} />
        <Projects language={language} />
        <Skills language={language} />
        <Contact language={language} />
      </main>
      <ScrollTop label={translations[language].toTop} />
    </div>
  )
}

export default App
