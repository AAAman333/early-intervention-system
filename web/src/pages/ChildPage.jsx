import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDemoData } from '../data/DemoDataContext.jsx'
import { sessionStatusLabels } from '../data/mockData.js'
import Pill from '../components/Pill.jsx'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

const goalKind = { 'не начата': 'bad', 'в работе': 'info', достигнута: 'ok' }

export default function ChildPage() {
  const { childId } = useParams()
  const navigate = useNavigate()
  const { children, sessions, attendance } = useDemoData()
  const child = children.find((c) => c.id === childId)

  if (!child) {
    return (
      <div className="card empty">
                <div>Нет доступа к профилю ребёнка.</div>
        <Link className="link" to="/children" style={{ marginTop: 12 }}>
          К списку детей
        </Link>
      </div>
    )
  }

  const childSessions = sessions.filter((s) => s.childId === child.id)
  const recent = childSessions.filter((s) => s.status !== 'scheduled').slice(-4).reverse()
  const nextToMark = childSessions.find((s) => s.status === 'scheduled' && s.day) ?? childSessions.filter((s) => s.day).at(-1)
  const a = attendance(child.id)
  const goalsDone = child.plan?.goals.filter((g) => g.status === 'достигнута').length ?? 0

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Дети', to: '/children' }, { label: child.name }]}
        before={<Avatar name={child.name} size="lg" />}
        title={
          <span>
            {child.name}
            {child.age && <span style={{ color: 'var(--muted)', fontWeight: 500 }}>, {child.age}</span>}
          </span>
        }
        actions={
          nextToMark && (
            <button className="btn btn-primary" onClick={() => navigate(`/calendar?session=${nextToMark.id}`)}>
              Отметить занятие
            </button>
          )
        }
      />

      <div className="grid g-32">
        <div className="card">
          {child.plan ? (
            <>
              <div className="card-head">
                <div>
                  <div className="card-title" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    План: {child.plan.title} <Pill kind="ok">{child.plan.status}</Pill>
                  </div>
                  <div className="card-sub">{child.plan.period}</div>
                </div>
                <button className="btn btn-secondary sm" disabled title="Следующий этап: создание и изменение плана">
                  Изменить
                </button>
              </div>
              <div className="section-label" style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between' }}>
                <span>Цели</span>
                <span className="num" style={{ textTransform: 'none', letterSpacing: 0 }}>
                  {goalsDone} из {child.plan.goals.length} достигнута
                </span>
              </div>
              <div className="rows">
                {child.plan.goals.map((g) => (
                  <div key={g.text}>
                    <span style={{ color: 'var(--ink)' }}>{g.text}</span>
                    <Pill kind={goalKind[g.status]}>{g.status}</Pill>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="empty" style={{ padding: 24 }}>
              <div style={{ marginBottom: 12 }}>Индивидуального плана пока нет.</div>
              <button className="btn btn-secondary" disabled title="Следующий этап: создание плана">
                Создать план
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-head">
            <div className="card-title">Посещаемость плана</div>
          </div>
          {a.planned ? (
            <>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <span className="big-num num">{a.rate}%</span>
                <span className="muted num">
                  {a.held} проведено из {a.planned}
                </span>
              </div>
              <div className="bar">
                <i style={{ width: `${a.rate}%` }} />
              </div>
              <div className="legend-dots">
                <span>
                  <i className="dot" style={{ background: 'var(--pri)' }} /> проведено {a.held}
                </span>
                {a.missed > 0 && (
                  <span>
                    <i className="dot" style={{ background: 'var(--slate)' }} /> пропуск {a.missed}
                    {child.id === 'khadisha' ? ' (болезнь ребёнка)' : ''}
                  </span>
                )}
                {a.rescheduled > 0 && (
                  <span>
                    <i className="dot" style={{ background: 'var(--pink)' }} /> перенос {a.rescheduled}
                  </span>
                )}
                {a.cancelled > 0 && (
                  <span>
                    <i className="dot" style={{ background: 'var(--faint)' }} /> отмена {a.cancelled}
                  </span>
                )}
              </div>
            </>
          ) : (
            <div className="muted">Занятий ещё не было.</div>
          )}
          <div className="section-label">Другие специалисты</div>
          {child.otherSpecialists.length ? (
            child.otherSpecialists.map((s) => (
              <div className="who" key={s}>
                <div className="small">{s}</div>
              </div>
            ))
          ) : (
            <div className="muted small">Только вы</div>
          )}
        </div>
      </div>

      <div className="card flush">
        <div className="card-head">
          <div className="card-title">Последние занятия</div>
          <span className="card-sub">родитель видит комментарии и рекомендации в приложении</span>
        </div>
        {recent.length ? (
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 100 }}>Дата</th>
                <th style={{ width: 150 }}>Статус</th>
                <th>Комментарий</th>
                <th>Рекомендация домой</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((s) => (
                <tr key={s.id}>
                  <td className="num" style={{ fontWeight: 600, color: 'var(--ink)' }}>
                    {s.date}
                  </td>
                  <td>
                    <Pill kind={sessionStatusLabels[s.status].pill}>{sessionStatusLabels[s.status].text}</Pill>
                  </td>
                  <td>{s.comment || <span className="muted">—</span>}</td>
                  <td>{s.recommendation ? <div className="rec">{s.recommendation}</div> : <span className="muted">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">Занятий ещё не было.</div>
        )}
      </div>
    </>
  )
}
