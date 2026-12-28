import { useEffect, useState } from 'react'
import { ArrowUp } from '@phosphor-icons/react'

/** Desliza hasta arriba con arranque y frenada suaves. Si la persona interviene, se detiene. */
function glideToTop() {
  const start = window.scrollY
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }

  // Más recorrido, algo más de tiempo, sin pasar de 1,4 s.
  const duration = Math.min(600 + start * 0.18, 1400)
  const startedAt = performance.now()
  const stops = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const
  let frame = 0
  const stop = () => {
    cancelAnimationFrame(frame)
    stops.forEach((event) => window.removeEventListener(event, stop))
  }
  const step = (now: number) => {
    const t = Math.min((now - startedAt) / duration, 1)
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
    window.scrollTo({ top: start * (1 - eased), behavior: 'instant' })
    if (t < 1) frame = requestAnimationFrame(step)
    else stop()
  }

  stops.forEach((event) => window.addEventListener(event, stop, { passive: true }))
  frame = requestAnimationFrame(step)
}

/** Círculo que se llena con el avance de la página y devuelve al inicio. */
export function ScrollTop({ label }: { label: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? Math.min(window.scrollY / total, 1) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const visible = progress > 0.04

  return (
    <button
      type="button"
      className={`scroll-top ${visible ? 'is-visible' : ''}`}
      onClick={glideToTop}
      aria-label={label}
      inert={!visible}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle className="scroll-top-track" cx="24" cy="24" r="22" />
        <circle
          className="scroll-top-ring"
          cx="24"
          cy="24"
          r="22"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - progress * 100}
        />
      </svg>
      <ArrowUp size={18} weight="bold" aria-hidden="true" />
    </button>
  )
}
