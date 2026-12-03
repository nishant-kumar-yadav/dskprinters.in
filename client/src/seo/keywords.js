// ---------------------------------------------------------------------------
// SEO Keyword Matrix — single source of truth (see SEO-PLAN.md)
// Used by:
//   1. SeoLandingPage.jsx  — parses /s/:keyword slugs, generates H1/title/meta
//   2. scripts/generate-sitemap.js — generates every sitemap.xml URL
// Plain ESM with no browser/React dependencies so Node scripts can import it.
// ---------------------------------------------------------------------------

export const SITE_URL = 'https://www.dskprinters.in'

// Each SEO "product" maps a human name + slug fragment to the real catalog
// category slugs whose products should be shown on that landing page.
export const SEO_PRODUCTS = [
  {
    slug: 'uv-dtf-sticker',
    name: 'UV DTF Sticker',
    wide: true,
    benefit: 'scratch-proof & waterproof',
    uses: 'glass, metal, plastic & wood',
    price: '₹0.70/sq. inch',
    categorySlugs: ['uv-dtf-sticker'],
    aliases: [
      { slug: 'uv-dtf-label', name: 'UV DTF Label' },
      { slug: 'ink-transfer-sticker', name: 'INK Transfer Sticker' },
      { slug: 'vinyl-sticker', name: 'Vinyl Sticker' },
      { slug: 'waterproof-sticker', name: 'Waterproof Sticker' },
    ],
    applications: ['glass', 'wood', 'metal', 'plastic', 'mug', 'bottle', 'phone-cover', 'laptop'],
  },
  {
    slug: 'dtf-sticker',
    name: 'DTF Sticker',
    wide: true,
    benefit: 'stretchable, 50+ wash tested',
    uses: 'T-shirts, hoodies & caps',
    price: '₹0.15/sq. inch',
    categorySlugs: ['dtf-sticker', 't-shirt-sticker'],
    aliases: [
      { slug: 'dtf-transfer', name: 'DTF Transfer' },
      { slug: 'heat-press-transfer', name: 'Heat Press Transfer' },
      { slug: 'garment-transfer', name: 'Garment Transfer' },
    ],
    applications: ['tshirt', 'sweatshirt', 'bags', 'hoodies', 'caps', 'uniforms'],
  },
  {
    slug: 'heat-transfer-sticker',
    name: 'Heat Transfer Sticker',
    benefit: 'heat press & iron-on',
    uses: 'cotton, polyester & sportswear',
    categorySlugs: ['heat-transfer-stickers', 'heat-transfer-sticker'],
    aliases: [
      { slug: 'heat-press-sticker', name: 'Heat Press Sticker' },
      { slug: 'iron-on-transfer', name: 'Iron-on Transfer' },
      { slug: 'htv-sticker', name: 'HTV Sticker' },
      { slug: 'heat-transfer-vinyl-sticker', name: 'Heat Transfer Vinyl Sticker' },
    ],
    applications: ['fabric', 'cotton', 'polyester', 'sportswear'],
  },
  {
    slug: 'heat-transfer-labels',
    name: 'Heat Transfer Labels',
    benefit: 'printed straight onto fabric',
    uses: 'T-shirts, uniforms & brands',
    categorySlugs: ['garment-labels', 'transfer-label', 'clothing-labels'],
    aliases: [
      { slug: 'garment-labels', name: 'Garment Labels' },
      { slug: 'clothing-tags', name: 'Clothing Tags' },
      { slug: 'neck-labels', name: 'Neck Labels' },
      { slug: 'care-labels', name: 'Care Labels' },
    ],
    applications: ['tshirts', 'uniforms', 'sportswear', 'fashion-brands'],
  },
  {
    slug: 'silicone-heat-transfer-labels',
    name: 'Silicone Heat Transfer Labels',
    benefit: 'raised 3D silicone finish',
    uses: 'sportswear & premium fashion',
    categorySlugs: ['silicone-heat-transfer-label'],
    aliases: [
      { slug: '3d-labels', name: '3D Labels' },
      { slug: 'raised-labels', name: 'Raised Labels' },
      { slug: 'rubber-labels', name: 'Rubber Labels' },
    ],
    applications: ['sportswear', 'luxury-fashion', 'premium-branding'],
  },
  {
    slug: 'custom-printed-tshirts',
    name: 'Custom Printed T-Shirts',
    benefit: 'bulk or small runs',
    uses: 'events, promotions & uniforms',
    categorySlugs: ['t-shirt-printing-services', 'corporate-t-shirt', 'customized-t-shirt', 'promotional-t-shirt'],
    aliases: [
      { slug: 'corporate-tshirts', name: 'Corporate T-Shirts' },
      { slug: 'promotional-tshirts', name: 'Promotional T-Shirts' },
      { slug: 'event-tshirts', name: 'Event T-Shirts' },
      { slug: 'custom-tshirt-printing', name: 'Custom T-Shirt Printing' },
    ],
    applications: ['corporate-events', 'brand-merchandise', 'uniforms'],
  },
]

