import { Layout } from './components/Layout'
import { Contact } from './sections/Contact'
import { ExperienceSection } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'
import { Skills } from './sections/Skills'
import { Testimonials } from './sections/Testimonials'

function App() {
  return (
    <Layout page="home">
      {(language) => (
        <>
          <Hero language={language} />
          <ExperienceSection language={language} />
          <Projects language={language} />
          <Skills language={language} />
          <Services language={language} />
          <Testimonials language={language} />
          <Contact language={language} />
        </>
      )}
    </Layout>
  )
}

export default App
