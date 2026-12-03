export default function Note({ text, color = 'y', cls = '' }) {
  return <div className={`note ${color} ${cls}`}>{text}</div>
}
