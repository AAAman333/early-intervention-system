import { Link } from 'react-router-dom'

export default function PageHead({ crumbs, title, sub, actions, before }) {
  return (
    <div className="page-head">
      <div>
        {crumbs && (
          <div className="crumb">
            {crumbs.map((c, i) => (
              <span key={c.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
                {i < crumbs.length - 1 && <span className="sep">/</span>}
              </span>
            ))}
          </div>
        )}
        <h1 className="page-title">
          {before}
          {title}
        </h1>
        {sub && <div className="page-sub">{sub}</div>}
      </div>
      {actions && <div className="head-actions">{actions}</div>}
    </div>
  )
}
