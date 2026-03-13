import { footerCols } from '../data/content'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* brand column */}
        <div className="footer-brand">
          <span className="footer-logo">Sova</span>
          <p>
            Manhattan's boutique medical spa — where science, artistry,
            and genuine care converge to deliver natural, timeless beauty
            through the SOVA Method.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-btn" aria-label="Instagram">ig</a>
            <a href="#" className="social-btn" aria-label="Facebook">fb</a>
            <a href="#" className="social-btn" aria-label="Google">gm</a>
          </div>
        </div>

        {/* nav columns */}
        {footerCols.map((col) => (
          <div key={col.heading} className="footer-col">
            <h4>{col.heading}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© {year} SOVA Studio · All Rights Reserved · West Village, New York</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  )
}
