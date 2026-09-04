export type Language = 'es' | 'en'

export type LocalizedText = Record<Language, string>

export type ContactKind = 'email' | 'github' | 'linkedin' | 'whatsapp'

export interface Project {
  title: string
  wordmark: string
  eyebrow: string
  version: string
  accent: 'emerald' | 'blue' | 'amber'
  description: LocalizedText
  stack: string[]
  demoUrl: string
  codeUrl: string
}

export interface SkillGroup {
  title: LocalizedText
  accent: 'cyan' | 'emerald' | 'indigo' | 'orange' | 'pink' | 'violet'
  skills: Array<string | LocalizedText>
}

export interface Experience {
  role: LocalizedText
  company: string
  period: LocalizedText
  location: LocalizedText
  highlights: Record<Language, string[]>
}

export interface Education {
  degree: LocalizedText
  institution: string
  period: LocalizedText
}
