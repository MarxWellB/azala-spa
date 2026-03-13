import { useCursor } from '../hooks/useCursor'
import './Cursor.css'

export default function Cursor() {
  const { dot, ring } = useCursor()

  return (
    <>
      <div ref={dot}  className="cursor-dot"  />
      <div ref={ring} className="cursor-ring" />
    </>
  )
}
