import { useRef, useState } from 'react'

// A sticky note you can drag around. Uses the CSS `translate` property so the CSS rotation stays intact.
export default function Note({ text, color = 'y', cls = '' }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [drag, setDrag] = useState(false)
  const origin = useRef(null)

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    origin.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
    setDrag(true)
  }
  const move = (e) => {
    if (!origin.current) return
    setPos({ x: e.clientX - origin.current.x, y: e.clientY - origin.current.y })
  }
  const up = () => {
    origin.current = null
    setDrag(false)
  }

  return (
    <div
      className={`note ${color} ${cls} ${drag ? 'drag' : ''}`}
      style={{ translate: `${pos.x}px ${pos.y}px` }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      {text}
    </div>
  )
}
