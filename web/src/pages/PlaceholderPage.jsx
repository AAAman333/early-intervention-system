import PageHead from '../components/PageHead.jsx'

export default function PlaceholderPage({ title, text }) {
  return (
    <>
      <PageHead title={title} />
      <div className="card empty">
                <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>Раздел появится на следующем этапе</div>
        <div>{text}</div>
      </div>
    </>
  )
}