export const BUSINESS_TYPES = [
  { slug: 'manufacturer', name: 'Manufacturer' },
  { slug: 'supplier', name: 'Supplier' },
  { slug: 'wholesaler', name: 'Wholesaler' },
]

export const LOCATIONS = [
  { slug: 'delhi', name: 'Delhi' },
  { slug: 'noida', name: 'Noida' },
  { slug: 'gurgaon', name: 'Gurgaon' },
  { slug: 'mumbai', name: 'Mumbai' },
  { slug: 'india', name: 'India' },
]

// Wider coverage (Dec 2026). Search Console showed "[product] [type] in [city]"
// earns the clicks (Mumbai most of all) while product+city alone earned none,
// so these places only get that shape, and only for `wide` products.
// The canonical slug for each place is the commonly searched name (Bangalore, Gurgaon).
export const STATES = [
  ['andhra-pradesh', 'Andhra Pradesh'], ['arunachal-pradesh', 'Arunachal Pradesh'], ['assam', 'Assam'],
  ['bihar', 'Bihar'], ['chhattisgarh', 'Chhattisgarh'], ['goa', 'Goa'], ['gujarat', 'Gujarat'],
  ['haryana', 'Haryana'], ['himachal-pradesh', 'Himachal Pradesh'], ['jharkhand', 'Jharkhand'],
  ['karnataka', 'Karnataka'], ['kerala', 'Kerala'], ['madhya-pradesh', 'Madhya Pradesh'],
  ['maharashtra', 'Maharashtra'], ['manipur', 'Manipur'], ['meghalaya', 'Meghalaya'], ['mizoram', 'Mizoram'],
  ['nagaland', 'Nagaland'], ['odisha', 'Odisha'], ['punjab', 'Punjab'], ['rajasthan', 'Rajasthan'],
  ['sikkim', 'Sikkim'], ['tamil-nadu', 'Tamil Nadu'], ['telangana', 'Telangana'], ['tripura', 'Tripura'],
  ['uttar-pradesh', 'Uttar Pradesh'], ['uttarakhand', 'Uttarakhand'], ['west-bengal', 'West Bengal'],
  ['jammu-and-kashmir', 'Jammu and Kashmir'], ['puducherry', 'Puducherry'],
].map(([slug, name]) => ({ slug, name, kind: 'state' }))

