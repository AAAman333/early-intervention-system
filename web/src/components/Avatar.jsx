const tones = ['', 'peri', 'pink', 'slate']

function initials(name = '') {
  const parts = name.replace(/[^А-Яа-яЁёA-Za-z0-9 ]/g, '').trim().split(/\s+/)
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase()
}

export default function Avatar({ name, size, tone }) {
  const t = tone ?? tones[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length]
  return <div className={`av ${size ?? ''} ${t}`}>{initials(name)}</div>
}
