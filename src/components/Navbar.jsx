import { useState, useEffect } from 'react'
import { navLinks } from '../data/content'
import './Navbar.css'

export default function Navbar() {
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${stuck ? 'stuck' : ''}`}>
      <a href="#" className="logo">SOVA</a>

      <ul className="nav-links">
        {navLinks.map(({ label, href }) => (
          <li key={label}>
            <a href={href}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#booking" className="nav-cta">Book Now</a>
        </li>
      </ul>
    </nav>
  )
}
