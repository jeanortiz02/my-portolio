import { ArrowUpRight } from '@phosphor-icons/react'
import { Collapsible } from '../components/Collapsible'
import { SectionHeading } from '../components/SectionHeading'
import { certification, courses, education, experiences } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

const row = 'timeline-item grid gap-2 pb-12 pl-8 md:grid-cols-[12rem_1fr] md:gap-8'

export function ExperienceSection({ language }: { language: Language }) {
  const copy = translations[language].experience

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <SectionHeading id="experience-title" title={copy.title} />
      <ol className="timeline">
        {experiences.map((job) => (
          <li key={job.company} className={row} data-reveal>
            <p className="text-sm text-accent">{job.period[language]}</p>
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-heading">{job.role[language]}</h3>
              <p className="text-muted">
                {job.company} · {job.location[language]}
              </p>
              <p className="mt-3 max-w-xl leading-7 text-body">{job.summary[language]}</p>
              <Collapsible label={copy.more} className="toggle-button mt-2">
                <ul className="grid max-w-xl list-disc gap-1.5 pt-3 pl-5 text-muted marker:text-accent">
                  {job.highlights[language].map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </Collapsible>
            </div>
          </li>
        ))}
      </ol>

      <h2 id="certification" className="section-title mt-20 mb-10" data-reveal>{copy.certification}</h2>
      <div data-reveal className="grid items-center gap-6 pl-8 md:grid-cols-[12rem_1fr] md:gap-8">
        <img
          src={certification.badge}
          alt=""
          width="480"
          height="480"
          loading="lazy"
          className="size-40 rounded-full bg-white p-2 md:size-48"
        />
        <div>
          <p className="text-sm text-accent">{certification.period[language]}</p>
          <h3 className="mt-1 text-3xl font-medium tracking-tight text-heading">{certification.name}</h3>
          <p className="text-muted">{certification.issuer}</p>
          <a href={certification.verifyUrl} target="_blank" rel="noreferrer" className="btn btn-outline mt-5">
            {copy.verify}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <h2 className="section-title mt-20 mb-10" data-reveal>{copy.education}</h2>
      <ol className="timeline">
        {education.map((item) => (
          <li key={item.institution} className={row} data-reveal>
            <p className="text-sm text-accent">{item.period[language]}</p>
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-heading">{item.degree[language]}</h3>
              <p className="text-muted">{item.institution}</p>
            </div>
          </li>
        ))}
      </ol>
      <div data-reveal className="grid gap-4 border-t border-line pt-8 pl-8 md:grid-cols-[12rem_1fr] md:gap-8">
        <h3 className="text-sm text-accent">{copy.courses}</h3>
        <ul className="flex flex-wrap gap-2">
          {courses.map((course) => (
            <li key={course.en} className="chip rounded-pill border border-line px-4 py-1.5 text-sm text-body">
              {course[language]}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
