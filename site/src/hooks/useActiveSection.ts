import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view so the header can mark it.
 * A section becomes active when its start reaches the top portion of the viewport.
 */
export function useActiveSection(ids: readonly string[], fallback: string): string {
  const [active, setActive] = useState(fallback)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element))
      .reverse()

    const update = () => {
      const fromTop = window.innerHeight * 0.25
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const section = atBottom
        ? elements[0]
        : elements.find((element) => element.getBoundingClientRect().top <= fromTop)
      setActive(section?.id ?? fallback)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids, fallback])

  return active
}
