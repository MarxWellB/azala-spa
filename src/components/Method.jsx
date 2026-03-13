import { steps } from '../data/content'
import './Method.css'

export default function Method() {
  return (
    <section className="method section" id="method">
      <div className="method-bg" />

      <div className="method-grid">
        {/* left: text + steps */}
        <div className="method-text">
          <span className="label appear">The SOVA Method</span>
          <h2 className="heading appear">
            Healthy skin<br />
            is a <em>lifestyle,</em><br />
            not a moment.
          </h2>
          <p className="method-intro appear">
            At SOVA, we believe beauty comes from within. Every treatment plan
            is holistic, proactive, and personal — designed not for quick fixes,
            but for timeless, natural results that evolve with you.
          </p>

          <div className="steps">
            {steps.map((step) => (
              <div key={step.num} className="step appear">
                <span className="step-num">{step.num}</span>
                <div>
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* right: decorative circle */}
        <div className="circle-wrap appear">
          <div className="circle">
            <div className="circle-glow" />
            <span className="circle-word">SOVA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
