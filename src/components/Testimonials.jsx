import { testimonials } from '../data/content'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testi-header appear">
        <div>
          <span className="label" style={{ color: '#A07845' }}>Client Stories</span>
          <h2 className="heading testi-heading">
            What our<br /><em>clients</em> say.
          </h2>
        </div>
        <div className="rating">
          <div className="stars">★★★★★</div>
          <span className="rating-text">4.9 average · 370+ Google Reviews</span>
        </div>
      </div>

      <div className="testi-grid">
        {testimonials.map((item) => (
          <div key={item.id} className={`testi-card variant-${item.variant} appear`}>
            {item.variant === 'dark' && <div className="testi-glow" />}
            <p className="testi-quote">{item.quote}</p>
            <p className="testi-author">{item.author}</p>
            <p className="testi-context">{item.context}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
