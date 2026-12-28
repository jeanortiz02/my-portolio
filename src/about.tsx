import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Layout } from './components/Layout'
import './index.css'
import { About } from './sections/About'
import { Contact } from './sections/Contact'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Layout page="about">
      {(language) => (
        <>
          <About language={language} />
          <Contact language={language} />
        </>
      )}
    </Layout>
  </StrictMode>,
)
