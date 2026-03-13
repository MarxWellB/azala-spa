import { useEffect, useRef } from 'react'

// Tracks mouse position and drives the cursor dot + ring
export function useCursor() {
  const dot  = useRef(null)
  const ring = useRef(null)

  // ring position lags behind for that smooth follow feel
  const mouse = useRef({ x: 0, y: 0 })
  const pos   = useRef({ x: 0, y: 0 })
  const raf   = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }

    const onEnter = () => {
      if (dot.current)  dot.current.style.opacity  = '1'
      if (ring.current) ring.current.style.opacity = '1'
    }

    const onLeave = () => {
      if (dot.current)  dot.current.style.opacity  = '0'
      if (ring.current) ring.current.style.opacity = '0'
    }

    const grow = () => {
      if (dot.current) {
        dot.current.style.width  = '20px'
        dot.current.style.height = '20px'
      }
    }

    const shrink = () => {
      if (dot.current) {
        dot.current.style.width  = '12px'
        dot.current.style.height = '12px'
      }
    }

    const loop = () => {
      // ease the ring toward the actual cursor
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12

      if (dot.current) {
        dot.current.style.left = mouse.current.x + 'px'
        dot.current.style.top  = mouse.current.y + 'px'
      }

      if (ring.current) {
        ring.current.style.left = pos.current.x + 'px'
        ring.current.style.top  = pos.current.y + 'px'
      }

      raf.current = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)

    // grow on any interactive element
    const targets = document.querySelectorAll('a, button, [data-cursor-grow]')
    targets.forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    raf.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return { dot, ring }
}
