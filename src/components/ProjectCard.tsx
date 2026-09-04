import { ArrowUpRight } from '@phosphor-icons/react'
import type { Language, Project } from '../types/portfolio'

const accentStyles = {
  emerald: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.55)]',
  blue: 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.55)]',
  amber: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.55)]',
}

interface ProjectCardProps {
  project: Project
  language: Language
  demoLabel: string
  codeLabel: string
}

export function ProjectCard({ project, language, demoLabel, codeLabel }: ProjectCardProps) {
  const [firstWord, ...rest] = project.wordmark.toUpperCase().split(' ')

  return (
    <article className="project-card group flex h-full flex-col rounded-3xl border border-white/75 p-4 shadow-[0_14px_40px_-24px_rgba(24,24,27,0.28)] transition duration-300 hover:-translate-y-1 hover:border-white dark:border-white/10 dark:hover:border-white/20 sm:p-5">
      <div className="project-visual flex h-44 flex-col justify-between rounded-2xl border border-white/80 p-4 shadow-inner dark:border-white/8">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate rounded-md border border-black/5 bg-white/75 px-2 py-1 font-mono text-[10px] text-zinc-600 shadow-sm dark:border-white/8 dark:bg-zinc-950/60 dark:text-zinc-300">
            {project.eyebrow}
          </span>
          <span className={`size-2 shrink-0 rounded-full ${accentStyles[project.accent]}`} aria-hidden="true" />
        </div>
        <p className="text-center font-display text-xl font-semibold tracking-tighter text-zinc-950 dark:text-zinc-100">
          {firstWord}{' '}
          {rest.length ? <span className="font-normal text-zinc-400">{rest.join(' ')}</span> : null}
        </p>
        <span className="text-right font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{project.version}</span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <h3 className="font-display text-lg font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white">{project.title}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{project.description[language]}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-black/7 bg-white/70 px-2 py-1 font-mono text-[10px] leading-4 text-zinc-700 dark:border-white/10 dark:bg-white/6 dark:text-zinc-300"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-black/6 pt-4 dark:border-white/8">
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
        >
          {demoLabel}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
        <a
          href={project.codeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/6 bg-white/60 px-3 py-2.5 text-xs font-medium text-zinc-700 transition hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
        >
          {codeLabel}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
