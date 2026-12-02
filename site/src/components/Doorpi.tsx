import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { asset } from '../lib/assets'
import { useSite } from '../lib/site-context'
import { doorpiShots, type DoorpiShotId } from '../data/projects'
import { site } from '../data/site'

export function Doorpi() {
  const { t } = useSite()
  const [active, setActive] = useState<DoorpiShotId>('inicio')
  const activeShot = doorpiShots.find((shot) => shot.id === active) ?? doorpiShots[0]

  return (
    <section id="doorpi" className="section pt-0" aria-labelledby="doorpi-title">
      <div className="container-page">
        <div className="doorpi-showcase">
          <header className="[grid-area:heading]">
            <p className="meta mb-2 text-action">{t.doorpi.eyebrow}</p>
            <h2 id="doorpi-title" className="display text-[clamp(2.5rem,5.2vw,4rem)]">
              {t.doorpi.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">{t.doorpi.tagline}</p>
          </header>

          <div className="min-w-0 [grid-area:gallery]">
            <figure id="doorpi-preview" className="doorpi-preview frame">
              <img
                src={asset(activeShot.src)}
                width={activeShot.width}
                height={activeShot.height}
                alt={`${t.doorpi.title}: ${t.doorpi.shots[activeShot.id]}`}
                decoding="async"
                className="aspect-video object-cover"
              />
            </figure>

            <div
              className="no-print mt-3 flex flex-wrap gap-1"
              role="group"
              aria-label={t.doorpi.galleryLabel}
            >
              {doorpiShots.map((shot) => {
                const isActive = shot.id === active
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActive(shot.id)}
                    aria-pressed={isActive}
                    aria-controls="doorpi-preview"
                    className="gallery-button"
                  >
                    {t.doorpi.shots[shot.id]}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="min-w-0 [grid-area:summary]">
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted">{t.doorpi.description}</p>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
              <a href={site.doorpi} target="_blank" rel="noopener noreferrer" className="button-primary">
                {t.doorpi.visit}
                <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only">({t.common.newTab})</span>
              </a>
              <div className="flex items-center gap-3">
                <a href={site.doorpiRepo} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-9 items-center gap-1">
                  {t.common.repo}
                  <ArrowUpRight size={11} aria-hidden="true" />
                  <span className="sr-only">({t.common.newTab})</span>
                </a>
                <a href={site.doorpiDownload} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-9 items-center gap-1">
                  {t.common.download}
                  <ArrowUpRight size={11} aria-hidden="true" />
                  <span className="sr-only">({t.common.newTab})</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:gap-10">
          <div className="border-t border-line pt-3">
            <h3 className="meta">{t.doorpi.featuresTitle}</h3>
            <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-muted">
              {t.doorpi.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="text-action" aria-hidden="true">–</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="border-t border-line">
            {t.doorpi.meta.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-line py-2">
                <dt className="meta">{item.label}</dt>
                <dd className="text-right text-[13px] text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
