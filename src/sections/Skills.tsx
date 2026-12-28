import { useState } from 'react'
import { Collapsible } from '../components/Collapsible'
import { SectionHeading } from '../components/SectionHeading'
import { skillGroups } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language, SkillGroup } from '../types/portfolio'

interface SkillRowProps {
  group: SkillGroup
  language: Language
  open: boolean
  onToggle: () => void
}

function SkillRow({ group, language, open, onToggle }: SkillRowProps) {
  return (
    <div data-reveal className={`skill-row border-t border-line ${open ? 'is-open' : ''}`}>
        <Collapsible open={open} onToggle={onToggle} label={group.title[language]} className="toggle-row w-full py-4 text-xl font-light text-heading">
          <ul className="flex flex-wrap gap-2 pt-1 pb-6">
            {group.skills.map((skill) => {
              const label = typeof skill === 'string' ? skill : skill[language]
              return (
                <li key={label} className="chip rounded-pill border border-line px-4 py-1.5 text-sm font-normal text-body">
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
  // Solo una categoría abierta a la vez
  const [openGroup, setOpenGroup] = useState<string | null>(null)

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" title={translations[language].skills.title} />
      <div className="border-b border-line">
        {skillGroups.map((group) => (
          <SkillRow
            key={group.title.en}
            group={group}
            language={language}
            open={openGroup === group.title.en}
            onToggle={() => setOpenGroup((current) => (current === group.title.en ? null : group.title.en))}
          />
        ))}
      </div>
    </section>
  )
}
