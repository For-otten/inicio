import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './content'

export { copy } from './content'
export { site } from './data/site'

export function renderPage(lang: Lang) {
  return renderToString(<App lang={lang} />)
}
