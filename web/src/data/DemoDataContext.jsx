import { createContext, useContext, useMemo, useState } from 'react'
import { initialChildren, initialRequests, initialSessions } from './mockData.js'

const DemoDataContext = createContext(null)

export function DemoDataProvider({ children: content }) {
  const [requests, setRequests] = useState(initialRequests)
  const [children, setChildren] = useState(initialChildren)
  const [sessions, setSessions] = useState(initialSessions)

  const value = useMemo(() => {
    const childName = (session) =>
      session.childName ?? children.find((c) => c.id === session.childId)?.name ?? '—'

    const acceptRequest = (requestId) => {
      const request = requests.find((r) => r.id === requestId)
      if (!request) return
      setChildren((list) =>
        list.some((c) => c.id === request.childId)
          ? list
          : [...list, { id: request.childId, name: request.childName, age: request.age, plan: null, otherSpecialists: [] }],
      )
      setRequests((list) => list.filter((r) => r.id !== requestId))
    }

    const rejectRequest = (requestId) => setRequests((list) => list.filter((r) => r.id !== requestId))

    const markSession = (sessionId, { status, comment, recommendation }) =>
      setSessions((list) =>
        list.map((s) => (s.id === sessionId ? { ...s, status, comment, recommendation } : s)),
      )

    const attendance = (childId) => {
      const past = sessions.filter((s) => s.childId === childId && s.status !== 'scheduled')
      const held = past.filter((s) => s.status === 'held').length
      const missed = past.filter((s) => s.status === 'missed').length
      const rescheduled = past.filter((s) => s.status === 'rescheduled').length
      const cancelled = past.filter((s) => s.status === 'cancelled').length
      const rate = past.length ? Math.round((held / past.length) * 100) : 0
      return { planned: past.length, held, missed, rescheduled, cancelled, rate }
    }

    return { requests, children, sessions, childName, acceptRequest, rejectRequest, markSession, attendance }
  }, [requests, children, sessions])

  return <DemoDataContext.Provider value={value}>{content}</DemoDataContext.Provider>
}

export function useDemoData() {
  return useContext(DemoDataContext)
}
