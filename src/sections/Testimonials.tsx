import { Star } from '@phosphor-icons/react'
import { SectionHeading } from '../components/SectionHeading'
import { testimonials } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

// Tarjeta clara y tarjeta oscura, iguales en ambos temas.
const tones = ['testimonial-light', 'testimonial-dark']

export function Testimonials({ language }: { language: Language }) {
  const copy = translations[language].testimonials

  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-title">
      <SectionHeading id="testimonials-title" title={copy.title} />
      <div className="grid gap-5 lg:grid-cols-3">
        <div data-reveal className="flex flex-col justify-between gap-8 rounded-card border border-line p-8 lg:p-10">
          <h3 className="max-w-[12rem] text-3xl leading-tight font-light text-heading">{copy.lead}</h3>
          <p className="leading-7 text-body">{copy.text}</p>
        </div>
        {testimonials.map((item, index) => (
          <figure key={item.name} data-reveal className={`flex flex-col rounded-card p-8 lg:p-10 ${tones[index % tones.length]}`}>
            <div className="flex justify-center gap-4 text-[var(--blue)]" role="img" aria-label={copy.rating}>
              {Array.from({ length: 5 }, (_, star) => (
                <Star key={star} size={28} weight="fill" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="my-8 flex-1">
              <p className="leading-7">“{item.quote[language]}”</p>
            </blockquote>
            <figcaption className="flex items-center gap-4 border-t border-current/25 pt-6">
              <img src={item.photo} alt="" width="60" height="60" loading="lazy" className="size-15 rounded-full" />
              <span>
                <span className="block font-medium">{item.name}</span>
                <span className="block text-sm leading-5 opacity-75">{item.role[language]}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
