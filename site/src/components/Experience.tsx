import { useSite } from '../lib/site-context'
import { SectionHead } from './SectionHead'

export function Experience() {
  const { t } = useSite()

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container-page">
        <SectionHead id="experience-title" title={t.experience.title} />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px] lg:gap-16">
          <ol className="border-t border-line">
            {t.experience.items.map((item) => (
              <li
                key={`${item.company}-${item.period}`}
                className="print-avoid-break grid gap-1.5 border-b border-line py-6 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-6"
              >
                <span className="mono pt-0.5 text-[10px] text-faint">{item.period}</span>

                <div>
                  <h3 className="text-[14px] leading-snug font-medium text-ink">
                    {item.role} <span className="font-normal text-muted">· {item.company}</span>
                  </h3>
                  <p className="mono mt-1 text-[10px] text-faint">{item.type}</p>
                  <p className="mt-2 max-w-2xl text-pretty text-[13px] leading-relaxed text-muted">{item.description}</p>
                  {item.stack.length > 0 && (
                    <p className="mono mt-2.5 text-xs text-faint">{item.stack.join(' · ')}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <aside>
            <h3 className="meta">{t.experience.education.title}</h3>

            <div className="mt-3 border-t border-line">
              {t.experience.education.items.map((item) => (
                <div key={item.title} className="border-b border-line py-3">
                  <p className="text-[13px] font-medium text-ink">{item.title}</p>
                  <p className="mono mt-0.5 text-[10px] text-faint">{item.place}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.note}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
