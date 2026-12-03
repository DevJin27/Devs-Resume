import Board from './Board.jsx'
import Note from './Note.jsx'
import Photo from './Photo.jsx'
import { outside } from '../data.js'

export default function Outside({ onEnter }) {
  return (
    <Board id="outside" tag="Outside the job" onEnter={onEnter}>
      <h2 className="rv">
        <mark className="p">Outside</mark> the job
      </h2>
      <div className="outside rv">
        {outside.map((o) => (
          <div className="wrap" key={o.tag}>
            {o.notes.map((n) => (
              <Note key={n.text} {...n} />
            ))}
            <div className="card">
              <p className="kicker">
                <mark>{o.tag}</mark>
              </p>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
              {o.shot && <Photo src={o.shot} alt={`Screenshot: ${o.tag}`} className="shot" />}
            </div>
          </div>
        ))}
      </div>
    </Board>
  )
}
