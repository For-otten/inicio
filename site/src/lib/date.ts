import type { Lang } from '../content'

const locale = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en')

export function shortDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso))
}
