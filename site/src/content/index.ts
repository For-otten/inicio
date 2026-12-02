import { pt } from './pt'
import { en } from './en'

export type Lang = 'pt' | 'en'

export const copy: Record<Lang, typeof pt> = { pt, en }

export type { Copy } from './types'
