import { skillGroups } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

const accentStyles = {
  cyan: 'bg-cyan-500',
  emerald: 'bg-emerald-500',
  indigo: 'bg-indigo-500',
  orange: 'bg-orange-500',
  pink: 'bg-pink-500',
  violet: 'bg-violet-500',
}

interface SkillsProps {
  language: Language
}

export function Skills({ language }: SkillsProps) {
  const copy = translations[language].skills

  return (
    <section id="skills" className="scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20 lg:py-14">
      <div className="skills-panel mx-auto max-w-272 rounded-[1.75rem] border border-white/80 p-6 shadow-[0_22px_70px_-42px_rgba(24,24,27,0.35)] dark:border-white/10 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {copy.eyebrow}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-[-0.035em] text-zinc-950 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-300">{copy.description}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title.es}
              className="skill-card min-h-[10.5rem] rounded-2xl border border-white/80 p-5 shadow-[0_12px_32px_-24px_rgba(24,24,27,0.25)] dark:border-white/8"
            >
              <div className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${accentStyles[group.accent]}`} aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">{group.title[language]}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.title[language]}>
                {group.skills.map((skill) => (
                  <li
                    key={typeof skill === 'string' ? skill : skill.es}
                    className="rounded-lg border border-black/7 bg-white/75 px-2.5 py-1.5 font-mono text-[11px] leading-4 text-zinc-700 shadow-[0_1px_2px_rgba(24,24,27,0.04)] dark:border-white/10 dark:bg-white/6 dark:text-zinc-200"
                  >
                    {typeof skill === 'string' ? skill : skill[language]}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
