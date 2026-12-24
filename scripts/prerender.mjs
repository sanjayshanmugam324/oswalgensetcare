import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const outputDirectory = resolve('dist')
const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
})

try {
  const { default: App, getPageSeo, staticPagePaths } = await server.ssrLoadModule('/src/App.jsx')
  const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8')
  const sitemap = await readFile(resolve('public/sitemap.xml'), 'utf8')
  const manifest = JSON.parse(await readFile(resolve(outputDirectory, '.vite/manifest.json'), 'utf8'))
  const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)

  if (sitemapPaths.length !== staticPagePaths.length || staticPagePaths.some((pathname) => !sitemapPaths.includes(pathname))) {
    throw new Error('The sitemap URLs must match the pre-rendered routes.')
  }

  for (const pathname of staticPagePaths) {
    const seo = getPageSeo(pathname)
    const markup = renderToString(createElement(App, { initialPath: pathname }))
    if ((markup.match(/<h1\b/g) || []).length !== 1) {
      throw new Error(`Expected exactly one main heading for ${pathname}.`)
    }

    let html = template.replace('<div id="root"></div>', `<div id="root">${markup}</div><script>document.getElementById('app-loading')?.remove()</script>`)

    for (const [source, asset] of Object.entries(manifest)) {
      if (source.startsWith('src/assets/')) {
        html = html.replaceAll(`/${source}`, `/${asset.file}`)
        html = html.replaceAll(`/${encodeURI(source)}`, `/${asset.file}`)
        html = html.replaceAll(`/${encodeURI(source).replaceAll('&', '&amp;')}`, `/${asset.file}`)
      }
    }

    if (html.includes('/src/assets/')) {
      throw new Error(`Unresolved source asset URL in ${pathname}.`)
    }

    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
    html = updateMeta(html, 'name', 'description', seo.description)
    html = updateMeta(html, 'name', 'robots', seo.robots)
    html = updateMeta(html, 'property', 'og:title', seo.title)
    html = updateMeta(html, 'property', 'og:description', seo.description)
    html = updateMeta(html, 'property', 'og:url', seo.canonical)
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    )
    const pageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${seo.canonical}#webpage`,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      about: { '@id': 'https://enquiry.oswalgensetcare.in/#business' },
    }
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(pageSchema)}</script>\n  </head>`)

    const destination = pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`
    await writeFile(resolve(outputDirectory, destination), html)
  }
} finally {
  await server.close()
}

function updateMeta(html, key, name, content) {
  const tagPattern = new RegExp(`<meta\\b(?=[^>]*\\b${key}="${name}")[^>]*>`)
  return html.replace(tagPattern, (tag) => tag.replace(/content="[^"]*"/, `content="${escapeHtml(content)}"`))
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
