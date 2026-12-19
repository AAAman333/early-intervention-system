import { Link } from 'react-router-dom'
import { useAdminData } from '../data/AdminDataContext.jsx'
import { useDemoData } from '../data/DemoDataContext.jsx'
import { childrenUsers, parents } from '../data/adminMockData.js'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

export default function AdminOverviewPage() {
  const { specialists, sessionTypes } = useAdminData()
  const { children, sessions } = useDemoData()

  const verified = specialists.filter((s) => s.status === 'verified').length
  const pending = specialists.filter((s) => s.status === 'pending')
  const activePlans = children.filter((c) => c.plan?.status === 'активный').length
  const week = sessions.filter((s) => s.day)
  const held = week.filter((s) => s.status === 'held').length
  const scheduled = week.filter((s) => s.status === 'scheduled').length
  const other = week.length - held - scheduled

  const stats = [
    { label: 'Родители', value: parents.length },
    { label: 'Дети', value: childrenUsers.length, note: 'аккаунты ведут родители' },
    { label: 'Специалисты', value: verified, note: pending.length ? `ещё ${pending.length} ждут проверки` : 'все проверены' },
    { label: 'Активные планы', value: activePlans },
  ]
  const parts = [
    { label: 'Проведено', value: held, color: 'var(--pri)' },
    { label: 'Запланировано', value: scheduled, color: 'var(--peri)' },
    { label: 'Отменено, пропущено, перенесено', value: other, color: 'var(--slate)' },
  ]

  return (
    <>
      <PageHead title="Обзор" sub="Неделя 20 – 24 октября" />
      <div className="grid g-4">
        {stats.map(({ label, value, note }) => (
          <div className="card stat" key={label}>
            <div className="stat-top">
              <span className="stat-label">{label}</span>
            </div>
            <div className="stat-value num">{value}</div>
            {note && <div className="stat-note">{note}</div>}
          </div>
        ))}
      </div>

      <div className="grid g-32">
        <div className="card">
          <div className="card-head">
            <div>
              <div className="card-title">Занятия за неделю</div>
              <div className="card-sub">по данным календарей специалистов</div>
            </div>
            <span className="big-num num" style={{ fontSize: 32 }}>{week.length}</span>
          </div>
          <div className="bar" style={{ display: 'flex', gap: 2, background: 'none', height: 10 }}>
            {parts.map((p) => (
              <i key={p.label} style={{ width: `${(p.value / week.length) * 100}%`, background: p.color }} />
            ))}
          </div>
          <div className="rows">
            {parts.map((p) => (
              <div key={p.label}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <i className="dot" style={{ background: p.color }} /> {p.label}
                </span>
                <b className="num" style={{ color: 'var(--ink)' }}>{p.value}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <div className="card-title">Требует внимания</div>
          </div>
          <div className="rows">
            {pending.map((s) => (
              <div key={s.id}>
                <div className="who">
                  <Avatar name={s.name} />
                  <div>
                    <div className="who-name small">{s.name}</div>
                    <div className="who-meta">{s.specialisation}, ждёт проверки</div>
                  </div>
                </div>
                <Link className="link small" to="/admin/verification">
                  Проверить                 </Link>
              </div>
            ))}
            {pending.length === 0 && <div className="muted">Новых заявок специалистов нет.</div>}
            <div>
              <span className="small">Типы занятий в каталоге</span>
              <Link className="link small" to="/admin/catalog">
                {sessionTypes.filter((t) => t.active).length} активных               </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="note">
        Экраны администратора спроектированы для прототипа по требованиям FR-03, FR-16, FR-27, FR-37: макетов для них пока не было.
      </div>
    </>
  )
}
