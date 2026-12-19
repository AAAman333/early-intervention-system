
export const initialSpecialists = [
  { id: 'zhazira', name: 'Жазира Апентаева', specialisation: 'Логопед-дефектолог', experience: '9 лет', city: 'Астана', status: 'verified', since: '15 сентября' },
  { id: 'erlan', name: 'Ерлан Абенов', specialisation: 'Психолог', experience: '—', city: 'Астана', status: 'verified', since: '18 сентября' },
  { id: 'aigerim', name: 'Айгерим Нуркенова', specialisation: 'Логопед', experience: '6 лет', city: 'Астана', status: 'verified', since: '20 сентября' },
  { id: 'maria', name: 'Мария Ким', specialisation: 'Логопед, нейропсихолог', experience: '12 лет', city: 'Астана', status: 'verified', since: '22 сентября' },
  {
    id: 'demo-1', name: 'Специалист Демо 1', specialisation: 'Физический терапевт', experience: '4 года', city: 'Астана', status: 'pending',
    submitted: 'заявка 24 окт', documents: ['Диплом (PDF)', 'Сертификат о повышении квалификации (PDF)'],
    about: 'Работает с детьми с нарушениями моторики, занятия 45 минут.',
  },
  {
    id: 'demo-2', name: 'Специалист Демо 2', specialisation: 'Психолог', experience: '2 года', city: 'Астана', status: 'pending',
    submitted: 'заявка 25 окт', documents: ['Диплом (PDF)'],
    about: 'Документ о стаже не приложен.',
  },
]

export const parents = [
  { id: 'p1', name: 'Ергеш Молдир', children: ['Хадиша'], since: '27 сентября' },
  { id: 'p2', name: 'Жанна К.', children: ['Тимур'], since: '20 октября' },
  { id: 'p3', name: 'Родитель Демо 1', children: ['Нурай'], since: '1 октября' },
  { id: 'p4', name: 'Родитель Демо 2', children: ['Мирон', 'Алихан'], since: '3 октября' },
]

export const childrenUsers = [
  { name: 'Хадиша', age: '3 года 4 мес.', parent: 'Ергеш Молдир', specialists: 'Ж. Апентаева, Е. Абенов' },
  { name: 'Тимур', age: '4 года 1 мес.', parent: 'Жанна К.', specialists: 'запрос к Ж. Апентаевой' },
  { name: 'Нурай', age: '—', parent: 'Родитель Демо 1', specialists: 'Ж. Апентаева' },
  { name: 'Мирон', age: '—', parent: 'Родитель Демо 2', specialists: 'Ж. Апентаева' },
  { name: 'Алихан', age: '—', parent: 'Родитель Демо 2', specialists: 'Ж. Апентаева' },
]

export const initialSessionTypes = [
  { id: 't1', name: 'Логопедическое занятие', duration: 40, specialisation: 'Логопед', active: true },
  { id: 't2', name: 'Консультация', duration: 40, specialisation: 'Любая', active: true },
  { id: 't3', name: 'Занятие с психологом', duration: 40, specialisation: 'Психолог', active: true },
  { id: 't4', name: 'Лечебная физкультура', duration: 45, specialisation: 'Физический терапевт', active: false },
]
