import { ArrowRight, DownloadSimple } from '@phosphor-icons/react'
import portrait from '../assets/jean-carlos-ortiz.jpg'
import { portfolioLinks } from '../config/links'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

export function Hero({ language }: { language: Language }) {
  const copy = translations[language].hero

  return (
    <section id="home" data-hero className="hero-bg -mt-[4.5rem] px-3 pt-[4.5rem] sm:px-6">
      <div className="mx-auto grid max-w-5xl items-center gap-14 px-3 py-14 sm:py-24 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-6xl leading-[0.98] font-semibold tracking-[-0.045em] text-heading sm:text-7xl lg:text-[5.5rem]">
            {copy.title} <span className="word block">{copy.name}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted">{copy.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-primary">
              {copy.primary}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#projects" className="btn btn-soft">
              {copy.secondary}
            </a>
            {portfolioLinks.cv ? (
              <a href={portfolioLinks.cv} target="_blank" rel="noreferrer" className="btn btn-text" data-cv-control>
                <DownloadSimple size={18} aria-hidden="true" />
                {copy.downloadCv}
              </a>
            ) : null}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="portrait-glow" aria-hidden="true" />
          <img
            src={portrait}
            alt={copy.portrait}
            width="456"
            height="552"
            fetchPriority="high"
            className="relative aspect-4/5 w-full rounded-hero object-cover shadow-[var(--shadow-lg)]"
          />
          {[
            ['React', 'top-10 -left-4'],
            ['Next.js', 'top-1/2 -right-4'],
            ['.NET', 'bottom-8 -left-3'],
          ].map(([label, position], index) => (
            <span
              key={label}
              className={`glass float absolute rounded-pill px-4 py-2 text-sm font-medium text-heading ${position}`}
              style={{ animationDelay: `${index * -2}s` }}
              aria-hidden="true"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
