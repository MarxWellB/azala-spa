import { tickerItems } from '../data/content'
import './Ticker.css'

export default function Ticker() {
  // duplicate list so the scroll loops seamlessly
  const doubled = [...tickerItems, ...tickerItems]

  return (
    <div className="ticker-wrap">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
