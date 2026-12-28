import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { ArrowUpRight, CaretLeft, CaretRight, GithubLogo, Pause, Play, X } from '@phosphor-icons/react'
import { projects } from '../data/portfolio'
import { translations } from '../data/translations'
import type { Language, Project } from '../types/portfolio'

const videoId = (url = '') => (url ? new URL(url).searchParams.get('v') : '')

// Con cuenta de prueba, la app abre su login ya rellenado. Lo que va tras "#" no viaja al servidor.
const openUrl = ({ liveUrl, demoAccess, loginPath = '/login' }: Project) =>
  demoAccess ? `${new URL(loginPath, liveUrl)}#${new URLSearchParams(demoAccess)}` : liveUrl

export function Projects({ language }: { language: Language }) {
  const copy = translations[language].projects
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [rotate, setRotate] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches,
  )
  const [hold, setHold] = useState(false)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const touch = useRef({ x: 0, y: 0 })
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

  // El video se reproduce en la propia página; en móvil se desplaza hasta él.
  const togglePlay = () => {
    setRotate(false)
    setPlaying(!playing)
    if (!playing) playerRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  const move = (step: number) => choose((active + step + projects.length) % projects.length)

  // Deslizar la imagen hacia los lados cambia de proyecto (un gesto vertical sigue siendo scroll).
  const swipe = (event: TouchEvent) => {
    const dx = event.changedTouches[0].clientX - touch.current.x
    const dy = event.changedTouches[0].clientY - touch.current.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1)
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
      className="mt-24 sm:mt-36"
      aria-labelledby="projects-title"
    >
      <div
        data-reveal
        className="showcase py-16 sm:py-24"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setHold(false)}
      >
        <div className="shell flex flex-col">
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

          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-6 lg:order-last lg:mt-10 lg:mb-0" role="tablist" aria-label={copy.title} onKeyDown={handleKeys}>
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
                  className={`group cursor-pointer transition-all duration-300 max-sm:min-h-11 max-sm:rounded-pill max-sm:border max-sm:px-3 max-sm:text-center sm:text-left ${
                    selected ? 'max-sm:border-white max-sm:bg-white' : 'max-sm:border-white/40 sm:opacity-60 sm:hover:opacity-100'
                  }`}
                >
                  <span className="block h-1 overflow-hidden rounded-pill bg-white/25 max-sm:hidden">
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
                    className="mt-3 aspect-video w-full rounded-inner object-cover object-center transition-transform duration-300 group-hover:-translate-y-1 max-sm:hidden"
                  />
                  <span className={`block text-sm leading-5 sm:mt-3 sm:text-base sm:text-heading ${selected ? 'max-sm:font-medium max-sm:text-[var(--blue-deep)]' : 'text-heading'}`}>
                    {item.title}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            key={project.title}
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${active}`}
            className="showcase-in grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12"
          >
            <div
              ref={playerRef}
              onTouchStart={(event) => {
                touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
              }}
              onTouchEnd={swipe}
              className="relative aspect-video scroll-mt-24 overflow-hidden rounded-card bg-[var(--ink)] shadow-[0_40px_80px_-30px_rgb(11_23_43/0.8)]">
              {!project.videoUrl ? (
                <a
                  href={openUrl(project)}
                  target="_blank"
                  rel="noreferrer"
                  className="group block size-full"
                  aria-label={`${copy.live}: ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`${copy.imageAlt} ${project.title}`}
                    className="size-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                </a>
              ) : playing ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId(project.videoUrl)}?autoplay=1&rel=0`}
                  title={`${copy.demo}: ${project.title}`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="size-full"
                />
              ) : (
                <button
                  type="button"
                  className="group relative size-full cursor-pointer"
                  onClick={togglePlay}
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
              {!playing
                ? [
                    { step: -1, label: copy.previous, side: 'left-2', Icon: CaretLeft },
                    { step: 1, label: copy.next, side: 'right-2', Icon: CaretRight },
                  ].map(({ step, label, side, Icon }) => (
                    <button
                      key={step}
                      type="button"
                      className={`absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-pill bg-white text-[var(--blue-deep)] shadow-[var(--shadow-lg)] lg:hidden ${side}`}
                      onClick={() => move(step)}
                      aria-label={label}
                    >
                      <Icon size={18} weight="bold" aria-hidden="true" />
                    </button>
                  ))
                : null}
            </div>

            <div>
              <h3 className="text-4xl font-medium tracking-tight text-heading">{project.title}</h3>
              <p className="mt-4 text-lg leading-8 text-body">{project.description[language]}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <li key={technology} className="chip rounded-pill border border-line px-3 py-1 text-sm text-body">
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a href={openUrl(project)} target="_blank" rel="noreferrer" className="btn btn-primary">
                    {copy.live}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
                {project.videoUrl ? (
                  <button type="button" className="btn btn-primary" onClick={togglePlay}>
                    {playing ? copy.close : copy.demo}
                    {playing ? <X size={16} aria-hidden="true" /> : <Play size={14} weight="fill" aria-hidden="true" />}
                  </button>
                ) : null}
                {project.codeUrl ? (
                  <a href={project.codeUrl} target="_blank" rel="noreferrer" className="btn btn-soft">
                    <GithubLogo size={18} aria-hidden="true" />
                    {copy.code}
                  </a>
                ) : null}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
