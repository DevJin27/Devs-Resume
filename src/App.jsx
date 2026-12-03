import { useCallback, useEffect, useState } from 'react'
import Tabs from './components/Tabs.jsx'
import Who from './components/Who.jsx'
import Work from './components/Work.jsx'
import Outside from './components/Outside.jsx'
import Projects from './components/Projects.jsx'
import Beyond from './components/Beyond.jsx'
import Talk from './components/Talk.jsx'
import { sections } from './data.js'

// Drop your photo at public/photo.jpg and set this to '/photo.jpg'.
const PHOTO = null

export default function App() {
  const [active, setActive] = useState('who')
  const onEnter = useCallback((id) => setActive(id), [])

  // Arrow keys and page keys move one board at a time.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onKey = (ev) => {
      const down = ['ArrowDown', 'PageDown', ' '].includes(ev.key)
      const up = ['ArrowUp', 'PageUp'].includes(ev.key)
      if (!down && !up) return
      if (['INPUT', 'TEXTAREA'].includes(ev.target.tagName)) return
      ev.preventDefault()
      const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
      let cur = 0
      let best = Infinity
      els.forEach((el, i) => {
        const d = Math.abs(el.getBoundingClientRect().top)
        if (d < best) {
          best = d
          cur = i
        }
      })
      const next = up ? Math.max(0, cur - 1) : Math.min(els.length - 1, cur + 1)
      els[next].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <Tabs active={active} />
      <Who onEnter={onEnter} photo={PHOTO} />
      <Work onEnter={onEnter} />
      <Outside onEnter={onEnter} />
      <Projects onEnter={onEnter} />
      <Beyond onEnter={onEnter} />
      <Talk onEnter={onEnter} />
    </>
  )
}
