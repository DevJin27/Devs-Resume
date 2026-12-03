import Board from './Board.jsx'
import Note from './Note.jsx'
import Links from './Links.jsx'
import { email } from '../data.js'

export default function Talk({ onEnter }) {
  return (
    <Board id="talk" tag="Say hi" hand="the inbox is open" className="talk" onEnter={onEnter}>
      <div className="wrap rv" style={{ maxWidth: 860 }}>
        <Note text="reply guaranteed" color="y" cls="t1" />
        <div className="card">
          <span className="tag">If you're building something and want an engineer who'll talk to your customers first</span>
          <a className="mail" href={`mailto:${email}`}>
            <mark>{email}</mark>
          </a>
          <Links />
        </div>
      </div>
      <div className="foot rv">
        <span>Dev Jindal, {new Date().getFullYear()}</span>
        <span>itsdevbtw.vercel.app</span>
      </div>
    </Board>
  )
}
