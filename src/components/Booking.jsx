import { useState } from 'react'
import { perks, team } from '../data/content'
import './Booking.css'

export default function Booking() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', interest: '', provider: '',
  })

  const update = (field) => (e) =>
    setForm({ ...form, [field]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ firstName: '', lastName: '', email: '', phone: '', interest: '', provider: '' })
    }, 3500)
  }

  return (
    <section className="booking section" id="booking">
      <div className="booking-bg" />

      <div className="booking-inner">
        {/* left */}
        <div className="booking-text">
          <span className="label appear">Start Your Journey</span>
          <h2 className="heading appear">
            Book your<br /><em>consultation</em><br />today.
          </h2>
          <p className="booking-intro appear">
            Our first consultation is a comprehensive skin analysis — we'll build
            a personalized treatment plan designed entirely around your goals.
          </p>

          <ul className="perks appear">
            {perks.map((perk) => (
              <li key={perk} className="perk">
                <span className="perk-dot" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* right: form */}
        <form className="booking-form appear" onSubmit={submit}>
          <p className="form-title">Request a Consultation</p>

          <div className="row-two">
            <input
              className="field"
              type="text"
              placeholder="First Name"
              value={form.firstName}
              onChange={update('firstName')}
            />
            <input
              className="field"
              type="text"
              placeholder="Last Name"
              value={form.lastName}
              onChange={update('lastName')}
            />
          </div>

          <input
            className="field"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={update('email')}
          />
          <input
            className="field"
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={update('phone')}
          />

          <select
            className="field field-select"
            value={form.interest}
            onChange={update('interest')}
          >
            <option value="" disabled>Area of Interest</option>
            <option>Face Treatments</option>
            <option>Injectables</option>
            <option>Body Treatments</option>
            <option>General Consultation</option>
          </select>

          <select
            className="field field-select"
            value={form.provider}
            onChange={update('provider')}
          >
            <option value="" disabled>Preferred Provider</option>
            {team.map((m) => (
              <option key={m.id}>{m.name}</option>
            ))}
            <option>No preference</option>
          </select>

          <button
            type="submit"
            className={`form-submit ${sent ? 'sent' : ''}`}
          >
            {sent ? '✓ Request Received' : 'Request Consultation →'}
          </button>
        </form>
      </div>
    </section>
  )
}
