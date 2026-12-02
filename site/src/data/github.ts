import snapshot from './github.json'

export interface GithubDay {
  date: string
  count: number
  level: number
}

export interface GithubItem {
  id: string
  repo: string
  message: string
  date: string
  url: string
  kind: 'commit' | 'release'
}

export interface GithubPlaynite {
  downloads: number
}

export interface GithubSnapshot {
  fetchedAt: string
  user: string
  stats: { repos: number; followers: number; since: string }
  contributions: { total: number; commits: number; restricted: number }
  weeks: { days: GithubDay[] }[]
  items: GithubItem[]
  playnite?: GithubPlaynite | null
}

export const github = snapshot as GithubSnapshot

export function formatCount(value: number, lang: string) {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(value)
}
