import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Star, ExternalLink, PenLine } from 'lucide-react'
import CTABand from '../components/CTABand.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { COMPANY, fetchGoogleReviews } from '../api.js'
import './pages.css'

const Stars = ({ value, size }) =>
  Array.from({ length: 5 }).map((_, i) => (
    <Star
      key={i}
      size={size}
      fill={i < Math.round(value) ? '#eab308' : 'none'}
      color={i < Math.round(value) ? '#eab308' : '#e2e8f0'}
    />
  ))

const GoogleG = () => <span className="google-g" aria-hidden="true">G</span>

export default function Reviews() {
  const ref = useReveal()
  const [data, setData] = useState(undefined) // undefined = loading, null = unavailable

  useEffect(() => {
    fetchGoogleReviews().then(setData)
  }, [])

  const mapsUrl = data?.mapsUrl || COMPANY.googleReviewsUrl

  return (
    <div className="page" ref={ref}>
      <Helmet>
        <title>Customer Reviews | DSK Printers</title>
        <meta
          name="description"
          content={`${data ? `Rated ${data.rating} from ${data.count}+ Google reviews. ` : ''}Read real Google reviews of DSK Printers, DTF and UV DTF sticker manufacturer in Naraina, New Delhi.`}
        />
      </Helmet>

      <section className="reviews-hero">
        <div className="container reviews-hero-inner">
          <div className="reviews-summary-card card">
            <span className="section-eyebrow text-center">VERIFIED ON GOOGLE</span>
            {data ? (
              <div className="aggregate-score">
                <h2>{data.rating.toFixed(1)}</h2>
                <div className="aggregate-stars"><Stars value={data.rating} size={24} /></div>
                <p><GoogleG /> Based on {data.count.toLocaleString('en-IN')} Google reviews</p>
              </div>
            ) : (
              <div className="aggregate-score">
                <p><GoogleG /> {data === undefined ? 'Loading Google rating…' : 'See what our customers say on Google'}</p>
              </div>
            )}
            <div className="trust-platforms">
              <a className="btn btn-primary btn-sm" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Read all reviews on Google <ExternalLink size={14} />
              </a>
              {data?.writeReviewUrl && (
                <a className="btn btn-outline btn-sm" href={data.writeReviewUrl} target="_blank" rel="noopener noreferrer">
                  <PenLine size={14} /> Write a review
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {data?.reviews?.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="container">
            <div className="section-head text-center">
              <span className="section-eyebrow">RECENT GOOGLE REVIEWS</span>
              <h2 className="section-title">What Our Customers Say</h2>
            </div>

            <div className="reviews-masonry reveal">
              {data.reviews.map((r, index) => (
                <div key={r.url || index} className="review-custom-card card">
                  <div className="review-card-header">
                    {r.photo ? (
                      <img className="avatar" src={r.photo} alt="" referrerPolicy="no-referrer" loading="lazy" />
                    ) : (
                      <div className={`avatar ${index % 2 ? 'avatar-red' : 'avatar-blue'}`}>
                        {r.author?.[0] || '?'}
                      </div>
                    )}
                    <div className="author-meta">
                      <a href={r.authorUrl} target="_blank" rel="noopener noreferrer"><strong>{r.author}</strong></a>
                      <span>{r.when}</span>
                    </div>
                    <span className="review-date"><GoogleG /></span>
                  </div>
                  <div className="review-card-rating"><Stars value={r.rating} size={15} /></div>
                  {r.text && <blockquote>&ldquo;{r.text}&rdquo;</blockquote>}
                  <a className="review-source" href={r.url || mapsUrl} target="_blank" rel="noopener noreferrer">
                    Posted on Google <ExternalLink size={12} />
                  </a>
                </div>
              ))}
            </div>

            <div className="text-center" style={{ marginTop: 32 }}>
              <a className="btn btn-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                See all {data.count.toLocaleString('en-IN')} reviews on Google <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>
      )}

      <CTABand
        headline="Ready to experience premium print quality?"
        subtext="Join 500+ garment manufacturers and retailers who trust DSK Printers."
        variant="blue"
      />
    </div>
  )
}
