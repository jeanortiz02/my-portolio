import { ArrowUpRight, Play } from '@phosphor-icons/react'
import { translations } from '../data/translations'
import type { Language, Project } from '../types/portfolio'

interface ProjectCardProps {
  project: Project
  language: Language
  tone: 'blue' | 'slate' | 'mist'
}

export function ProjectCard({ project, language, tone }: ProjectCardProps) {
  const copy = translations[language].projects

  return (
    <article className="reveal group flex flex-col">
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        className={`project-stage project-${tone} block`}
        aria-label={`${copy.demo}: ${project.title}`}
      >
        <span className="relative block aspect-video overflow-hidden rounded-inner bg-[var(--ink)] shadow-[0_18px_36px_-14px_rgb(11_23_43/0.5)]">
          <img
            src={project.image}
            alt={`${copy.imageAlt} ${project.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-[rgb(11_23_43/0.35)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <span className="glass flex size-14 items-center justify-center rounded-pill text-white">
              <Play size={20} weight="fill" aria-hidden="true" />
            </span>
          </span>
        </span>
      </a>

      <h3 className="mt-5 text-2xl font-medium tracking-tight text-heading">{project.title}</h3>
      <p className="mt-2 leading-7 text-body">{project.description[language]}</p>
      <p className="mt-2 text-sm text-muted">{project.stack.join(' · ')}</p>

      <div className="mt-auto flex gap-5 pt-4">
        {[
          { href: project.demoUrl, label: copy.demo },
          { href: project.codeUrl, label: copy.code },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent hover:underline"
          >
            {link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  )
}
