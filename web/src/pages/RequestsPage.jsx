import { useDemoData } from '../data/DemoDataContext.jsx'
import Pill from '../components/Pill.jsx'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

function Track({ total, missing }) {
  return (
    <div className="track">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < total - missing ? 'g' : 'a'} />
      ))}
    </div>
  )
}

export default function RequestsPage() {
  const { requests, acceptRequest, rejectRequest } = useDemoData()
  return (
    <>
      <PageHead
        title="Новые запросы"
        sub={requests.length ? `${requests.length} ${requests.length === 1 ? 'запрос ждёт' : 'запроса ждут'} вашего ответа` : 'Все запросы разобраны'}
      />

      {requests.length === 0 ? (
        <div className="card empty">
                    <div>Новых запросов нет. Принятые дети появились в разделе «Дети».</div>
        </div>
      ) : (
        <div className="grid g-2 start">
          {requests.map((r) => (
            <div className="card" key={r.id}>
              <div className="card-head" style={{ alignItems: 'flex-start', marginBottom: 0 }}>
                <div className="who">
                  <Avatar name={r.childName} size="lg" />
                  <div>
                    <div className="who-name" style={{ fontSize: 17 }}>
                      {r.childName}, {r.age}
                    </div>
                    <div className="meta-line">
                      <span>
                        Родитель: {r.parent}
                      </span>
                      <span>
                        Желаемое время: {r.preferredTime}
                      </span>
                    </div>
                  </div>
                </div>
                <Pill kind="info" plain>
                  {r.receivedAt}
                </Pill>
              </div>

              {r.screening ? (
                <>
                  <div className="section-label">Проверка развития</div>
                  {r.screening.map((s) => {
                    return (
                      <div className="area-row" key={s.area}>
                        <span>{s.area}</span>
                        <Track total={s.total} missing={s.missing} />
                        <span className={`res ${s.level}`} style={{ color: s.level === 'warn' ? 'var(--pink-700)' : 'var(--pri-600)' }}>
                          {s.result}
                        </span>
                      </div>
                    )
                  })}
                </>
              ) : (
                <>
                  <div className="section-label">Чем поделился родитель</div>
                  <div className="doc">
                    Заключение ПМПК <span className="muted">1 документ</span>
                  </div>
                  <div className="note" style={{ marginTop: 12 }}>
                    {r.sharedSummary}
                  </div>
                </>
              )}

              {r.parentNote && (
                <>
                  <div className="section-label">Заметка родителя</div>
                  <div className="quote">{r.parentNote}</div>
                </>
              )}

              <div className="actions">
                <button className="btn btn-primary" onClick={() => acceptRequest(r.id)}>
                  Принять
                </button>
                <button className="btn btn-secondary" onClick={() => rejectRequest(r.id)}>
                  Отклонить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="note">
                Пока запрос не принят, вы видите только то, чем поделился родитель. После отклонения доступ закрывается.
      </div>
    </>
  )
}
