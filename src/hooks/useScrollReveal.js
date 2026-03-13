import { useEffect } from 'react'

// Watches all .appear elements and adds .in when they enter the viewport.
// Stagger delay is applied automatically to children of .stagger-parent.
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target) // fire once, no flicker
          }
        })
      },
      { threshold: 0.1 }
    )

    // slight delay so the DOM is fully painted after route render
    const timer = setTimeout(() => {
      document.querySelectorAll('.appear').forEach((el) => observer.observe(el))
    }, 50)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])
}
