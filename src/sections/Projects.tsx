import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

interface ProjectsProps {
  language: Language
}

export function Projects({ language }: ProjectsProps) {
  const copy = translations[language].projects

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20 lg:py-14">
      <div className="mx-auto max-w-272">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} className="mb-9" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              language={language}
              demoLabel={copy.demo}
              codeLabel={copy.code}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
