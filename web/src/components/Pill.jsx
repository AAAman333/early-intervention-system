export default function Pill({ kind = 'info', plain, children }) {
  return <span className={`pill ${kind}${plain ? ' plain' : ''}`}>{children}</span>
}
