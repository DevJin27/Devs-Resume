import Board from './Board.jsx'
import Note from './Note.jsx'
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
              {o.shots && o.shots.length > 0 && (
                <div className="shots">
                  {o.shots.map((s) => (
                    <div className="shot tape" key={s.src}>
                      <img src={s.src} alt={s.alt} loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </Board>
  )
}
