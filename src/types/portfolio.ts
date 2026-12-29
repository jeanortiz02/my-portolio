export type Language = 'es' | 'en'

export type LocalizedText = Record<Language, string>

export type ContactKind = 'email' | 'github' | 'linkedin' | 'whatsapp' | 'behance' | 'instagram'

export type Page = 'home' | 'about'

export interface Project {
  title: string
  description: LocalizedText
  stack: string[]
  image: string
  /** App publicada. Si existe, es la acción principal. */
  liveUrl?: string
  videoUrl?: string
  codeUrl?: string
  /** Cuenta de prueba pública, sin datos reales. Se rellena en el login de la app. */
  demoAccess?: { email: string; password: string }
  /** Ruta del login cuando no es /login. */
  loginPath?: string
}

export interface SkillGroup {
  title: LocalizedText
  skills: Array<string | LocalizedText>
}

export interface Experience {
  role: LocalizedText
  company: string
  period: LocalizedText
  location: LocalizedText
  summary: LocalizedText
  highlights: Record<Language, string[]>
}

export interface Education {
  degree: LocalizedText
  institution: string
  period: LocalizedText
}

export interface Certification {
  name: string
  issuer: string
  badge: string
  period: LocalizedText
  /** Página pública donde se valida la credencial. */
  verifyUrl: string
}

export interface Testimonial {
  name: string
  role: LocalizedText
  quote: LocalizedText
  photo: string
}

export interface Service {
  kind: 'web' | 'code' | 'graphic'
  title: LocalizedText
  description: LocalizedText
  items: LocalizedText[]
}