// [state slug, ...city names]. Metros, tier-2 cities and garment/textile hubs.
const CITIES_BY_STATE = {
  delhi: ['New Delhi'],
  'uttar-pradesh': ['Ghaziabad', 'Greater Noida', 'Meerut', 'Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Prayagraj', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur'],
  haryana: ['Faridabad', 'Sonipat', 'Panipat', 'Karnal', 'Ambala', 'Hisar', 'Rohtak'],
  maharashtra: ['Pune', 'Thane', 'Navi Mumbai', 'Nagpur', 'Nashik', 'Aurangabad', 'Bhiwandi', 'Solapur', 'Kolhapur', 'Ichalkaranji'],
  gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'],
  rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Bhilwara', 'Ajmer'],
  punjab: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali', 'Patiala', 'Bathinda'],
  chandigarh: ['Chandigarh'],
  uttarakhand: ['Dehradun', 'Haridwar'],
  'himachal-pradesh': ['Shimla'],
  'jammu-and-kashmir': ['Jammu'],
  'madhya-pradesh': ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior'],
  chhattisgarh: ['Raipur'],
  bihar: ['Patna'],
  jharkhand: ['Ranchi', 'Jamshedpur'],
  odisha: ['Bhubaneswar', 'Cuttack'],
  'west-bengal': ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur'],
  assam: ['Guwahati'],
  karnataka: ['Bangalore', 'Mysore', 'Mangalore', 'Hubli'],
  'tamil-nadu': ['Chennai', 'Coimbatore', 'Tirupur', 'Madurai', 'Erode', 'Salem', 'Karur', 'Trichy'],
  kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
  telangana: ['Hyderabad', 'Warangal'],
  'andhra-pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur'],
}
export const CITIES = Object.entries(CITIES_BY_STATE).flatMap(([state, names]) =>
  names.map((name) => ({ slug: name.toLowerCase().replace(/\s+/g, '-'), name, kind: 'city', state })),
)

export const WIDE_LOCATIONS = [...STATES, ...CITIES]

// Longest slug first so "navi-mumbai" / "greater-noida" / "new-delhi" beat "mumbai" / "noida" / "delhi".
const LOCATION_MATCH_ORDER = [...LOCATIONS, ...WIDE_LOCATIONS].sort((a, b) => b.slug.length - a.slug.length)

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function titleCase(slugFragment) {
  return slugFragment
    .split('-')
    .map((w) => {
      if (w === 'uv' || w === 'dtf' || w === 'ink' || w === '3d') return w.toUpperCase()
      if (w === 'tshirt' || w === 'tshirts') return 'T-Shirt' + (w.endsWith('s') ? 's' : '')
      return w.charAt(0).toUpperCase() + w.slice(1)
    })
    .join(' ')
}

/**
 * Parse an /s/:keyword slug into its dimensions.
 * Handles: [product]-for-[application], [product]-[businessType]-[location],
 * and any combination of the three, plus unknown/free-form slugs.
 */
export function parseKeywordSlug(slug) {
  let rest = slug.toLowerCase()

  // 1. Match product (canonical slug or alias) — longest match wins
  let matchedProduct = null
  let matchedName = null
  const candidates = []
  for (const p of SEO_PRODUCTS) {
    candidates.push({ slug: p.slug, name: p.name, product: p })
    for (const a of p.aliases) candidates.push({ slug: a.slug, name: a.name, product: p })
  }
  candidates.sort((a, b) => b.slug.length - a.slug.length)
  for (const c of candidates) {
    if (rest === c.slug || rest.startsWith(c.slug + '-')) {
      matchedProduct = c.product
      matchedName = c.name
      rest = rest.slice(c.slug.length).replace(/^-/, '')
      break
    }
  }

  // 2. Match location (always at the end)
  let location = null
  for (const loc of LOCATION_MATCH_ORDER) {
    if (rest === loc.slug || rest.endsWith('-' + loc.slug)) {
      location = loc
      rest = rest.slice(0, rest.length - loc.slug.length).replace(/-$/, '')
      break
    }
  }

  // 3. Match business type
  let businessType = null
  for (const bt of BUSINESS_TYPES) {
    if (rest === bt.slug || rest.endsWith('-' + bt.slug)) {
      businessType = bt
      rest = rest.slice(0, rest.length - bt.slug.length).replace(/-$/, '')
      break
    }
  }

  // 4. Whatever remains after "for-" is the application
  let application = null
  const forMatch = rest.match(/^for-(.+)$/) || rest.match(/^(.+)$/)
  if (forMatch && forMatch[1]) application = forMatch[1]

  return {
    product: matchedProduct,
    productName: matchedName,
    application: application ? titleCase(application) : null,
    applicationSlug: application || null,
    businessType,
    location,
  }
}

