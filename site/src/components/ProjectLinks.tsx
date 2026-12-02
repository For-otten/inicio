import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'
import type { Copy } from '../content/types'

interface ProjectLinksProps {
  links: Project['links']
  t: Copy
  compact?: boolean
}

export function ProjectLinks({ links, t, compact = false }: ProjectLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${compact ? 'text-[12px]' : 'text-[13px]'}`}>
      {links.demo ? (
        <a className="link inline-flex items-center gap-1" href={links.demo} target="_blank" rel="noopener noreferrer">
          {t.common.demo}
          <ArrowUpRight size={11} aria-hidden="true" />
          <span className="sr-only">({t.common.newTab})</span>
        </a>
      ) : null}
      {links.site ? (
        <a className="link inline-flex items-center gap-1" href={links.site} target="_blank" rel="noopener noreferrer">
          {t.common.site}
          <ArrowUpRight size={11} aria-hidden="true" />
          <span className="sr-only">({t.common.newTab})</span>
        </a>
      ) : null}
      {links.repo ? (
        <a className="link inline-flex items-center gap-1" href={links.repo} target="_blank" rel="noopener noreferrer">
          {t.common.repo}
          <ArrowUpRight size={11} aria-hidden="true" />
          <span className="sr-only">({t.common.newTab})</span>
        </a>
      ) : null}
    </div>
  )
}
