import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { copy } from './content'
import './index.css'

const root = document.getElementById('root')!
const lang = location.pathname.endsWith('/en.html') ? 'en' : 'pt'
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  document.documentElement.lang = copy[lang].meta.lang
  document.title = copy[lang].meta.title
  createRoot(root).render(app)
}
