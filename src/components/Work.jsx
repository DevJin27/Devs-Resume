import Board from './Board.jsx'
import Note from './Note.jsx'
import { work } from '../data.js'

function Org({ org }) {
  return (
    <div className="wrap">
      {org.notes.map((n) => (
        <Note key={n.text} {...n} />
      ))}
      <div className="card">
        <div className="org">
          <a href={org.url} target="_blank" rel="noreferrer" aria-label={org.org}>
            <img src={org.logo} alt={org.org} style={{ height: org.logoHeight }} />
          </a>
          <span className="when">{org.role}</span>
        </div>
        {org.systems.map((s) => (
          <div className="sys" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {s.out && <p className="out">{s.out}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Work({ onEnter }) {
  return (
    <Board id="work" tag="Work" hand="two internships, four things in production" onEnter={onEnter}>
      <h2 className="rv">
        Where the <mark className="b">hours</mark> went, and how I got them back.
      </h2>
      <div className="work rv">
        {work.map((o) => (
          <Org key={o.org} org={o} />
        ))}
      </div>
    </Board>
  )
}
