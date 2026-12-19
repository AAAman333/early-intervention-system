import { useAdminData } from '../data/AdminDataContext.jsx'
import Pill from '../components/Pill.jsx'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

export default function VerificationPage() {
  const { specialists, setSpecialistStatus } = useAdminData()
  const pending = specialists.filter((s) => s.status === 'pending')
  const decided = specialists.filter((s) => s.status !== 'pending')

  return (
    <>
      <PageHead title="Проверка специалистов" sub={pending.length ? `${pending.length} заявки ждут решения` : 'Все заявки рассмотрены'} />
      {pending.length === 0 ? (
        <div className="card empty">
                    <div>Новых заявок нет.</div>
        </div>
      ) : (
        <div className="grid g-2 start">
          {pending.map((s) => (
            <div className="card" key={s.id}>
              <div className="card-head" style={{ alignItems: 'flex-start', marginBottom: 0 }}>
                <div className="who">
                  <Avatar name={s.name} size="lg" />
                  <div>
                    <div className="who-name" style={{ fontSize: 17 }}>{s.name}</div>
                    <div className="meta-line">
                      <span>{s.specialisation}</span>
                      <span>стаж {s.experience}</span>
                      <span>
                        {s.city}
                      </span>
                    </div>
                  </div>
                </div>
                <Pill kind="info" plain>{s.submitted}</Pill>
              </div>
              <div className="section-label">О себе</div>
              <div className="quote">{s.about}</div>
              <div className="section-label">Документы</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {s.documents.map((d) => (
                  <div className="doc" key={d}>
                    {d} <span className="muted">просмотр</span>
                  </div>
                ))}
              </div>
              <div className="actions">
                <button className="btn btn-primary" onClick={() => setSpecialistStatus(s.id, 'verified')}>
                  Подтвердить
                </button>
                <button className="btn btn-secondary" onClick={() => setSpecialistStatus(s.id, 'rejected')}>
                  Отклонить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="note">
        Пока специалист не проверен, родители не видят его в поиске, и он не может принимать детей.
      </div>

      <div className="card flush">
        <div className="card-head">
          <div className="card-title">Рассмотренные</div>
          <span className="card-sub">{decided.length}</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Специалист</th>
              <th>Специализация</th>
              <th>Стаж</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {decided.map((s) => (
              <tr key={s.id}>
                <td>
                  <div className="who">
                    <Avatar name={s.name} />
                    <span className="who-name">{s.name}</span>
                  </div>
                </td>
                <td>{s.specialisation}</td>
                <td className="num">{s.experience}</td>
                <td>{s.status === 'verified' ? <Pill kind="ok">проверен · {s.since}</Pill> : <Pill kind="bad">отклонён</Pill>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
