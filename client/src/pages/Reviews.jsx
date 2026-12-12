import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ExternalLink, PenLine } from 'lucide-react'
import GoogleReviewCards, { Stars, GoogleG } from '../components/GoogleReviewCards.jsx'
import CTABand from '../components/CTABand.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { COMPANY, fetchGoogleReviews } from '../api.js'
import './pages.css'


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

            <GoogleReviewCards data={data} className="reveal" />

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
