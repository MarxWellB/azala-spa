import { team } from '../data/content'
import './Team.css'

export default function Team() {
  return (
    <section className="team section" id="team">
      <div className="team-bg" />

      <div className="team-header">
        <div>
          <span className="label appear">Our Experts</span>
          <h2 className="heading appear">
            Meet the<br /><em>crafters</em><br />of beauty.
          </h2>
        </div>
        <p className="team-intro appear">
          Decades of combined expertise, a shared commitment
          to natural and lasting results.
        </p>
      </div>

      <div className="team-grid">
        {team.map((member) => (
          <div key={member.id} className="member-card appear">
            <div className="member-bg" style={{ background: member.bg }} />
            <div className="member-silhouette" />
            <div className="member-glow" />
            <div className="member-info">
              <span className="member-role">{member.role}</span>
              <p className="member-name">{member.name}</p>
              <p className="member-title">{member.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
