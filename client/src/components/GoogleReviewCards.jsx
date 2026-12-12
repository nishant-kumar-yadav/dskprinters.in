import { Star, ExternalLink } from 'lucide-react'
import '../pages/pages.css'

export const Stars = ({ value, size }) =>
  Array.from({ length: 5 }).map((_, i) => (
    <Star
      key={i}
      size={size}
      fill={i < Math.round(value) ? '#eab308' : 'none'}
      color={i < Math.round(value) ? '#eab308' : '#e2e8f0'}
    />
  ))

export const GoogleG = () => <span className="google-g" aria-hidden="true">G</span>

// Review cards from /api/reviews data (shared by Reviews page and Home).
export default function GoogleReviewCards({ data, className = '' }) {
  return (
    <div className={`reviews-masonry ${className}`}>
      {data.reviews.map((r, index) => (
        <div key={r.url || index} className="review-custom-card card">
          <div className="review-card-header">
            {r.photo ? (
              <img className="avatar" src={r.photo} alt="" referrerPolicy="no-referrer" loading="lazy" />
            ) : (
              <div className={`avatar ${index % 2 ? 'avatar-red' : 'avatar-blue'}`}>{r.author?.[0] || '?'}</div>
            )}
            <div className="author-meta">
              <a href={r.authorUrl} target="_blank" rel="noopener noreferrer"><strong>{r.author}</strong></a>
              <span>{r.when}</span>
            </div>
            <span className="review-date"><GoogleG /></span>
          </div>
          <div className="review-card-rating"><Stars value={r.rating} size={15} /></div>
          {r.text && <blockquote>&ldquo;{r.text}&rdquo;</blockquote>}
          <a className="review-source" href={r.url || data.mapsUrl} target="_blank" rel="noopener noreferrer">
            Posted on Google <ExternalLink size={12} />
          </a>
        </div>
      ))}
    </div>
  )
}
