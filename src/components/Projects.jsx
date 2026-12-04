import Board from './Board.jsx'
import Photo from './Photo.jsx'
import { projects } from '../data.js'

export default function Projects({ onEnter }) {
  return (
    <Board id="projects" tag="Projects" onEnter={onEnter}>
      <div className="projects rv">
        {projects.map((p) => (
          <div className={`polaroid ${p.rotate}`} key={p.name}>
            {p.image && <Photo src={p.image} alt={p.name} label={p.slot} />}
            <h3>{p.name}</h3>
            <div className="kind">{p.kind}</div>
            <p>{p.body}</p>
            <div className="out">{p.out}</div>
            {p.href ? (
              <a className="link go" href={p.href} target="_blank" rel="noreferrer">
                {p.linkLabel}
              </a>
            ) : (
              <span className="go muted">{p.linkLabel}</span>
            )}
          </div>
        ))}
      </div>
    </Board>
  )
}
