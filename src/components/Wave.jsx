import './Wave.css'

// A simple SVG curve between sections.
// `top` and `bottom` are CSS color values.
// `flip` inverts the curve direction.
export default function Wave({ top, bottom, flip = false }) {
  const path = flip
    ? 'M0,80 C360,0 1080,0 1440,80 L1440,80 L0,80 Z'
    : 'M0,0 C480,80 960,80 1440,0 L1440,80 L0,80 Z'

  return (
    <div className="wave" style={{ background: top }}>
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        height="80"
        aria-hidden="true"
      >
        <path d={path} fill={bottom} />
      </svg>
    </div>
  )
}
