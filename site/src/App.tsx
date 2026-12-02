import { SiteProvider, useSite } from './lib/site-context'
import type { Lang } from './content'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Doorpi } from './components/Doorpi'
import { Work } from './components/Work'
import { Experience } from './components/Experience'
import { GithubActivity } from './components/GithubActivity'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function Site() {
  const { t } = useSite()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded focus:border focus:border-line-strong focus:bg-base focus:px-3 focus:py-2 focus:text-sm"
      >
        {t.common.skipToContent}
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Doorpi />
        <About />
        <Work />
        <Experience />
        <GithubActivity />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default function App({ lang }: { lang: Lang }) {
  return (
    <SiteProvider lang={lang}>
      <Site />
    </SiteProvider>
  )
}
