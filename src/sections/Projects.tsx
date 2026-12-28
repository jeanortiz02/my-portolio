import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

const tones = ['blue', 'slate', 'mist'] as const

export function Projects({ language }: { language: Language }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" title={translations[language].projects.title} />
      <div className="grid gap-x-7 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} language={language} tone={tones[index % tones.length]} />
        ))}
      </div>
    </section>
  )
}
