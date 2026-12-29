import { reviews } from '../../data/content.ts'
import './Reviews.css'

export default function Reviews() {
  return (
    <section id="reviews">
      <div className="wrap reviews-inner">
        <h2 className="section-title">
          מה אומרים <span className="text-accent">אחרי.</span>
        </h2>
        <div className="reviews-list">
          {reviews.map((review, index) => (
            <figure key={index} className="review">
              <blockquote>
                {review.quote}
                <span className="bubble-tail" aria-hidden="true" />
              </blockquote>
              <figcaption>{review.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
