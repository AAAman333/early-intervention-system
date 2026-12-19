import Layout from './Layout.jsx'
import { specialist } from '../data/mockData.js'
import { useDemoData } from '../data/DemoDataContext.jsx'

export default function SpecialistLayout() {
  const { requests } = useDemoData()
  const sections = [
    {
      label: 'Работа',
      items: [
        { to: '/requests', label: 'Запросы', badge: requests.length || null },
        { to: '/children', label: 'Дети' },
        { to: '/calendar', label: 'Календарь' },
      ],
    },
    {
      label: 'Планирование',
      items: [
        { to: '/reports', label: 'Отчёты' },
        { to: '/free-time', label: 'Свободное время' },
      ],
    },
  ]
  return (
    <Layout
      subtitle="Кабинет специалиста"
      sections={sections}
      me={{ name: specialist.name, role: specialist.specialisation }}
    />
  )
}
