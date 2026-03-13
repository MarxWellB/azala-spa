import { useState } from 'react'
import { quizSteps } from '../data/content'
import './Quiz.css'

export default function Quiz() {
  const [step, setStep]     = useState(0)  // 0–2 = questions, 3 = result
  const [picked, setPicked] = useState([]) // track selected option per step

  const choose = (label) => {
    setPicked([...picked, label])
    setTimeout(() => {
      setStep((s) => s + 1)
    }, 280)
  }

  const restart = () => {
    setStep(0)
    setPicked([])
  }

  const current = quizSteps[step]
  const done    = step >= quizSteps.length

  return (
    <section className="quiz section" id="quiz">
      <div className="quiz-bg" />
      <div className="quiz-inner">
        <span className="label appear">Skin Finder</span>
        <h2 className="heading appear">
          Not sure where<br />to <em>start?</em>
        </h2>
        <p className="quiz-intro appear">
          Answer 3 quick questions — we'll match you with your perfect treatment.
        </p>

        <div className="quiz-card appear">
          {!done ? (
            <>
              <p className="quiz-question">{current.question}</p>

              <div className="quiz-options">
                {current.options.map((opt) => {
                  const isSelected = picked[step] === opt.label
                  return (
                    <button
                      key={opt.label}
                      className={`quiz-opt ${isSelected ? 'selected' : ''}`}
                      onClick={() => choose(opt.label)}
                    >
                      <span className="opt-icon">{opt.icon}</span>
                      <span className="opt-label">{opt.label}</span>
                    </button>
                  )
                })}
              </div>

              {/* progress dots */}
              <div className="progress">
                {quizSteps.map((_, i) => (
                  <span key={i} className={`dot ${i <= step ? 'on' : ''}`} />
                ))}
              </div>
            </>
          ) : (
            // result card
            <div className="quiz-result">
              <div className="progress" style={{ justifyContent: 'flex-start', marginBottom: 20 }}>
                {quizSteps.map((_, i) => (
                  <span key={i} className="dot on" />
                ))}
              </div>
              <p className="result-tag">Your Personalized Match</p>
              <h3 className="result-title">We Recommend: Morpheus8</h3>
              <p className="result-body">
                Based on your answers, Morpheus8 is an excellent fit. This fractional RF
                microneedling treatment delivers deep skin remodeling — targeting wrinkles,
                texture, and firmness with minimal downtime and stunning, natural results.
              </p>
              <div className="result-actions">
                <a href="#booking" className="btn-glow">Book a Consultation</a>
                <button className="btn-restart" onClick={restart}>Start over</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
