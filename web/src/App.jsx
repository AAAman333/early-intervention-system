import { Navigate, Route, Routes } from 'react-router-dom'
import SpecialistLayout from './components/SpecialistLayout.jsx'
import AdminLayout from './components/AdminLayout.jsx'
import RequestsPage from './pages/RequestsPage.jsx'
import ChildrenPage from './pages/ChildrenPage.jsx'
import ChildPage from './pages/ChildPage.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'
import AdminOverviewPage from './admin/AdminOverviewPage.jsx'
import VerificationPage from './admin/VerificationPage.jsx'
import UsersPage from './admin/UsersPage.jsx'
import CatalogPage from './admin/CatalogPage.jsx'

export default function App() {
  return (
    <Routes>
        <Route element={<SpecialistLayout />}>
          <Route index element={<Navigate to="/requests" replace />} />
          <Route path="requests" element={<RequestsPage />} />
          <Route path="children" element={<ChildrenPage />} />
          <Route path="children/:childId" element={<ChildPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route
            path="reports"
            element={<PlaceholderPage title="Отчёты" text="Отчёт о выполнении плана: запланировано / проведено, посещаемость за период (FR-26)." />}
          />
          <Route
            path="free-time"
            element={<PlaceholderPage title="Свободное время" text="Еженедельные свободные слоты специалиста для поиска и запросов родителей (FR-36)." />}
          />
        </Route>

        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="verification" element={<VerificationPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="catalog" element={<CatalogPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/requests" replace />} />
    </Routes>
  )
}
