import { ArrowRight, DownloadSimple } from '@phosphor-icons/react'
import portrait from '../assets/jean-carlos-ortiz-portrait.png'
import { ContactLinks } from '../components/ContactLinks'
import { portfolioLinks } from '../config/links'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

interface HeroProps {
  language: Language
}

export function Hero({ language }: HeroProps) {
  const copy = translations[language].hero
  const cvButtonClassName =
    'inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-medium text-zinc-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-zinc-400'

  return (
    <main id="main-content">
      <section id="home" className="scroll-mt-24 px-4 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
        <div className="hero-panel dot-grid relative mx-auto max-w-272 overflow-hidden rounded-[1.75rem] border border-white/80 p-6 shadow-[0_22px_70px_-38px_rgba(24,24,27,0.35)] dark:border-white/10 sm:p-10 lg:px-14 lg:pb-10 lg:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-black/5 bg-white/60 px-3 py-1.5 text-[11px] text-zinc-600 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/45 dark:text-zinc-300 sm:text-sm">
                <span className="relative flex size-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span className="truncate">{copy.status} · FullStack Developer</span>
              </div>

              <h1 className="mt-6 max-w-3xl font-display text-[2.65rem] font-semibold leading-[0.98] tracking-tighter text-zinc-950 sm:text-6xl xl:text-7xl dark:text-white">
                {copy.greeting}{' '}
                <span className="font-normal text-zinc-500 dark:text-zinc-400">Jean Carlos Ortiz</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg sm:leading-8">
                {copy.bio.start}{' '}
                <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{copy.bio.primary}</strong>
                {copy.bio.experience}{' '}
                <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{copy.bio.secondary}</strong>
                {copy.bio.closing}{' '}
                <strong className="font-semibold text-zinc-800 dark:text-zinc-200">{copy.bio.years}</strong>.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] transition hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 dark:focus-visible:ring-offset-zinc-950"
                >
                  {copy.viewProjects}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                {portfolioLinks.cv ? (
                  <a
                    href={portfolioLinks.cv}
                    target="_blank"
                    rel="noreferrer"
                    data-cv-control
                    className={`${cvButtonClassName} hover:text-zinc-950 dark:hover:text-white`}
                  >
                    <DownloadSimple size={17} aria-hidden="true" />
                    {copy.downloadCv}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    data-cv-control
                    title={copy.cvPending}
                    className={`${cvButtonClassName} cursor-not-allowed opacity-70`}
                  >
                    <DownloadSimple size={17} aria-hidden="true" />
                    {copy.downloadCv}
                  </button>
                )}
              </div>

              <div className="mt-9">
                <ContactLinks compact />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-4 lg:col-span-5">
              <div className="portrait-card relative flex aspect-4/5 w-full max-w-xs items-center justify-center overflow-hidden rounded-3xl border border-white/85 shadow-xl dark:border-white/10">
                <img
                  src={portrait}
                  alt={copy.portrait}
                  width="1122"
                  height="1402"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="metrics-card grid w-full max-w-xs grid-cols-3 rounded-2xl border border-white/85 p-3 text-center shadow-sm backdrop-blur-xl dark:border-white/10">
                <div className="px-1">
                  <p className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">4+ yrs</p>
                  <p className="mt-1 text-[11px] leading-4 text-zinc-500 dark:text-zinc-300">{copy.years}</p>
                </div>
                <div className="border-x border-black/6 px-1 dark:border-white/10">
                  <p className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">3</p>
                  <p className="mt-1 text-[11px] leading-4 text-zinc-500 dark:text-zinc-300">{copy.projects}</p>
                </div>
                <div className="px-1">
                  <p className="font-display text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">100%</p>
                  <p className="mt-1 text-[11px] leading-4 text-zinc-500 dark:text-zinc-300">{copy.quality}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
