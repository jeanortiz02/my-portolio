import { SectionHeading } from '../components/SectionHeading'
import { courses, education, experiences } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

interface ExperienceProps {
  language: Language
}

export function ExperienceSection({ language }: ExperienceProps) {
  const copy = translations[language].experience

  return (
    <section id="experience" className="scroll-mt-24 px-4 py-14 sm:px-8 sm:py-20 lg:py-14">
      <div className="mx-auto grid max-w-272 gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-8">
        <div>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} className="mb-8" />
          <div className="relative space-y-4 pl-7 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-black/10 dark:before:bg-white/10">
            {experiences.map((experience, index) => (
              <article
                key={experience.company}
                className="experience-card relative rounded-2xl border border-white/80 p-5 shadow-[0_14px_36px_-28px_rgba(24,24,27,0.35)] dark:border-white/10 sm:p-6"
              >
                <span
                  className={`absolute -left-[1.55rem] top-7 size-3 rounded-full border-[3px] border-[#f3f6f9] dark:border-[#0b0c0e] ${
                    index === 0 ? 'bg-zinc-950 dark:bg-white' : 'bg-zinc-400 dark:bg-zinc-600'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    {experience.period[language]}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {experience.location[language]}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {experience.role[language]}
                </h3>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-300">{experience.company}</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  {experience.highlights[language].map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-zinc-400" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow={copy.educationEyebrow} title={copy.educationTitle} className="mb-8" />
          <div className="space-y-4">
            {education.map((item) => (
              <article
                key={item.institution}
                className="experience-card rounded-2xl border border-white/80 p-5 shadow-[0_14px_36px_-28px_rgba(24,24,27,0.3)] dark:border-white/10"
              >
                <span
                  data-education-period
                  className="font-mono text-[10px] font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-500"
                >
                  {item.period[language]}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-zinc-950 dark:text-white">{item.degree[language]}</h3>
                <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-300">{item.institution}</p>
              </article>
            ))}

            <article className="experience-card rounded-2xl border border-white/80 p-5 shadow-[0_14px_36px_-28px_rgba(24,24,27,0.3)] dark:border-white/10">
              <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-700 dark:text-zinc-300">
                {copy.courses}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {courses.map((course) => (
                  <span
                    key={course.es}
                    className="rounded-lg border border-blue-200/80 bg-blue-50/80 px-3 py-2 font-mono text-[11px] leading-4 text-blue-950 shadow-[0_1px_2px_rgba(37,99,235,0.05)] dark:border-blue-400/20 dark:bg-blue-400/8 dark:text-blue-100"
                  >
                    {course[language]}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
