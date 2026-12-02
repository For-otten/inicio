import { asset } from '../lib/assets'
import { useSite } from '../lib/site-context'
import { featuredProjects, otherProjects, type Project } from '../data/projects'
import { SectionHead } from './SectionHead'
import { ProjectLinks } from './ProjectLinks'
import { formatCount, github } from '../data/github'
import { site } from '../data/site'

function FeaturedRow({ project }: { project: Project }) {
  const { t, lang } = useSite()
  const detail = t.work.featured[project.id as keyof typeof t.work.featured]
  const downloads = project.id === 'playnite' ? github.playnite?.downloads : undefined
  const title = project.id === 'doorpi-site' ? t.work.websiteTitle : project.name

  return (
    <article className="print-avoid-break grid gap-6 border-t border-line py-8 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-8 lg:gap-10">
      <div className="frame">
        <img
          src={asset(project.image)}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] object-cover"
        />
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="display text-[1.7rem] leading-tight">{title}</h3>
          <span className="mono shrink-0 text-xs text-faint">{project.year}</span>
        </div>

        <p className="mt-3 text-pretty text-[13px] leading-relaxed text-muted">{detail.description}</p>

        {downloads !== undefined && (
          <a href={site.playniteReleases} className="link mt-3 inline-block text-sm text-muted">
            <strong className="text-ink">{formatCount(downloads, lang)}</strong> {t.work.playniteDownloads}
          </a>
        )}

        <p className="mono mt-4 text-xs text-faint">{project.stack.join(' · ')}</p>

        <div className="mt-4">
          <ProjectLinks links={project.links} t={t} />
        </div>
      </div>
    </article>
  )
}

export function Work() {
  const { t } = useSite()

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container-page">
        <SectionHead id="work-title" title={t.work.title} />

        <div className="mt-8">
          {featuredProjects.map((project) => (
            <FeaturedRow key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12">
          <h3 className="meta">{t.work.otherTitle}</h3>

          <ul className="mt-3 border-t border-line">
            {otherProjects.map((project) => {
              const detail = t.work.details[project.id as keyof typeof t.work.details]

              return (
                <li
                  key={project.id}
                  className="print-avoid-break grid gap-1.5 border-b border-line py-4 sm:grid-cols-[52px_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="mono text-xs text-faint">{project.year}</span>

                  <div>
                    <h4 className="text-[14px] font-medium text-ink">{project.name}</h4>
                    <p className="mt-1 max-w-2xl text-pretty text-[13px] leading-relaxed text-muted">{detail}</p>
                    <p className="mono mt-1.5 text-xs text-faint">{project.stack.join(' · ')}</p>
                  </div>

                  <div className="sm:text-right">
                    <ProjectLinks links={project.links} t={t} compact />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
