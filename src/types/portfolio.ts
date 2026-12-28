export type Language = 'es' | 'en'

export type LocalizedText = Record<Language, string>

export type ContactKind = 'email' | 'github' | 'linkedin' | 'whatsapp'

export interface Project {
  title: string
  description: LocalizedText
  stack: string[]
  image: string
  demoUrl: string
  codeUrl: string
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
