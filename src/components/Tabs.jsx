import { sections } from '../data.js'

export default function Tabs({ active }) {
  return (
    <nav className="tabs" aria-label="Sections">
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={`${s.tab} ${active === s.id ? 'on' : ''}`}>
          {s.label}
        </a>
      ))}
    </nav>
  )
}
