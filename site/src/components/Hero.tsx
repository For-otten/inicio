import { FileText, Mail } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { asset } from '../lib/assets'
import { site } from '../data/site'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export function Hero() {
  const { t, lang } = useSite()

  return (
    <section id="top" className="container-page pb-8 pt-10 sm:pt-12 lg:pb-10 lg:pt-16">
      <p className="kicker">
        {t.hero.role} · {t.hero.location}
      </p>

      <h1 className="display mt-4 text-balance text-[2.35rem] min-[360px]:text-[clamp(2.85rem,8vw,5.25rem)]">
        {site.name}
      </h1>

      <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted sm:text-lg">
          {t.hero.intro}
        </p>

        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-[13px] lg:justify-end">
          <a href={`mailto:${site.email}`} className="button-primary shrink-0 whitespace-nowrap">
            <Mail size={15} className="shrink-0" aria-hidden="true" />
            {t.hero.links.email}
          </a>
          <div className="flex min-w-0 flex-wrap items-center gap-x-4">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-9 items-center gap-1.5">
              <GithubIcon size={14} />
              {t.hero.links.github}
              <span className="sr-only">({t.common.newTab})</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-9 items-center gap-1.5">
              <LinkedinIcon size={14} />
              {t.hero.links.linkedin}
              <span className="sr-only">({t.common.newTab})</span>
            </a>
            <a
              href={asset(site.resumeFiles[lang])}
              target="_blank"
              rel="noopener noreferrer"
              hrefLang={t.meta.lang}
              className="no-print link inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap"
            >
              <FileText size={14} aria-hidden="true" />
              {t.hero.links.resume}
              <span className="sr-only">({t.common.newTab})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
