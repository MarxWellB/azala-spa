import './Hero.css'

// The floating stat cards around the orb
const stats = [
  { num: '370+', label: 'Reviews' },
  { num: '12yr', label: 'Experience' },
  { num: '98%', label: 'Satisfaction' },
]

export default function Hero() {
  return (
    <section className="hero">
      {/* ambient mesh + grain are pure CSS via ::before/::after */}

      <div className="hero-left">
        <div className="hero-pill">
          <span className="pill-dot" />
          <span>Now accepting new clients · West Village, NY</span>
        </div>

        <h1 className="hero-title">
          Where skin<br />
          meets <em>science</em><br />
          and <em>soul.</em>
        </h1>

        <p className="hero-sub">
          SOVA is a boutique medical spa in the heart of Manhattan.
          We craft personalized aesthetic journeys rooted in clinical
          precision and a deep respect for natural beauty.
        </p>

        <div className="hero-actions">
          <a href="#booking" className="btn-glow">Book a Consultation</a>
          <a href="#method"  className="btn-outline">Our Method</a>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-orb">
          <div className="orb-glow" />
          <div className="orb-shape">
            <div className="orb-light" />
            <div className="orb-shimmer" />
          </div>

          {stats.map((s, i) => (
            <div key={s.label} className={`float-card float-card-${i + 1}`}>
              <span className="fc-num">{s.num}</span>
              <span className="fc-label">{s.label}</span>
            </div>
          ))}

          {/* bokeh particles */}
          <div className="bokeh b1" />
          <div className="bokeh b2" />
          <div className="bokeh b3" />
        </div>
      </div>
    </section>
  )
}
