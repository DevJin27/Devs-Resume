import Board from './Board.jsx'
import Note from './Note.jsx'
import Photo from './Photo.jsx'
import Links from './Links.jsx'
import { who } from '../data.js'

export default function Who({ onEnter, photo }) {
  const [n1, n2, n3] = who.notes
  return (
    <Board id="who" tag="Dev Jindal" hand="the board, nov 2026" className="" onEnter={onEnter}>
      <div className="who">
        <div className="wrap rv">
          <Note {...n1} />
          <div className="card">
            <h1>
              I build <mark>AI that teams actually use.</mark>
            </h1>
            <p className="lede">{who.lede}</p>
            <Links />
          </div>
          <Note {...n2} />
        </div>
        <div className="wrap rv">
          <Photo src={photo} alt="Dev Jindal" />
          <Note {...n3} />
        </div>
      </div>
    </Board>
  )
}
