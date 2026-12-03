import { links } from '../data.js'

export default function Links({ className = 'links' }) {
  return (
    <div className={className}>
      {links.map((l) => (
        <a key={l.label} className="link" href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
          {l.label}
        </a>
      ))}
    </div>
  )
}
