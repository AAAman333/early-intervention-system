import Layout from './Layout.jsx'
import { useAdminData } from '../data/AdminDataContext.jsx'

export default function AdminLayout() {
  const { specialists } = useAdminData()
  const pending = specialists.filter((s) => s.status === 'pending').length
  const sections = [
    {
      label: 'Центр',
      items: [
        { to: '/admin', label: 'Обзор', end: true },
        { to: '/admin/verification', label: 'Проверка', badge: pending || null },
        { to: '/admin/users', label: 'Пользователи' },
      ],
    },
    { label: 'Настройки', items: [{ to: '/admin/catalog', label: 'Каталог занятий' }] },
  ]
  return <Layout subtitle="Кабинет администратора" sections={sections} me={{ name: 'Администратор центра', role: 'демо-аккаунт', tone: 'slate' }} />
}
