import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Avatar from './Avatar.jsx'

export default function Layout({ subtitle, sections, me }) {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <div>
            <div className="brand-name">Раннее вмешательство</div>
            <div className="brand-sub">{subtitle}</div>
          </div>
        </div>

        {sections.map((section) => (
          <div key={section.label}>
            <div className="nav-label">{section.label}</div>
            {section.items.map(({ to, label, badge, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-item${isActive ? ' on' : ''}`}>
                <span>{label}</span>
                {badge ? <span className="count">{badge}</span> : null}
              </NavLink>
            ))}
          </div>
        ))}

        <div className="side-bottom">
          <div className="role-box">
            <div className="cap">
              <span>Роль в прототипе</span>
              <span>демо</span>
            </div>
            <div className="seg">
              <NavLink to="/requests" className={!isAdmin ? 'on' : ''}>
                Специалист
              </NavLink>
              <NavLink to="/admin" className={isAdmin ? 'on' : ''}>
                Админ
              </NavLink>
            </div>
          </div>
          <div className="me">
            <Avatar name={me.name} tone={me.tone} />
            <div>
              <div className="me-name">{me.name}</div>
              <div className="me-role">{me.role}</div>
            </div>
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="page">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
