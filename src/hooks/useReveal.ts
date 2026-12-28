import { useLayoutEffect } from 'react'

/**
 * Muestra cada [data-reveal] cuando entra en pantalla. Sin JavaScript o con
 * "reducir movimiento" el contenido se ve siempre, sin animación.
 */
export function useReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          ;(entry.target as HTMLElement).dataset.shown = 'true'
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element))
    document.documentElement.classList.add('reveal-ready')

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-ready')
    }
  }, [])
}