/** Build the H1 for a parsed keyword, e.g. "UV DTF Sticker for Glass Manufacturer in Delhi" */
export function buildH1(parsed, fallbackSlug) {
  if (!parsed.productName) return titleCase(fallbackSlug)
  let h1 = parsed.productName
  if (parsed.application) h1 += ` for ${parsed.application}`
  if (parsed.businessType) h1 += ` ${parsed.businessType.name}`
  if (parsed.location) h1 += ` in ${parsed.location.name}`
  return h1
}

/** Build the <title> tag */
export function buildTitle(h1) {
  return `${h1} | Best Price & Bulk Quote | DSK Printers`
}

/** Build meta description */
// Each part answers a different searcher question (what is it good for, price,
// who/where from, how to order) so snippets differ page to page.
export function buildMetaDescription(h1, parsed) {
  const p = parsed.product
  if (!p) {
    return `${h1} from DSK Printers, New Delhi. DTF & UV DTF sticker manufacturer since 2015, pan-India delivery. WhatsApp us for a quote.`
  }
  const subject = parsed.application ? `${parsed.productName} for ${parsed.application}` : parsed.productName
  const what = parsed.application ? p.benefit : `${p.benefit}, for ${p.uses}`
  const price = p.price ? `, from ${p.price}` : ''
  const made = { supplier: 'Direct supplier, Delhi factory', wholesaler: 'Wholesale rates, Delhi factory' }[parsed.businessType?.slug] || 'Made in our Delhi factory'
  const where = parsed.location && parsed.location.slug !== 'india' ? `delivered to ${parsed.location.name}` : 'pan-India delivery'
  return `${subject}: ${what}${price}. ${made} since 2015, ${where}. WhatsApp for a quote.`
}

/** "UV DTF Sticker" -> "UV DTF Stickers"; leaves "Labels" / "T-Shirt Printing" alone. */
export function pluralName(name) {
  return /(s|ing)$/i.test(name) ? name : `${name}s`
}

/**
 * Score a product's relevance against a parsed keyword (0 = irrelevant).
 * Uses category mapping first, then tags/applications/alternateNames/name/desc.
 */
export function scoreProduct(product, parsed, rawSlug) {
  let score = 0
  const words = rawSlug.toLowerCase().split('-').filter((w) => w.length > 2)
  const haystackParts = [
    product.name,
    product.desc,
    ...(product.tags || []),
    ...(product.applications || []),
    ...(product.alternateNames || []),
  ]
  const haystack = haystackParts.join(' ').toLowerCase()

  if (parsed.product && parsed.product.categorySlugs.includes(product.category)) score += 10
  if (parsed.applicationSlug) {
    const app = parsed.applicationSlug.replace(/-/g, ' ')
    if (haystack.includes(app)) score += 5
  }
  for (const w of words) {
    if (haystack.includes(w)) score += 1
  }
  return score
}

/** Keyword pages for the core LOCATIONS: every combination (these pages already rank). */
export function generateCoreKeywordSlugs() {
  const slugs = new Set()

  for (const p of SEO_PRODUCTS) {
    const names = [{ slug: p.slug }, ...p.aliases]

    for (const n of names) {
      // Product alone
      slugs.add(n.slug)

      // Product + application
      for (const app of p.applications) {
        slugs.add(`${n.slug}-for-${app}`)
      }

      // Product + business type (+ location)
      for (const bt of BUSINESS_TYPES) {
        slugs.add(`${n.slug}-${bt.slug}`)
        for (const loc of LOCATIONS) {
          slugs.add(`${n.slug}-${bt.slug}-${loc.slug}`)
        }
      }

      // Product + location
      for (const loc of LOCATIONS) {
        slugs.add(`${n.slug}-${loc.slug}`)
      }

      // Product + application + business type + location (canonical name only,
      // to keep the sitemap focused and avoid thin-content explosion)
      if (n.slug === p.slug) {
        for (const app of p.applications) {
          for (const bt of BUSINESS_TYPES) {
            for (const loc of LOCATIONS) {
              slugs.add(`${n.slug}-for-${app}-${bt.slug}-${loc.slug}`)
            }
          }
        }
      }
    }
  }

  return [...slugs].sort()
}

