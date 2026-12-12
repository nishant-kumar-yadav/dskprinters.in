import { Router } from 'express'
import { getReviews } from '../services/googleReviews.js'

const router = Router()

// GET /api/reviews → { rating, count, mapsUrl, writeReviewUrl, reviews[] } or 204 when unavailable
router.get('/', async (req, res, next) => {
  try {
    const data = await getReviews()
    if (!data) return res.status(204).end()
    res.set('Cache-Control', 'public, max-age=600').json(data)
  } catch (err) {
    next(err)
  }
})

export default router
