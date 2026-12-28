import { flushSync } from 'react-dom'

/** Funde el cambio de tema o idioma cuando el navegador lo permite. */
export function withTransition(update: () => void) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update()
    return
  }
  document.startViewTransition(() => flushSync(update))
}
