import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { copy, type Lang } from '../content'
import type { Copy } from '../content/types'

type Theme = 'light' | 'dark'

interface SiteContextValue {
  lang: Lang
  theme: Theme
  toggleTheme: () => void
  t: Copy
}

const SiteContext = createContext<SiteContextValue | null>(null)

function initialTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function SiteProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    setTheme(initialTheme())
  }, [])

  const toggleTheme = useCallback(() => {
    const next = initialTheme() === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.toggle('dark', next === 'dark')
    root.style.colorScheme = next
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<SiteContextValue>(
    () => ({ theme, toggleTheme, lang, t: copy[lang] }),
    [theme, toggleTheme, lang],
  )

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

export function useSite(): SiteContextValue {
  const context = useContext(SiteContext)
  if (!context) throw new Error('useSite must be used inside <SiteProvider>')
  return context
}
