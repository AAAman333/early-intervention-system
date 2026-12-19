import { useState } from 'react'
import { X } from 'lucide-react'
import { useDemoData } from '../data/DemoDataContext.jsx'
import { weekDays } from '../data/mockData.js'
import Avatar from './Avatar.jsx'

const options = [
  { value: 'held', label: 'Проведено' },
  { value: 'missed', label: 'Пропущено' },
  { value: 'cancelled', label: 'Отменено' },
]

export default function MarkSessionPanel({ session, onClose }) {
  const { children, childName, markSession } = useDemoData()
  const plan = children.find((c) => c.id === session.childId)?.plan
  const day = weekDays.find((d) => d.key === session.day)
  const name = childName(session)

  const [status, setStatus] = useState(['held', 'missed', 'cancelled'].includes(session.status) ? session.status : 'held')
  const [comment, setComment] = useState(session.comment)
  const [recommendation, setRecommendation] = useState(session.recommendation)
  const [saved, setSaved] = useState(false)

  const needsReason = status !== 'held'
  const canSave = needsReason ? comment.trim().length > 0 : true
  const edit = (fn) => (e) => {
    fn(e.target.value)
    setSaved(false)
  }

  const save = () => {
    markSession(session.id, { status, comment: comment.trim(), recommendation: needsReason ? '' : recommendation.trim() })
    setSaved(true)
  }

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Отметка занятия">
        <div className="drawer-head">
          <div className="who">
            <Avatar name={name} size="lg" />
            <div>
              <div className="who-name" style={{ fontSize: 17 }}>{name}</div>
              <div className="who-meta">
                {day?.full}, {session.hour} · {plan ? `план «${plan.title}»` : 'план не создан'}
              </div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Закрыть">
            <X size={18} />
          </button>
        </div>

        {session.status === 'rescheduled' ? (
          <div className="drawer-body">
            <div className="quote">Занятие перенесено. Причина: {session.comment}</div>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              <div className="field">
                <label>Как прошло занятие</label>
                <div className="choice">
                  {options.map(({ value, label }) => (
                    <button
                      key={value}
                      className={status === value ? 'on' : ''}
                      onClick={() => {
                        setStatus(value)
                        setSaved(false)
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="comment">{needsReason ? 'Причина' : 'Что делали'}</label>
                <textarea
                  id="comment"
                  className="ta"
                  value={comment}
                  placeholder={needsReason ? 'Например: ребёнок заболел' : 'Что получилось на занятии'}
                  onChange={edit(setComment)}
                />
              </div>
              {!needsReason && (
                <div className="field">
                  <label htmlFor="rec">Рекомендация домой</label>
                  <textarea id="rec" className="ta" value={recommendation} placeholder="Что повторять дома" onChange={edit(setRecommendation)} />
                </div>
              )}
            </div>
            <div className="drawer-foot">
              <div className="note">Родитель увидит комментарий и рекомендацию в приложении.</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={save} disabled={!canSave}>
                  Сохранить
                </button>
                <button className="btn btn-secondary" onClick={onClose}>
                  Закрыть
                </button>
              </div>
              {saved && (
                <span className="saved">
                  Сохранено. Посещаемость на странице ребёнка обновилась.
                </span>
              )}
            </div>
          </>
        )}
      </aside>
    </>
  )
}
