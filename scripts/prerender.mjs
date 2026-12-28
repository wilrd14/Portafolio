// Post-build: genera HTML estático por ruta (/, /projects/<slug>, /terms, /privacy, 404) y sitemap.xml.
// Cada ruta se escribe como archivo plano (dist/terms.html, dist/projects/<slug>.html), no como
// <ruta>/index.html: así Cloudflare Pages responde 200 en la URL canónica, sin 308 a la barra final.
// El texto legal va visible en el HTML para que el crawler de TikTok lo lea sin JavaScript.
import { readFile, writeFile, mkdir, readdir, stat } from 'node:fs/promises'
import { execSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  homeMeta, projectMeta, notFoundMeta, homeJsonLd, projectJsonLd, legalMeta, legalJsonLd,
} from '../src/seo/meta.js'
import { legalStaticPageHtml, missingLegalPhrases } from '../src/legal/documents.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const readJson = async (p) => JSON.parse(await readFile(join(root, p), 'utf8'))

const seo = await readJson('src/seo/seo.json')
const es = await readJson('src/locales/es.json')
const projects = (await readJson('src/data/projects.json')).sort((a, b) => a.order - b.order)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Fuentes críticas (peso 700 de Space Grotesk para los títulos e Inter 400 para el texto)
const assets = await readdir(join(dist, 'assets'))
const fontPreloads = ['space-grotesk-latin-700-normal', 'inter-latin-400-normal']
  .map(prefix => assets.find(f => f.startsWith(prefix) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map(f => `    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)

function headBlock(meta, jsonLd) {
  return [
    `    <title>${esc(meta.title)}</title>`,
    `    <meta name="description" content="${esc(meta.description)}" />`,
    `    <meta name="keywords" content="${esc(meta.keywords || seo.keywords)}" />`,
    `    <meta name="author" content="${esc(seo.personName)}" />`,
    `    <meta name="robots" content="${meta.robots}" />`,
    `    <link rel="canonical" href="${meta.url}" />`,
    `    <meta property="og:type" content="${meta.ogType}" />`,
    `    <meta property="og:site_name" content="${esc(seo.siteName)}" />`,
    `    <meta property="og:locale" content="${meta.locale}" />`,
    `    <meta property="og:title" content="${esc(meta.title)}" />`,
    `    <meta property="og:description" content="${esc(meta.description)}" />`,
    `    <meta property="og:url" content="${meta.url}" />`,
    `    <meta property="og:image" content="${meta.image}" />`,
    ...(meta.image.endsWith(seo.image) ? [`    <meta property="og:image:width" content="${seo.imageWidth}" />`, `    <meta property="og:image:height" content="${seo.imageHeight}" />`] : []),
    `    <meta property="og:image:alt" content="${esc(meta.imageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${esc(meta.title)}" />`,
    `    <meta name="twitter:description" content="${esc(meta.description)}" />`,
    `    <meta name="twitter:image" content="${meta.image}" />`,
    `    <meta name="twitter:image:alt" content="${esc(meta.imageAlt)}" />`,
    ...fontPreloads,
    jsonLd ? `    <script type="application/ld+json" id="ld-json">${JSON.stringify(jsonLd)}</script>` : '',
  ].filter(Boolean).join('\n')
}

// Quita los metadatos del index.html de origen para reescribirlos por ruta.
function stripHead(html) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/g, '')
    .replace(/\s*<meta\s+(?:name|property)="(?:description|keywords|author|robots|og:[^"]*|twitter:[^"]*)"[^>]*>/g, '')
    .replace(/\s*<link\s+rel="canonical"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json"[\s\S]*?<\/script>/g, '')
}

// Contenido real en texto plano accesible (oculto visualmente, sin display:none).
const hiddenStyle = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'

function homeBody() {
  const projectItems = projects.map(p =>
    `<li><h3><a href="/projects/${p.slug}">${esc(p.title)}</a></h3><p>${esc(p.description)}</p><p>${esc(p.tech.join(', '))}</p></li>`).join('')
  const serviceItems = es.services.items.map(s =>
    `<li><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></li>`).join('')
  const links = seo.sameAs.map(u => `<li><a href="${u}" rel="me noopener">${esc(u.replace('https://', '').replace('www.', ''))}</a></li>`).join('')
  return `<div style="${hiddenStyle}"><header><h1>${esc(es.hero.h1_prefix)} ${esc(es.hero.promise_1)} ${esc(es.hero.promise_2)}</h1></header><main><p>${esc(es.hero.subtitle)}</p><h2>${esc(es.about.title)}</h2><p>${esc(es.about.bio)}</p><h2>${esc(es.projects.title)}</h2><ul>${projectItems}</ul><h2>${esc(es.services.title)}</h2><ul>${serviceItems}</ul><h2>${esc(es.contact.title)}</h2><ul>${links}</ul></main></div>`
}

function projectBody(p) {
  const links = [
    p.liveUrl && `<li><a href="${p.liveUrl}" rel="noopener">${esc(es.projects.view_project)}</a></li>`,
    p.repoUrl && `<li><a href="${p.repoUrl}" rel="noopener">${esc(es.projects.view_code)}</a></li>`,
  ].filter(Boolean).join('')
  return `<div style="${hiddenStyle}"><main><p><a href="/">${esc(es.nav.home)}</a></p><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><p>${esc(p.tech.join(', '))}</p><ul>${links}</ul></main></div>`
}

function render(meta, jsonLd, body, options = {}) {
  const { lang = 'es-DO', dark = false } = options
  let html = stripHead(template)
  if (!/<html\b[^>]*>/.test(html)) throw new Error('prerender: falta la etiqueta <html>')
  html = html.replace(/<html\b[^>]*>/, `<html lang="${lang}"${dark ? ' class="dark"' : ''}>`)
  html = html.replace('</head>', `${headBlock(meta, jsonLd)}\n  </head>`)
  const rootMarkup = '<div id="root"></div>'
  if (!html.includes(rootMarkup)) throw new Error('prerender: falta <div id="root"></div>')
  html = html.replace(rootMarkup, `<div id="root">${body}</div>`)
  return html
}

const exists = async (path) => {
  try {
    await stat(path)
    return true
  } catch (error) {
    if (error.code === 'ENOENT') return false
    throw error
  }
}

const write = async (rel, content) => {
  const file = join(dist, rel)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

await write('index.html', render(homeMeta(seo, 'es'), homeJsonLd(seo, es.services.items, projects), homeBody()))
for (const p of projects) {
  await write(`projects/${p.slug}.html`, render(projectMeta(seo, p), projectJsonLd(seo, p), projectBody(p)))
}

// Archivos planos a propósito. dist/terms/index.html haría que /terms responda 308 hacia /terms/.
for (const [id, page] of Object.entries(seo.legal)) {
  if (page.path !== `/${id}` || page.file !== `${id}.html` || page.file.includes('/')) {
    throw new Error(`La ruta legal "${id}" debe publicarse en /${id} como dist/${id}.html, no como ${id}/index.html`)
  }
  const meta = legalMeta(seo, id)
  if (meta.robots !== 'index,follow') throw new Error(`/${id} debe usar robots index,follow`)
  if (meta.url !== `${seo.siteUrl}${page.path}`) throw new Error(`Canonical inesperado para /${id}`)
  if (meta.description.length > 160) throw new Error(`Descripción de /${id} supera 160 caracteres`)
  const html = render(meta, legalJsonLd(seo, id), legalStaticPageHtml(id), { lang: 'en', dark: true })
  const missing = missingLegalPhrases(id, html)
  if (missing.length) throw new Error(`/${id} perdió cobertura legal: ${missing.join(' | ')}`)
  if (html.includes('clip:rect') || html.includes('width:1px')) {
    throw new Error(`/${id} debe incluir el texto legal visible, no recortado`)
  }
  if (!html.includes('lang="en"') || !html.includes('<h1>')) {
    throw new Error(`/${id} debe quedar en inglés y con su encabezado`)
  }
  await write(page.file, html)
}
// Cloudflare Pages sirve 404.html con estado 404 para rutas inexistentes (sin regla SPA en _redirects).
await write('404.html', render(notFoundMeta(seo), null, ''))

// sitemap.xml
let lastmod
try {
  lastmod = execSync('git log -1 --format=%cs', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
} catch { /* sin git */ }
lastmod ||= new Date().toISOString().slice(0, 10)

const urls = [
  { loc: seo.siteUrl + '/', priority: '1.0' },
  ...Object.values(seo.legal).map(page => ({ loc: seo.siteUrl + page.path, priority: '0.4' })),
  ...projects.map(p => ({ loc: `${seo.siteUrl}/projects/${p.slug}`, priority: '0.7' })),
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`
await write('sitemap.xml', sitemap)

for (const [id, page] of Object.entries(seo.legal)) {
  if (!(await exists(join(dist, page.file)))) throw new Error(`No se escribió dist/${page.file}`)
  if (await exists(join(dist, id, 'index.html'))) {
    throw new Error(`dist/${id}/index.html no debe existir: Cloudflare Pages redirigiría /${id} a /${id}/ con 308`)
  }
}
for (const p of projects) {
  if (await exists(join(dist, 'projects', p.slug, 'index.html'))) {
    throw new Error(`dist/projects/${p.slug}/index.html no debe existir: Cloudflare Pages redirigiría a la barra final con 308`)
  }
}

console.log(`prerender: ${urls.length} rutas + terms.html + privacy.html + 404.html + sitemap.xml (lastmod ${lastmod})`)
