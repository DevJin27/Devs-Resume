// Tiny inline markup for data.js strings: **bold** and ==bold highlighted==.
export default function Rich({ text }) {
  const parts = text.split(/(\*\*.+?\*\*|==.+?==)/g)
  return parts.map((p, i) => {
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>
    if (p.startsWith('==')) return (
      <mark key={i}>
        <strong>{p.slice(2, -2)}</strong>
      </mark>
    )
    return p
  })
}
