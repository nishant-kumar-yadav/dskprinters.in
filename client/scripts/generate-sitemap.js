#!/usr/bin/env node
// ---------------------------------------------------------------------------
// Sitemap generator. Writes a sitemap index at /sitemap.xml (the URL already
// submitted in Search Console) plus one child sitemap per page type, so Search
// Console reports indexing separately for each:
//   sitemap-pages.xml      static pages + category pages
//   sitemap-products.xml   /product/* (from the live API)
//   sitemap-blog.xml       /blog/*    (from the live API)
//   sitemap-keywords.xml   /s/* pages for the core locations
//   sitemap-locations.xml  /s/* pages for states + cities (see keywords.js)
//
// lastmod is only written where we know a real date (products, blog posts);
// a build date on every URL teaches Google to ignore lastmod.
//
// Usage:  node scripts/generate-sitemap.js   (runs before every `pnpm build`)
// ---------------------------------------------------------------------------

import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_URL, generateCoreKeywordSlugs, generateLocationKeywordSlugs } from '../src/seo/keywords.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = resolve(__dirname, '../public')
// VITE_API_URL may be a relative '/api' in some envs; Node needs an absolute URL.
const API = /^https?:/.test(process.env.VITE_API_URL || '') ? process.env.VITE_API_URL : 'https://api.dskprinters.in/api'

const staticPages = [
  '/', '/about', '/products', '/gallery', '/blog', '/reviews', '/contact', '/popular-searches',
  '/privacy-policy', '/terms-and-conditions', '/refund-policy', '/shipping-policy',
]

// Used only if the API is unreachable during the build.
const fallbackCategorySlugs = [
  'uv-dtf-sticker', 'dtf-sticker', 'heat-transfer-stickers', 'heat-transfer-sticker', 't-shirt-sticker',
  't-shirt-printing-services', 'garment-labels', 'cartoon-character-heat-press', 'transfer-label',
  'corporate-t-shirt', 'silicone-heat-transfer-label', 'polycarbonate-sticker', 'clothing-labels',
  'customized-t-shirt', 'promotional-t-shirt',
]

async function getJson(path) {
  const res = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`)
  return res.json()
}

// A failed API call must not break the deploy: warn and ship the rest.
async function tryGet(label, fn, fallback) {
  try {
    return await fn()
  } catch (err) {
    console.warn(`  WARNING: ${label} not fetched (${err.message}); using fallback`)
    return fallback
  }
}

async function allBlogPosts() {
  const posts = []
  for (let page = 1; page <= 50; page++) {
    const data = await getJson(`/blog?page=${page}`)
    posts.push(...(data.posts || []))
    if (!data.hasMore) break
  }
  return posts
}

const escapeXml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null)

function urlset(entries) {
  const body = entries
    .map(({ loc, lastmod }) =>
      `  <url><loc>${escapeXml(SITE_URL + loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

const [categories, products, posts] = await Promise.all([
  tryGet('categories', async () => (await getJson('/products/meta/categories')).map((c) => c.slug), fallbackCategorySlugs),
  tryGet('products', () => getJson('/products'), []),
  tryGet('blog posts', allBlogPosts, []),
])

const sitemaps = {
  'sitemap-pages.xml': [
    ...staticPages.map((loc) => ({ loc })),
    ...categories.map((slug) => ({ loc: `/category/${slug}` })),
  ],
  'sitemap-products.xml': products.map((p) => ({ loc: `/product/${p.slug}`, lastmod: day(p.updatedAt) })),
  'sitemap-blog.xml': posts
    .filter((p) => p.published !== false)
    .map((p) => ({ loc: `/blog/${p.slug}`, lastmod: day(p.updatedAt || p.publishedAt) })),
  'sitemap-keywords.xml': generateCoreKeywordSlugs().map((slug) => ({ loc: `/s/${slug}` })),
  'sitemap-locations.xml': generateLocationKeywordSlugs().map((slug) => ({ loc: `/s/${slug}` })),
}

mkdirSync(OUT_DIR, { recursive: true })
const written = Object.entries(sitemaps).filter(([, entries]) => entries.length > 0)
for (const [file, entries] of written) writeFileSync(resolve(OUT_DIR, file), urlset(entries))

const index = written.map(([file]) => `  <sitemap><loc>${SITE_URL}/${file}</loc></sitemap>`).join('\n')
writeFileSync(
  resolve(OUT_DIR, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index}\n</sitemapindex>\n`,
)

console.log('sitemap index written: public/sitemap.xml')
for (const [file, entries] of written) console.log(`  ${file.padEnd(24)} ${entries.length} URLs`)
console.log(`  TOTAL                    ${written.reduce((n, [, e]) => n + e.length, 0)} URLs`)
