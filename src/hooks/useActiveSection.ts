import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.35
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = atEnd
        ? ids[ids.length - 1]
        : [...ids].reverse().find((id) => {
            const section = document.getElementById(id)
            return section ? section.getBoundingClientRect().top <= marker : false
          })
      setActive(current ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}
