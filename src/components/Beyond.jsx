import Board from './Board.jsx'
import Note from './Note.jsx'
import Photo from './Photo.jsx'
import { beyond } from '../data.js'

function Highlighted({ text, highlight }) {
  const i = text.indexOf(highlight)
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark>{highlight}</mark>
      {text.slice(i + highlight.length)}
    </>
  )
}

export default function Beyond({ onEnter }) {
  return (
    <Board id="beyond" tag="Beyond the code" hand="the commercial half" onEnter={onEnter}>
      <div className="beyond rv">
        <div className="wrap">
          <div className="card">
            <h2 style={{ marginBottom: 0 }}>
              <Highlighted text={beyond.heading} highlight={beyond.highlight} />
            </h2>
            <p>{beyond.body}</p>
          </div>
          <Note {...beyond.note} />
        </div>
        <div className="wins">
          {beyond.wins.map((w) => (
            <div className="win" key={w.cap}>
              <Photo src={w.image} alt={w.cap} />
              <div className="cap">{w.cap}</div>
              <span>{w.text}</span>
            </div>
          ))}
        </div>
      </div>
    </Board>
  )
}
