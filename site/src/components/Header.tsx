import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { useActiveSection } from '../hooks/useActiveSection'
import type { Lang } from '../content'

const sectionIds = ['doorpi', 'about', 'work', 'experience', 'github', 'contact'] as const

export function Header() {
  const { t, lang, theme, toggleTheme } = useSite()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(sectionIds, 'top')

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-base">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-baseline gap-2.5">
          <span className="display text-[15px] tracking-[-0.02em] text-ink">AV</span>
          <span className="hidden text-[13px] text-muted min-[360px]:inline min-[768px]:hidden min-[900px]:inline">Adriano Vicentini Júnior</span>
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label={t.nav.primary}>
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`border-b pb-0.5 text-[13px] transition-colors ${
                active === id
                  ? 'border-action text-action'
                  : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div
            className="mono flex items-center gap-1 text-[10px] tracking-[0.08em]"
            role="group"
            aria-label={t.meta.switchLabel}
          >
            {(['pt', 'en'] as Lang[]).map((code, index) => (
              <span key={code} className="flex items-center gap-1">
                {index > 0 ? (
                  <span className="text-line-strong" aria-hidden="true">
                    /
                  </span>
                ) : null}
                <a
                  href={`${code === 'en' ? './en.html' : './'}${active === 'top' ? '' : `#${active}`}`}
                  hrefLang={code === 'pt' ? 'pt-BR' : 'en'}
                  lang={code === 'pt' ? 'pt-BR' : 'en'}
                  aria-label={code === 'pt' ? 'Português' : 'English'}
                  aria-current={lang === code ? 'page' : undefined}
                  className={`inline-flex min-h-8 min-w-6 items-center justify-center transition-colors ${
                    lang === code ? 'font-semibold text-action' : 'text-faint hover:text-ink'
                  }`}
                >
                  {t.meta[code]}
                </a>
              </span>
            ))}
          </div>

          <span className="h-3 w-px bg-line" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-button"
            aria-label={theme === 'dark' ? t.meta.themeToLight : t.meta.themeToDark}
            title={theme === 'dark' ? t.meta.themeToLight : t.meta.themeToDark}
          >
            <Sun size={14} className="hidden dark:block" aria-hidden="true" />
            <Moon size={14} className="dark:hidden" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            ref={menuButton}
            className="icon-button md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.meta.closeMenu : t.meta.openMenu}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <nav className="container-page flex flex-col py-2" aria-label={t.nav.primary}>
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className="block border-b border-line py-3 text-[15px] text-ink last:border-b-0"
              >
                {t.nav[id]}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
