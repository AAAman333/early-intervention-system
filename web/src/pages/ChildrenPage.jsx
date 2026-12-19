import { useNavigate } from 'react-router-dom'
import { useDemoData } from '../data/DemoDataContext.jsx'
import Pill from '../components/Pill.jsx'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

export default function ChildrenPage() {
  const { children, attendance } = useDemoData()
  const navigate = useNavigate()
  return (
    <>
      <PageHead title="Дети" sub={`${children.length} детей поделились с вами доступом`} />
      <div className="card flush">
        <table className="table" style={{ marginTop: 0 }}>
          <thead>
            <tr>
              <th style={{ borderTop: 'none' }}>Ребёнок</th>
              <th style={{ borderTop: 'none' }}>Индивидуальный план</th>
              <th style={{ borderTop: 'none', width: 260 }}>Посещаемость</th>
              <th style={{ borderTop: 'none', width: 40 }} />
            </tr>
          </thead>
          <tbody>
            {children.map((c) => {
              const a = attendance(c.id)
              return (
                <tr key={c.id} className="click" onClick={() => navigate(`/children/${c.id}`)}>
                  <td>
                    <div className="who">
                      <Avatar name={c.name} />
                      <div>
                        <div className="who-name">{c.name}</div>
                        <div className="who-meta">{c.age ?? 'возраст не указан в демо'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{c.plan ? <Pill kind="ok">{c.plan.title}</Pill> : <span className="muted">Плана пока нет</span>}</td>
                  <td>
                    {a.planned ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div className="bar" style={{ margin: 0, width: 110 }}>
                          <i style={{ width: `${a.rate}%` }} />
                        </div>
                        <span className="num" style={{ fontWeight: 600, color: 'var(--ink)' }}>{a.rate}%</span>
                        <span className="muted small num">
                          {a.held} из {a.planned}
                        </span>
                      </div>
                    ) : (
                      <span className="muted">Занятий ещё не было</span>
                    )}
                  </td>
                  <td>
                                      </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="note">
        Вы видите только детей, чьи родители поделились доступом. Родитель может отозвать доступ в любой момент.
      </div>
    </>
  )
}
