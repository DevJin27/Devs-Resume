// A taped photo slot. Pass `src` to show an image; without it the grey placeholder shows the slot label.
export default function Photo({ src, alt = '', label = 'Photo', className = '' }) {
  if (src) {
    return (
      <div className={`photo tape ${className}`} style={{ padding: 0, overflow: 'hidden' }}>
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    )
  }
  return (
    <div className={`photo tape ${className}`}>
      <span className="tag">{label}</span>
    </div>
  )
}
