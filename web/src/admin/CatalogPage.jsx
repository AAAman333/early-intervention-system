import { useState } from 'react'
import { useAdminData } from '../data/AdminDataContext.jsx'
import PageHead from '../components/PageHead.jsx'

export default function CatalogPage() {
  const { sessionTypes, addSessionType, toggleSessionType } = useAdminData()
  const [name, setName] = useState('')
  const [duration, setDuration] = useState(40)
  const [specialisation, setSpecialisation] = useState('')

  const canAdd = name.trim() && specialisation.trim() && Number(duration) > 0
  const add = (e) => {
    e.preventDefault()
    if (!canAdd) return
    addSessionType({ name: name.trim(), duration: Number(duration), specialisation: specialisation.trim() })
    setName('')
    setSpecialisation('')
    setDuration(40)
  }

  return (
    <>
      <PageHead title="Каталог занятий" sub="Типы занятий, из которых специалисты собирают план" />
      <div className="grid g-32 start">
        <div className="card flush">
          <table className="table" style={{ marginTop: 0 }}>
            <thead>
              <tr>
                <th style={{ borderTop: 'none' }}>Тип занятия</th>
                <th style={{ borderTop: 'none' }}>Длительность</th>
                <th style={{ borderTop: 'none' }}>Специализация</th>
                <th style={{ borderTop: 'none', textAlign: 'right' }}>Доступен</th>
              </tr>
            </thead>
            <tbody>
              {sessionTypes.map((t) => (
                <tr key={t.id} style={{ opacity: t.active ? 1 : 0.55 }}>
                  <td className="who-name">{t.name}</td>
                  <td className="num">{t.duration} мин</td>
                  <td className="muted">{t.specialisation}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className={`switch${t.active ? ' on' : ''}`}
                      onClick={() => toggleSessionType(t.id)}
                      aria-label={t.active ? 'Скрыть' : 'Сделать доступным'}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="card" onSubmit={add} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card-title">Новый тип занятия</div>
          <div className="field">
            <label htmlFor="tname">Название</label>
            <input id="tname" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Например: Сенсорная интеграция" />
          </div>
          <div className="field">
            <label htmlFor="tdur">Длительность, минут</label>
            <input id="tdur" className="input" type="number" min="10" step="5" value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="tspec">Специализация</label>
            <input id="tspec" className="input" value={specialisation} onChange={(e) => setSpecialisation(e.target.value)} placeholder="Например: Эрготерапевт" />
          </div>
          <button className="btn btn-primary block" type="submit" disabled={!canAdd}>
            Добавить в каталог
          </button>
        </form>
      </div>
      <div className="note">
        Скрытый тип нельзя выбрать для новых занятий, но уже проведённые занятия с ним сохраняются.
      </div>
    </>
  )
}
