import { Fragment } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useDemoData } from '../data/DemoDataContext.jsx'
import { hours, sessionStatusLabels, weekDays } from '../data/mockData.js'
import PageHead from '../components/PageHead.jsx'
import MarkSessionPanel from '../components/MarkSessionPanel.jsx'

export default function CalendarPage() {
  const { sessions, childName } = useDemoData()
  const [params, setParams] = useSearchParams()
  const selectedId = params.get('session')
  const selected = sessions.find((s) => s.id === selectedId)

  const at = (day, hour) => sessions.find((s) => s.day === day && s.hour === hour)
  const week = sessions.filter((s) => s.day)
  const toMark = week.filter((s) => s.status === 'scheduled').length

  return (
    <>
      <PageHead
        title="Календарь"
        sub={`${week.length} занятий на неделе${toMark ? `, ${toMark} ещё не отмечены` : ''}`}
        actions={
          <button className="btn btn-primary" disabled title="Следующий этап: планирование занятий">
            Новое занятие
          </button>
        }
      />

      <div className="card cal-wrap">
        <div className="cal-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="icon-btn" disabled aria-label="Предыдущая неделя">
              <ChevronLeft size={18} />
            </button>
            <button className="icon-btn" disabled aria-label="Следующая неделя">
              <ChevronRight size={18} />
            </button>
            <span style={{ fontWeight: 600, color: 'var(--ink)', marginLeft: 6 }}>20 – 24 октября</span>
          </div>
          <div className="legend-dots">
            <span>
              <i className="dot" style={{ background: 'var(--pri)' }} /> проведено
            </span>
            <span>
              <i className="dot" style={{ background: 'var(--peri)' }} /> запланировано
            </span>
            <span>
              <i className="dot" style={{ background: 'var(--slate)' }} /> отменено или перенесено
            </span>
          </div>
        </div>
        <div className="cal">
          <div className="hd" />
          {weekDays.map((d) => {
            const [wd, num] = d.label.split(' ')
            return (
              <div className="hd" key={d.key}>
                <b>{wd}</b>
                <span>{num}</span>
              </div>
            )
          })}
          {hours.map((h) => (
            <Fragment key={h}>
              <div className="tm">{h}</div>
              {weekDays.map((d) => {
                const s = at(d.key, h)
                const st = s && sessionStatusLabels[s.status]
                return (
                  <div key={d.key + h}>
                    {s && (
                      <button
                        className={`ev ${st.ev}${s.id === selectedId ? ' sel' : ''}`}
                        onClick={() => setParams({ session: s.id })}
                      >
                        <b>{childName(s)}</b>
                        <small>
                          {h}
                          {s.note ? ` · ${s.note}` : ''} · {st.text}
                        </small>
                      </button>
                    )}
                  </div>
                )
              })}
            </Fragment>
          ))}
        </div>
      </div>
      <div className="note">Нажмите на занятие, чтобы отметить его: проведено, пропущено или отменено.</div>

      {selected && <MarkSessionPanel key={selected.id} session={selected} onClose={() => setParams({})} />}
    </>
  )
}
