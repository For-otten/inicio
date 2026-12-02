import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useSite } from '../lib/site-context'
import { useCopy } from '../hooks/useCopy'
import { site } from '../data/site'
import { SectionHead } from './SectionHead'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons'

const socialLinks = [
  { key: 'linkedin', href: site.linkedin, Icon: LinkedinIcon },
  { key: 'github', href: site.github, Icon: GithubIcon },
  { key: 'x', href: site.x, Icon: XIcon },
] as const

export function Contact() {
  const { t } = useSite()
  const { copied, copy } = useCopy()

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-page">
        <SectionHead id="contact-title" title={t.contact.title} />

        <p className="mt-4 max-w-xl text-pretty text-muted">{t.contact.description}</p>

        <div className="mt-8 border-t border-line pt-6">
          <a
            href={`mailto:${site.email}`}
            className="display inline-flex max-w-full items-center gap-3 text-[clamp(1.6rem,4.5vw,2.75rem)] leading-none transition-opacity hover:opacity-70"
          >
            <span className="break-all">{site.email}</span>
            <ArrowUpRight className="shrink-0" size={24} aria-hidden="true" />
          </a>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px]">
            <button
              type="button"
              onClick={() => copy(site.email)}
              className="link inline-flex items-center gap-1.5 text-muted"
            >
              {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              {copied ? t.contact.copied : t.contact.copyCta}
            </button>
            <span className="sr-only" role="status">
              {copied ? t.contact.copied : ''}
            </span>
            <a href={site.doorpiIssues} className="link inline-flex items-center gap-1.5 text-muted">
              {t.contact.doorpiIssues}
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="meta">{t.contact.socials}</span>
          {socialLinks.map(({ key, href, Icon }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink"
            >
              <Icon size={13} aria-hidden="true" />
              {t.contact.links[key]}
              <ArrowUpRight size={10} aria-hidden="true" />
              <span className="sr-only">({t.common.newTab})</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
