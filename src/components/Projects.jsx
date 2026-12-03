import Board from './Board.jsx'
import Photo from './Photo.jsx'
import { projects } from '../data.js'

export default function Projects({ onEnter }) {
  return (
    <Board id="projects" tag="Projects" hand="built because I wanted them to exist" onEnter={onEnter}>
      <div className="projects rv">
        {projects.map((p) => (
          <div className={`polaroid ${p.rotate}`} key={p.name}>
            <Photo src={p.image} alt={p.name} label={p.slot} />
            <h3>{p.name}</h3>
            <div className="kind">{p.kind}</div>
            <p>{p.body}</p>
            <div className="out">{p.out}</div>
            <a className="link go" href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              {p.linkLabel}
            </a>
          </div>
        ))}
      </div>
    </Board>
  )
}
