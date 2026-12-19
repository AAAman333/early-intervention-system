import { createContext, useContext, useMemo, useState } from 'react'
import { initialSessionTypes, initialSpecialists } from './adminMockData.js'

const AdminDataContext = createContext(null)

export function AdminDataProvider({ children }) {
  const [specialists, setSpecialists] = useState(initialSpecialists)
  const [sessionTypes, setSessionTypes] = useState(initialSessionTypes)

  const value = useMemo(() => {
    const setSpecialistStatus = (id, status) =>
      setSpecialists((list) => list.map((s) => (s.id === id ? { ...s, status, since: status === 'verified' ? 'сегодня' : s.since } : s)))

    const addSessionType = (type) =>
      setSessionTypes((list) => [...list, { ...type, id: `t${Date.now()}`, active: true }])
    const toggleSessionType = (id) =>
      setSessionTypes((list) => list.map((t) => (t.id === id ? { ...t, active: !t.active } : t)))

    return { specialists, sessionTypes, setSpecialistStatus, addSessionType, toggleSessionType }
  }, [specialists, sessionTypes])

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>
}

export function useAdminData() {
  return useContext(AdminDataContext)
}
