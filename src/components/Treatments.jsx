import { treatments } from '../data/content'
import './Treatments.css'

export default function Treatments() {
  return (
    <section className="treatments section" id="treatments">
      <div className="treatments-header appear">
        <div>
          <span className="label" style={{ color: '#A07845' }}>Our Treatments</span>
          <h2 className="heading" style={{ color: 'var(--bg-deep)' }}>
            Curated for<br /><em>every skin.</em>
          </h2>
        </div>
        <a href="#" className="link-arrow">View All Procedures</a>
      </div>

      <div className="cards-grid">
        {treatments.map((item) => (
          <div
            key={item.id}
            className={`treatment-card appear ${item.span === 'row' ? 'span-row' : ''} ${item.span === 'col' ? 'span-col' : ''}`}
          >
            <div
              className="card-bg"
              style={{ background: item.bg }}
            />
            <div
              className="card-flare"
              style={{ background: item.flare }}
            />
            <div className="card-content">
              <span className="card-tag">{item.tag}</span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-sub">{item.sub}</p>
            </div>
            <div className="card-chip">Explore →</div>
          </div>
        ))}
      </div>
    </section>
  )
}