/** "[product] [type] in [state/city]" pages for WIDE_LOCATIONS, wide products only. */
export function generateLocationKeywordSlugs() {
  const slugs = []
  for (const p of SEO_PRODUCTS.filter((x) => x.wide)) {
    for (const bt of BUSINESS_TYPES) {
      for (const loc of WIDE_LOCATIONS) slugs.push(`${p.slug}-${bt.slug}-${loc.slug}`)
    }
  }
  return slugs.sort()
}

/** Generate every keyword slug for the sitemap. */
export function generateAllKeywordSlugs() {
  return [...new Set([...generateCoreKeywordSlugs(), ...generateLocationKeywordSlugs()])].sort()
}

let knownSlugs = null
/** True only for slugs we publish; anything else under /s/ is a made-up URL and gets noindex. */
export function isKnownKeywordSlug(slug) {
  knownSlugs ??= new Set(generateAllKeywordSlugs())
  return knownSlugs.has(String(slug).toLowerCase())
}

const findLocation = (slug) => LOCATION_MATCH_ORDER.find((l) => l.slug === slug)

/** "Ludhiana, Punjab" for cities, plain name otherwise. */
export function placeName(loc) {
  if (!loc) return 'India'
  const state = loc.kind === 'city' && findLocation(loc.state)
  return state && state.slug !== loc.slug ? `${loc.name}, ${state.name}` : loc.name
}

/** Places worth linking from a location page: a city's state + sibling cities, or a state's cities. */
export function nearbyLocations(loc) {
  if (!loc) return []
  if (loc.kind === 'state') return CITIES.filter((c) => c.state === loc.slug)
  if (loc.kind === 'city') {
    const state = findLocation(loc.state)
    const siblings = CITIES.filter((c) => c.state === loc.state && c.slug !== loc.slug)
    return [...(state && state.slug !== loc.slug ? [state] : []), ...siblings]
  }
  return []
}

/** Related keywords for internal linking on a landing page. */
export function relatedKeywords(parsed, limit = 16) {
  if (!parsed.product) return []
  const p = parsed.product
  const out = []

  // Location pages link to nearby places and the other wide product in the same place,
  // so every new city/state page is reachable from its neighbours, not only the sitemap.
  if (p.wide && parsed.location) {
    const bt = parsed.businessType || BUSINESS_TYPES[1]
    for (const loc of nearbyLocations(parsed.location)) {
      out.push({ slug: `${p.slug}-${bt.slug}-${loc.slug}`, label: `${p.name} ${bt.name} in ${loc.name}` })
    }
    for (const other of SEO_PRODUCTS.filter((x) => x.wide && x !== p)) {
      out.push({ slug: `${other.slug}-${bt.slug}-${parsed.location.slug}`, label: `${other.name} ${bt.name} in ${parsed.location.name}` })
    }
  }

  for (const app of p.applications) {
    out.push({ slug: `${p.slug}-for-${app}`, label: `${p.name} for ${titleCase(app)}` })
  }
  for (const bt of BUSINESS_TYPES) {
    for (const loc of LOCATIONS) {
      out.push({
        slug: `${p.slug}-${bt.slug}-${loc.slug}`,
        label: `${p.name} ${bt.name} in ${loc.name}`,
      })
    }
  }
  for (const a of p.aliases) {
    out.push({ slug: a.slug, label: a.name })
  }

  return out.slice(0, limit)
}
