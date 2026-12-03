import { useEffect, useRef, useState } from 'react'

// One full-screen board. Adds the `in` class once it scrolls into view so children with `rv` animate in.
export default function Board({ id, tag, hand, className = '', children, onEnter }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true)
            onEnter && onEnter(id)
          }
        })
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [id, onEnter])

  return (
    <section ref={ref} id={id} className={`board ${className} ${seen ? 'in' : ''}`}>
      <div className="inner">
        <div className="head">
          <span className="tag">{tag}</span>
          <span className="hand">{hand}</span>
        </div>
        <div className="body">{children}</div>
      </div>
    </section>
  )
}
