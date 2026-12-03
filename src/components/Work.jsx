import Board from './Board.jsx'
import Note from './Note.jsx'
import Rich from './Rich.jsx'
import { work } from '../data.js'

function Org({ org }) {
  return (
    <div className="wrap">
      {org.notes.map((n) => (
        <Note key={n.text} {...n} />
      ))}
      <div className="card">
        <a className="logo" href={org.url} target="_blank" rel="noreferrer" aria-label={org.org}>
          <img src={org.logo} alt={org.org} style={{ height: org.logoHeight }} />
        </a>
        <p className="role">
          <mark>{org.role}</mark>
        </p>
        <ul className="bullets">
          {org.bullets.map((b) => (
            <li key={b}>
              <Rich text={b} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Work({ onEnter }) {
  return (
    <Board id="work" tag="Work" onEnter={onEnter}>
      <h2 className="rv">
        <mark className="b">Work</mark> experience
      </h2>
      <div className="work rv">
        {work.map((o) => (
          <Org key={o.org} org={o} />
        ))}
      </div>
    </Board>
  )
}
