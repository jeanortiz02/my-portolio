import { Collapsible } from '../components/Collapsible'
import { SectionHeading } from '../components/SectionHeading'
import { skillGroups } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language, SkillGroup } from '../types/portfolio'

function SkillRow({ group, language }: { group: SkillGroup; language: Language }) {
  return (
    <div className="border-t border-line">
        <Collapsible label={group.title[language]} className="w-full py-5 text-xl font-light text-heading">
          <ul className="flex flex-wrap gap-2 pb-6">
            {group.skills.map((skill) => {
              const label = typeof skill === 'string' ? skill : skill[language]
              return (
                <li key={label} className="rounded-pill border border-line px-4 py-1.5 text-sm font-normal text-body">
                  {label}
                </li>
              )
            })}
          </ul>
        </Collapsible>
    </div>
  )
}

export function Skills({ language }: { language: Language }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="band-dark rounded-hero p-7 sm:p-14">
      <SectionHeading id="skills-title" title={translations[language].skills.title} />
      <div className="border-b border-line">
        {skillGroups.map((group) => (
          <SkillRow key={group.title.en} group={group} language={language} />
        ))}
      </div>
      </div>
    </section>
  )
}
