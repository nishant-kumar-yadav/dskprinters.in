#!/usr/bin/env node
// Guards the keyword matrix (src/seo/keywords.js). Runs before every build;
// fails the build if an edit there would publish a broken or ambiguous URL.
import assert from 'node:assert/strict'
import {
  SEO_PRODUCTS, LOCATIONS, WIDE_LOCATIONS, generateAllKeywordSlugs, parseKeywordSlug,
  isKnownKeywordSlug, relatedKeywords, buildH1, buildMetaDescription,
} from '../src/seo/keywords.js'

const placeSlugs = [...LOCATIONS, ...WIDE_LOCATIONS].map((l) => l.slug)
assert.equal(new Set(placeSlugs).size, placeSlugs.length, 'duplicate location slug')

const nameSlug = new Map(SEO_PRODUCTS.flatMap((p) => [[p.name, p.slug], ...p.aliases.map((a) => [a.name, a.slug])]))
const slugs = generateAllKeywordSlugs()

for (const slug of slugs) {
  const p = parseKeywordSlug(slug)
  assert.ok(p.product, `${slug}: no product`)
  // Rebuilding the slug from what was parsed must give it back, otherwise a
  // place, type or use was read as something else (e.g. "navi-mumbai" as "mumbai").
  const rebuilt = [nameSlug.get(p.productName), p.applicationSlug && `for-${p.applicationSlug}`, p.businessType?.slug, p.location?.slug]
    .filter(Boolean).join('-')
  assert.equal(rebuilt, slug, `${slug} parses as ${rebuilt}`)
  assert.ok(isKnownKeywordSlug(slug))
  // Internal links must only point at pages we publish (unknown ones are noindex).
  for (const r of relatedKeywords(p)) assert.ok(isKnownKeywordSlug(r.slug), `${slug} links to unknown /s/${r.slug}`)
  const desc = buildMetaDescription(buildH1(p, slug), p)
  assert.ok(!/undefined|null/.test(desc), `${slug}: bad description "${desc}"`)
}

assert.equal(isKnownKeywordSlug('dtf-sticker-anything-made-up'), false)
console.log(`SEO check ok: ${slugs.length} keyword pages`)
