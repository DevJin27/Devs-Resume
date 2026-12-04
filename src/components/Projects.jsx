import { useState } from 'react'
import Board from './Board.jsx'
import Photo from './Photo.jsx'
import Lightbox from './Lightbox.jsx'
import { projects } from '../data.js'

export default function Projects({ onEnter }) {
  const [view, setView] = useState(null) // { project, i }

  return (
    <Board id="projects" tag="Projects" onEnter={onEnter}>
      <div className="projects rv">
        {projects.map((p) => {
          const imgs = p.images || []
          return (
            <div className={`polaroid ${p.rotate}`} key={p.name}>
              {imgs.length > 0 && (
                <button
                  type="button"
                  className="shotbtn"
                  onClick={() => setView({ project: p, i: 0 })}
                  aria-label={`View ${p.name} screenshots`}
                >
                  <Photo src={imgs[0]} alt={`${p.name} screenshot`} />
                  <span className="shotbadge">{imgs.length > 1 ? `${imgs.length} screens` : 'View'}</span>
                </button>
              )}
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
          )
        })}
      </div>
      {view && (
        <Lightbox
          images={view.project.images}
          index={view.i}
          onIndex={(i) => setView({ project: view.project, i })}
          onClose={() => setView(null)}
          label={view.project.name}
        />
      )}
    </Board>
  )
}
