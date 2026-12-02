import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

const buildDir = 'node_modules/.vite/portfolio-prerender'
await build({
  configFile: false,
  base: './',
  oxc: { jsx: { runtime: 'automatic' } },
  build: {
    ssr: 'src/prerender.tsx',
    outDir: buildDir,
    emptyOutDir: true,
  },
})

const { copy, renderPage, site } = await import(`../${buildDir}/prerender.js`)
const template = await readFile('dist/index.html', 'utf8')
const pages = { pt: '', en: 'en.html' }
const siteUrl = process.env.SITE_URL
const base = siteUrl ? new URL(siteUrl.replace(/\/+$/, '') + '/') : null

function escape(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function metadata(lang) {
  const { title, description } = copy[lang].meta
  const url = base ? new URL(pages[lang], base).href : null
  const image = base ? new URL('og.jpg', base).href : './og.jpg'
  const locale = lang === 'pt' ? 'pt_BR' : 'en_US'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: copy[lang].meta.lang,
    url: url ?? undefined,
    mainEntity: {
      '@type': 'Person',
      name: site.name,
      alternateName: site.handle,
      jobTitle: copy[lang].hero.role,
      description,
      url: base?.href,
      knowsAbout: ['C#', '.NET', 'WPF', 'WebView2', 'JavaScript', 'TypeScript', 'React'],
      sameAs: [site.github, site.linkedin, site.x],
    },
  }

  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta name="author" content="${escape(site.name)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:locale" content="${locale}">`,
    `<meta property="og:locale:alternate" content="${lang === 'pt' ? 'en_US' : 'pt_BR'}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:image" content="${escape(image)}">`,
    `<meta property="og:image:alt" content="${escape(`${site.name} · ${copy[lang].doorpi.tagline}`)}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${escape(image)}">`,
    ...(url ? [
      `<meta property="og:url" content="${escape(url)}">`,
      `<link rel="canonical" href="${escape(url)}">`,
      `<link rel="alternate" hreflang="pt-BR" href="${escape(base.href)}">`,
      `<link rel="alternate" hreflang="en" href="${escape(new URL(pages.en, base))}">`,
      `<link rel="alternate" hreflang="x-default" href="${escape(base.href)}">`,
    ] : []),
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}

await Promise.all(Object.entries(pages).map(([lang, page]) => {
  const html = template
    .replace('lang="pt-BR"', `lang="${copy[lang].meta.lang}"`)
    .replace('<!--site-metadata-->', () => metadata(lang))
    .replace('<div id="root"></div>', () => `<div id="root">${renderPage(lang)}</div>`)

  return writeFile(`dist/${page || 'index.html'}`, html)
}))

if (base) {
  const urls = Object.values(pages).map((page) => `  <url><loc>${escape(new URL(page, base))}</loc></url>`)
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'))
  const robots = await readFile('dist/robots.txt', 'utf8')
  await writeFile('dist/robots.txt', `${robots.trimEnd()}\n\nSitemap: ${new URL('sitemap.xml', base)}\n`)
}
