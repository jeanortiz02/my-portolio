import { ArrowUpRight } from '@phosphor-icons/react'
import portrait from '../assets/jean-carlos-cutout.webp'
import { whatsappUrl } from '../config/links'
import { certification } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

export function Hero({ language }: { language: Language }) {
  const copy = translations[language].hero

  return (
    <section id="home" className="panel-wrap pt-10 lg:pt-32">
      <div data-reveal className="hero-panel panel relative rounded-panel lg:min-h-[30rem]">
        <div className="inset relative z-10 py-12 lg:max-w-[33rem] lg:py-16">
          <h1 className="text-5xl leading-[1.04] font-semibold tracking-[-0.035em] text-heading sm:text-6xl">
            {copy.title}
            <span className="word block">{copy.titleSecond}</span>
          </h1>
          <p className="mt-5 max-w-sm text-lg leading-7 text-muted">{copy.intro}</p>
          <a href="#certification" className="group mt-6 inline-flex items-center gap-3">
            <img src={certification.badge} alt="" width="64" height="64" className="size-16 rounded-full bg-white p-1" />
            <span>
              <span className="block text-sm text-muted">
                {copy.certified} {certification.issuer}
              </span>
              <span className="block font-medium text-heading underline-offset-4 group-hover:underline">
                {certification.name}
              </span>
            </span>
          </a>
          <div className="mt-8 flex flex-wrap gap-2">
            <a href="#projects" className="btn btn-primary">
              {copy.primary}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              {copy.secondary}
            </a>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {copy.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 text-sm text-muted">{stat.label}</dt>
                <dd className="text-3xl font-medium tracking-tight text-heading">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* La foto sobresale por arriba del panel y se recorta en sus bordes inferiores. */}
        <div className="relative -mt-6 overflow-hidden rounded-b-[var(--radius-panel)] lg:absolute lg:inset-x-0 lg:-top-24 lg:bottom-0 lg:mt-0">
          <img
            src={portrait}
            alt={copy.portrait}
            width="981"
            height="584"
            fetchPriority="high"
            className="relative left-1/2 block w-[120%] max-w-2xl -translate-x-1/2 lg:absolute lg:right-[-7rem] lg:bottom-0 lg:left-auto lg:w-[60rem] lg:max-w-none lg:translate-x-0"
          />
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="hero-note group relative z-10 m-3 flex items-center justify-between gap-6 rounded-card p-5 lg:absolute lg:right-20 lg:bottom-8 lg:m-0 lg:w-80"
        >
          <span>
            <span className="block font-medium">{copy.noteTitle}</span>
            <span className="mt-1 block text-sm leading-5 opacity-85">{copy.noteText}</span>
          </span>
          <span className="flex size-11 shrink-0 items-center justify-center rounded-inner bg-white text-[var(--blue-deep)] transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  )
}
