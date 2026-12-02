import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { shortDate } from '../lib/date'
import { site } from '../data/site'
import { formatCount, github as data } from '../data/github'
import { SectionHead } from './SectionHead'
import { GithubIcon } from './BrandIcons'

const LEVEL_CLASS = [
  'heat-0',
  'heat-1',
  'heat-2',
  'heat-3',
  'heat-4',
]

const CELL = 9
const GAP = 2
const COLUMN = CELL + GAP

export function GithubActivity() {
  const { t, lang } = useSite()
  const scroller = useRef<HTMLDivElement>(null)
  const month = new Intl.DateTimeFormat(t.meta.lang, { month: 'short', timeZone: 'UTC' })
  const totalWidth = data.weeks.length * COLUMN

  useEffect(() => {
    const element = scroller.current
    if (element) element.scrollLeft = element.scrollWidth
  }, [])

  return (
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="container-page">
        <div className="relative">
          <SectionHead
            id="github-title"
            label={t.github.eyebrow}
            title={t.github.title}
          />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print mt-4 inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink sm:absolute sm:right-0 sm:bottom-0"
          >
            <GithubIcon size={13} aria-hidden="true" />
            {t.github.viewProfile}
            <ArrowUpRight size={11} aria-hidden="true" />
            <span className="sr-only">({t.common.newTab})</span>
          </a>
        </div>

        <div className="mt-6 border-y border-line py-5">
          <p className="mb-4 text-sm text-muted">
            <strong className="display mr-1.5 text-2xl">{formatCount(data.contributions.total, lang)}</strong>
            {t.github.stats.contributions}
          </p>
          <div
            ref={scroller}
            className="overflow-x-auto pb-2"
            role="region"
            aria-label={t.github.heatmap}
            tabIndex={0}
          >
            <div style={{ width: totalWidth }}>
              <div className="mono flex text-[9px] leading-none text-faint" aria-hidden="true">
                {data.weeks.map((week) => {
                  const firstOfMonth = week.days.find((day) => day.date.endsWith('-01'))
                  return (
                    <span key={week.days[0].date} className="shrink-0 whitespace-nowrap" style={{ width: COLUMN }}>
                      {firstOfMonth ? month.format(new Date(firstOfMonth.date)).replace('.', '') : ''}
                    </span>
                  )
                })}
              </div>

              <div
                className="mt-1.5 flex"
                style={{ gap: GAP }}
                role="img"
                aria-label={`${t.github.heatmap}: ${data.contributions.total} ${t.github.stats.contributions}`}
              >
                {data.weeks.map((week) => (
                  <div
                    key={week.days[0].date}
                    className="grid"
                    style={{ gap: GAP, gridTemplateRows: `repeat(7, ${CELL}px)` }}
                  >
                    {week.days.map((day) => (
                      <span
                        key={day.date}
                        title={`${shortDate(day.date, lang)} \u00b7 ${day.count}`}
                        className={`rounded-[1px] ${LEVEL_CLASS[Math.min(day.level, 4)]}`}
                        style={{ width: CELL, gridRow: new Date(day.date).getUTCDay() + 1 }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-1 text-xs text-muted min-[650px]:hidden">{t.github.scroll}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="mono text-xs text-faint">
              {t.github.updated} {shortDate(data.fetchedAt, lang)}
            </p>
            <div className="mono flex items-center gap-1 text-[10px] text-faint" aria-hidden="true">
              <span>{t.github.less}</span>
              {LEVEL_CLASS.map((className) => (
                <span key={className} className={`h-2.5 w-2.5 rounded-[1px] ${className}`} />
              ))}
              <span>{t.github.more}</span>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="meta">{t.github.commitsTitle}</h3>

          {data.items.length > 0 ? (
            <ul className="mt-3 border-t border-line">
              {data.items.map((item) => {
                const [owner, repo] = item.repo.split('/')
                return (
                  <li key={item.id} className="border-b border-line">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group grid gap-1 py-3 sm:grid-cols-[190px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                    >
                      <span className="mono break-words text-xs text-faint">
                        {owner}/<span className="text-muted">{repo}</span>
                      </span>

                      <span className="min-w-0 break-words text-[13px] text-ink underline-offset-4 group-hover:underline">
                        {item.message}
                      </span>

                      <span className="mono flex items-baseline gap-3 text-xs text-faint sm:justify-end">
                        {item.kind === 'release' ? <span className="text-ink">{t.github.release}</span> : null}
                        <time dateTime={item.date}>{shortDate(item.date, lang)}</time>
                        <ArrowUpRight size={11} className="shrink-0" aria-hidden="true" />
                        <span className="sr-only">({t.common.newTab})</span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">{t.github.noCommits}</p>
          )}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-faint">
          {t.github.orgNote}{' '}
          <a href={site.githubOrg} target="_blank" rel="noopener noreferrer" className="link">
            Doorpi
          </a>
        </p>
      </div>
    </section>
  )
}
