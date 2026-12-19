import { useState } from 'react'
import { useAdminData } from '../data/AdminDataContext.jsx'
import { childrenUsers, parents } from '../data/adminMockData.js'
import Pill from '../components/Pill.jsx'
import Avatar from '../components/Avatar.jsx'
import PageHead from '../components/PageHead.jsx'

export default function UsersPage() {
  const { specialists } = useAdminData()
  const [tab, setTab] = useState('children')
  const tabs = [
    { id: 'children', label: 'Дети', n: childrenUsers.length },
    { id: 'parents', label: 'Родители', n: parents.length },
    { id: 'specialists', label: 'Специалисты', n: specialists.length },
  ]
  const statusPill = {
    verified: <Pill kind="ok">проверен</Pill>,
    pending: <Pill kind="info">ждёт проверки</Pill>,
    rejected: <Pill kind="bad">отклонён</Pill>,
  }

  return (
    <>
      <PageHead title="Пользователи" sub="Все аккаунты центра" />
      <div className="card flush">
        <div className="tabs">
          {tabs.map((t) => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              {t.label} <span className="n">{t.n}</span>
            </button>
          ))}
        </div>
        <table className="table" style={{ marginTop: 0 }}>
          {tab === 'children' && (
            <>
              <thead>
                <tr>
                  <th style={{ borderTop: 'none' }}>Ребёнок</th>
                  <th style={{ borderTop: 'none' }}>Родитель</th>
                  <th style={{ borderTop: 'none' }}>Кто видит профиль</th>
                </tr>
              </thead>
              <tbody>
                {childrenUsers.map((c) => (
                  <tr key={c.name}>
                    <td>
                      <div className="who">
                        <Avatar name={c.name} />
                        <div>
                          <div className="who-name">{c.name}</div>
                          <div className="who-meta">{c.age !== '—' ? c.age : 'возраст не указан в демо'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{c.parent}</td>
                    <td className="muted">{c.specialists}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
          {tab === 'parents' && (
            <>
              <thead>
                <tr>
                  <th style={{ borderTop: 'none' }}>Родитель</th>
                  <th style={{ borderTop: 'none' }}>Дети</th>
                  <th style={{ borderTop: 'none' }}>В системе с</th>
                </tr>
              </thead>
              <tbody>
                {parents.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="who">
                        <Avatar name={p.name} />
                        <span className="who-name">{p.name}</span>
                      </div>
                    </td>
                    <td>{p.children.join(', ')}</td>
                    <td className="muted">{p.since}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
          {tab === 'specialists' && (
            <>
              <thead>
                <tr>
                  <th style={{ borderTop: 'none' }}>Специалист</th>
                  <th style={{ borderTop: 'none' }}>Специализация</th>
                  <th style={{ borderTop: 'none' }}>Город</th>
                  <th style={{ borderTop: 'none' }}>Статус</th>
                </tr>
              </thead>
              <tbody>
                {specialists.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <div className="who">
                        <Avatar name={s.name} />
                        <span className="who-name">{s.name}</span>
                      </div>
                    </td>
                    <td>{s.specialisation}</td>
                    <td className="muted">{s.city}</td>
                    <td>{statusPill[s.status]}</td>
                  </tr>
                ))}
              </tbody>
            </>
          )}
        </table>
      </div>
      <div className="note">
        Ребёнок не входит в систему сам: его аккаунт создаёт и ведёт родитель, и только родитель решает, кто из специалистов видит профиль.
      </div>
    </>
  )
}
