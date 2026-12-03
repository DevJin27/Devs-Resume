import { useEffect, useRef, useState } from 'react'

// One full-screen board. Adds the `in` class once it scrolls into view so children with `rv` animate in.
export default function Board({ id, tag, className = '', children, onEnter }) {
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
    <section ref={ref} id={id} aria-label={tag} className={`board ${className} ${seen ? 'in' : ''}`}>
      <div className="inner">
        <div className="body">{children}</div>
      </div>
    </section>
  )
}
