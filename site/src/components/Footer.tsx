import { ArrowUp } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { site } from '../data/site'

export function Footer() {
  const { t } = useSite()

  return (
    <footer className="no-print border-t border-line">
      <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono text-[10px] tracking-[0.04em] text-faint">
          © {site.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-faint">
          <span className="mono">{t.footer.built}</span>
          <a href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-ink">
            <ArrowUp size={11} aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
