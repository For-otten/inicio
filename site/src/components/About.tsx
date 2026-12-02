import { useSite } from '../lib/site-context'
import { SectionHead } from './SectionHead'

export function About() {
  const { t } = useSite()

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-page">
        <SectionHead id="about-title" label={t.about.eyebrow} title={t.about.title} />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div className="max-w-2xl space-y-4 text-pretty leading-relaxed text-muted">
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'text-ink' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <h3 className="meta">{t.about.toolsTitle}</h3>
            <dl className="mt-3">
              {t.about.groups.map((group) => (
                <div key={group.title} className="border-t border-line py-2.5">
                  <dt className="meta normal-case tracking-[0.04em]">{group.title}</dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-muted">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
