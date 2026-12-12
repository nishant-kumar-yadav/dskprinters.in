/**
 * Google reviews via Places API (New), with two guards on cost:
 *  1. Reviews are kept in memory and refreshed at most every REFRESH_MS,
 *     so visitors never trigger a Google call directly.
 *  2. A per-month counter in MongoDB stops all calls once MONTHLY_CAP is hit
 *     (survives server restarts). The last good result keeps being served.
 *
 * Env: GOOGLE_PLACES_KEY, GOOGLE_PLACE_ID, optional GOOGLE_REVIEWS_MONTHLY_CAP (default 900)
 */
import mongoose from 'mongoose'

const REFRESH_MS = 6 * 60 * 60 * 1000 // 4 calls/day ≈ 124/month
const RETRY_MS = 15 * 60 * 1000 // after a failed call, wait before trying again
const MONTHLY_CAP = Number(process.env.GOOGLE_REVIEWS_MONTHLY_CAP) || 900

const ApiUsage =
  mongoose.models.ApiUsage ||
  mongoose.model('ApiUsage', new mongoose.Schema({ _id: String, count: Number }))

let cache = null // last good payload
let nextFetchAt = 0
let inflight = null

const monthKey = () => `google-reviews-${new Date().toISOString().slice(0, 7)}`

// Atomically take one call from this month's budget. False = cap reached.
async function takeQuota() {
  try {
    const doc = await ApiUsage.findOneAndUpdate(
      { _id: monthKey(), count: { $lt: MONTHLY_CAP } },
      { $inc: { count: 1 } },
      { upsert: true, new: true }
    )
    return !!doc
  } catch (err) {
    if (err.code === 11000) return false // doc exists with count >= cap, upsert collided
    throw err
  }
}

async function fetchFromGoogle() {
  const { GOOGLE_PLACES_KEY: key, GOOGLE_PLACE_ID: placeId } = process.env
  if (!(await takeQuota())) {
    console.warn(`[reviews] monthly cap of ${MONTHLY_CAP} Google calls reached; serving cache`)
    return null
  }
  const res = await fetch(`https://places.googleapis.com/v1/places/${placeId}?languageCode=en`, {
    headers: {
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
    },
  })
  if (!res.ok) throw new Error(`Places API ${res.status}: ${(await res.text()).slice(0, 200)}`)
  const p = await res.json()
  return {
    rating: p.rating,
    count: p.userRatingCount,
    mapsUrl: p.googleMapsUri,
    writeReviewUrl: `https://search.google.com/local/writereview?placeid=${placeId}`,
    // Owner's choice: hide 1–2★ reviews on the site (all remain visible via the Google link).
    reviews: (p.reviews || []).filter((r) => r.rating >= 3).map((r) => ({
      author: r.authorAttribution?.displayName,
      authorUrl: r.authorAttribution?.uri,
      photo: r.authorAttribution?.photoUri,
      rating: r.rating,
      text: r.text?.text || r.originalText?.text || '',
      when: r.relativePublishTimeDescription,
      url: r.googleMapsUri,
    })),
  }
}

export const isConfigured = () => !!(process.env.GOOGLE_PLACES_KEY && process.env.GOOGLE_PLACE_ID)

export async function getReviews() {
  if (!isConfigured() || Date.now() < nextFetchAt) return cache
  // One refresh at a time, even if many visitors arrive together.
  inflight ||= fetchFromGoogle()
    .then((data) => {
      if (data) cache = data
      nextFetchAt = Date.now() + REFRESH_MS
    })
    .catch((err) => {
      console.error('[reviews]', err.message)
      nextFetchAt = Date.now() + RETRY_MS
    })
    .finally(() => (inflight = null))
  await inflight
  return cache
}
