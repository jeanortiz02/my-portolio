import { ArrowElbowDownRight, BezierCurve, Code, Layout } from '@phosphor-icons/react'
import { SectionHeading } from '../components/SectionHeading'
import { services } from '../data/portfolio'
import { whatsappUrl } from '../config/links'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

const icons = { web: Layout, code: Code, graphic: BezierCurve }

export function Services({ language }: { language: Language }) {
  const copy = translations[language].services

  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <SectionHeading id="services-title" title={copy.title} />
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.kind]

          return (
            // El contenedor hace la entrada; la tarjeta queda libre para animarse en hover.
            <div key={service.kind} data-reveal>
              <article className={`service-card service-${service.kind} flex h-full flex-col rounded-card p-8 lg:p-10`}>
                <span className="service-icon" aria-hidden="true">
                  {service.kind === 'code' ? <Icon size={32} weight="bold" /> : <Icon size={56} weight="duotone" />}
                </span>
                <h3 className="mt-5 text-3xl font-light">{service.title[language]}</h3>
                <p className="mt-4 text-lg leading-8 font-light">{service.description[language]}</p>
                <ul className="mt-4 mb-6 flex-1">
                  {service.items.map((item) => (
                    <li key={item.en} className="border-b border-current/30 py-4 font-medium">
                      {item[language]}
                    </li>
                  ))}
                </ul>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn self-start">
                  <ArrowElbowDownRight size={18} aria-hidden="true" />
                  {copy.cta}
                </a>
              </article>
            </div>
          )
        })}
      </div>
    </section>
  )
}
