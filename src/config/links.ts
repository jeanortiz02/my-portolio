import type { LocalizedText } from '../types/portfolio'

interface PortfolioLinks {
  cv: LocalizedText
}

export const portfolioLinks: PortfolioLinks = {
  // Un CV por idioma: el botón abre el del idioma activo.
  cv: {
    es: 'https://drive.google.com/file/d/1iPBGS9dt2s9-H4DIUeY-s2Kf5u52hD8N/view?usp=sharing',
    en: 'https://drive.google.com/file/d/1RfhqkR1V_--je_M6O3KDkAG2oQ_KeYHC/view?usp=sharing',
  },
}

export const contactEmail = 'hello@jeancarlosortiz.com'

export const whatsappUrl = 'https://wa.me/18099569709'
