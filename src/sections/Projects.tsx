import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, GithubLogo, Pause, Play } from '@phosphor-icons/react'
import { projects } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

const videoId = (url: string) => new URL(url).searchParams.get('v')

export function Projects({ language }: { language: Language }) {
  const copy = translations[language].projects
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [rotate, setRotate] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const project = projects[active]

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.35,
    })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const show = (index: number) => {
    setActive(index)
    setPlaying(false)
  }

  // Cuando la persona elige un proyecto, la rotación se detiene.
  const choose = (index: number) => {
    show(index)
    setRotate(false)
  }

  const handleKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + projects.length) % projects.length
    choose(next)
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="panel-wrap mt-24 sm:mt-36"
      aria-labelledby="projects-title"
    >
      <div
        data-reveal
        className="showcase panel inset rounded-panel py-14 sm:py-20"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setHold(false)}
      >
        <div>
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 id="projects-title" className="section-title">
              {copy.title}
            </h2>
            <button
              type="button"
              className="icon-button shrink-0"
              onClick={() => setRotate((value) => !value)}
              aria-label={rotate ? copy.pause : copy.resume}
            >
              {rotate ? <Pause size={16} weight="fill" aria-hidden="true" /> : <Play size={16} weight="fill" aria-hidden="true" />}
            </button>
          </div>

          <div
            key={project.title}
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${active}`}
            className="showcase-in grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12"
          >
            <div className="relative aspect-video overflow-hidden rounded-card bg-[var(--ink)] shadow-[0_40px_80px_-30px_rgb(11_23_43/0.8)]">
              {playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId(project.demoUrl)}?autoplay=1&rel=0`}
                  title={`${copy.demo}: ${project.title}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="size-full"
                />
              ) : (
                <button
                  type="button"
                  className="group relative size-full cursor-pointer"
                  onClick={() => {
                    setPlaying(true)
                    setRotate(false)
                  }}
                  aria-label={`${copy.demo}: ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`${copy.imageAlt} ${project.title}`}
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[rgb(11_23_43/0.25)]">
                    <span className="play-button flex size-20 items-center justify-center rounded-pill">
                      <Play size={28} weight="fill" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div>
              <h3 className="text-4xl font-medium tracking-tight text-heading">{project.title}</h3>
              <p className="mt-4 text-lg leading-8 text-body">{project.description[language]}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <li key={technology} className="rounded-pill border border-line px-3 py-1 text-sm text-body">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  {copy.demo}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={project.codeUrl} target="_blank" rel="noreferrer" className="btn btn-soft">
                  <GithubLogo size={18} aria-hidden="true" />
                  {copy.code}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6" role="tablist" aria-label={copy.title} onKeyDown={handleKeys}>
            {projects.map((item, index) => {
              const selected = index === active
              return (
                <button
                  key={item.title}
                  id={`project-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="project-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(index)}
                  className={`group cursor-pointer text-left transition-opacity duration-300 ${selected ? '' : 'opacity-60 hover:opacity-100'}`}
                >
                  <span className="block h-1 overflow-hidden rounded-pill bg-white/25">
                    {selected ? (
                      <span
                        className={`block h-full bg-white ${rotate ? 'progress' : ''}`}
                        style={{ animationPlayState: hold || !visible ? 'paused' : 'running' }}
                        onAnimationEnd={() => show((active + 1) % projects.length)}
                      />
                    ) : null}
                  </span>
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="mt-3 aspect-video w-full rounded-inner object-cover transition-transform duration-300 group-hover:-translate-y-1 max-sm:hidden"
                  />
                  <span className="mt-3 block text-sm leading-5 text-heading sm:text-base">{item.title}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
