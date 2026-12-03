import Board from './Board.jsx'
import Note from './Note.jsx'
import { outside } from '../data.js'

export default function Outside({ onEnter }) {
  return (
    <Board id="outside" tag="Outside the job" hand="the teaching half" onEnter={onEnter}>
      <h2 className="rv">
        Learning out loud, <mark className="p">teaching</mark> as I go.
      </h2>
      <div className="outside rv">
        {outside.map((o) => (
          <div className="wrap" key={o.tag}>
            {o.notes.map((n) => (
              <Note key={n.text} {...n} />
            ))}
            <div className="card">
              <span className="tag">{o.tag}</span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Board>
  )
}
