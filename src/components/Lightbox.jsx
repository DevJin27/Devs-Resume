import { useEffect } from 'react'

// Full-screen viewer for a set of screenshots. Esc closes, left/right arrows page through.
export default function Lightbox({ images, index, onIndex, onClose, label }) {
  const n = images.length
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onIndex((index + 1) % n)
      else if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [index, n, onClose, onIndex])

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <img src={images[index]} alt={`${label}, screen ${index + 1} of ${n}`} onClick={(e) => e.stopPropagation()} />
      <button className="lb-x" onClick={onClose} aria-label="Close">
        ×
      </button>
      {n > 1 && (
        <>
          <button
            className="lb-n lb-prev"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index - 1 + n) % n)
            }}
            aria-label="Previous screen"
          >
            ‹
          </button>
          <button
            className="lb-n lb-next"
            onClick={(e) => {
              e.stopPropagation()
              onIndex((index + 1) % n)
            }}
            aria-label="Next screen"
          >
            ›
          </button>
          <span className="lb-count">
            {index + 1} / {n}
          </span>
        </>
      )}
    </div>
  )
}
