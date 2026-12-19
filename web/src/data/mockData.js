
export const specialist = {
  name: 'Жазира Апентаева',
  specialisation: 'логопед-дефектолог',
}

export const initialRequests = [
  {
    id: 'req-1',
    childId: 'khadisha',
    childName: 'Хадиша',
    age: '3 года 4 мес.',
    parent: 'Ергеш Молдир',
    preferredTime: 'пн, 27 октября, 10:00',
    receivedAt: 'получен 23 окт',
    screening: [
      { area: 'Речь', result: '3 из 6 навыков пока нет', level: 'warn', total: 6, missing: 3 },
      { area: 'Моторика', result: 'по возрасту', level: 'ok', total: 5, missing: 0 },
      { area: 'Общение', result: 'по возрасту', level: 'ok', total: 5, missing: 0 },
      { area: 'Самообслуживание', result: 'по возрасту', level: 'ok', total: 4, missing: 0 },
    ],
    parentNote: 'Говорит отдельные слова, фразы почти не строит. Занимается с психологом с октября.',
    sharedSummary: null,
  },
  {
    id: 'req-2',
    childId: 'timur',
    childName: 'Тимур',
    age: '4 года 1 мес.',
    parent: 'Жанна К.',
    preferredTime: 'ср, 29 октября, 15:30',
    receivedAt: 'получен 22 окт',
    screening: null,
    parentNote: null,
    sharedSummary: 'Проверка развития не проходилась. Родитель поделился профилем и 1 документом (заключение ПМПК).',
  },
]

export const initialChildren = [
  {
    id: 'khadisha',
    name: 'Хадиша',
    age: '3 года 4 мес.',
    plan: {
      title: 'развитие речи',
      status: 'активный',
      period: '1 октября – 20 декабря, 2 занятия в неделю по 40 минут',
      goals: [
        { text: 'Произносит звук «С» в словах', status: 'в работе' },
        { text: 'Строит фразы из 3 слов', status: 'в работе' },
        { text: 'Понимает двухшаговые инструкции', status: 'достигнута' },
      ],
    },
    otherSpecialists: ['Ерлан Абенов, психолог: последняя запись 21 октября'],
  },
  { id: 'nurai', name: 'Нурай', age: null, plan: null, otherSpecialists: [] },
  { id: 'miron', name: 'Мирон', age: null, plan: null, otherSpecialists: [] },
  { id: 'alikhan', name: 'Алихан', age: null, plan: null, otherSpecialists: [] },
]

export const weekDays = [
  { key: 'mon', label: 'Пн 20', full: 'пн 20 октября', date: '20 окт' },
  { key: 'tue', label: 'Вт 21', full: 'вт 21 октября', date: '21 окт' },
  { key: 'wed', label: 'Ср 22', full: 'ср 22 октября', date: '22 окт' },
  { key: 'thu', label: 'Чт 23', full: 'чт 23 октября', date: '23 окт' },
  { key: 'fri', label: 'Пт 24', full: 'пт 24 октября', date: '24 окт' },
]
export const hours = ['9:00', '10:00', '11:00', '15:00', '16:00', '17:00']

export const initialSessions = [
  { id: 's-k1', childId: 'khadisha', date: '2 окт', status: 'held', comment: '', recommendation: '' },
  { id: 's-k2', childId: 'khadisha', date: '6 окт', status: 'held', comment: '', recommendation: '' },
  { id: 's-k3', childId: 'khadisha', date: '9 окт', status: 'held', comment: '', recommendation: '' },
  { id: 's-k4', childId: 'khadisha', date: '13 окт', status: 'held', comment: '', recommendation: '' },
  { id: 's-k5', childId: 'khadisha', date: '14 окт', status: 'held', comment: '', recommendation: '' },
  { id: 's-k6', childId: 'khadisha', date: '16 окт', status: 'missed', comment: 'Ребёнок заболел', recommendation: '' },
  { id: 's-k7', childId: 'khadisha', date: '20 окт', day: 'mon', hour: '10:00', status: 'rescheduled', comment: 'Болезнь специалиста', recommendation: '' },
  {
    id: 's-k8', childId: 'khadisha', date: '23 окт', day: 'thu', hour: '10:00', status: 'held',
    comment: 'Звук «С» в слогах получается, в словах с подсказкой.',
    recommendation: 'Повторяйте «сок», «сам», «нос» 5 минут в день.',
  },
  { id: 's-k9', childId: 'khadisha', date: '24 окт', day: 'fri', hour: '10:00', status: 'scheduled', comment: '', recommendation: '' },

  { id: 's-t1', childId: 'timur', childName: 'Тимур', note: 'консультация', date: '21 окт', day: 'tue', hour: '9:00', status: 'scheduled', comment: '', recommendation: '' },
  { id: 's-a1', childId: 'alikhan', date: '24 окт', day: 'fri', hour: '9:00', status: 'scheduled', comment: '', recommendation: '' },
  { id: 's-a2', childId: 'alikhan', date: '22 окт', day: 'wed', hour: '16:00', status: 'held', comment: '', recommendation: '' },
  { id: 's-n1', childId: 'nurai', date: '22 окт', day: 'wed', hour: '10:00', status: 'held', comment: '', recommendation: '' },
  { id: 's-n2', childId: 'nurai', date: '21 окт', day: 'tue', hour: '15:00', status: 'held', comment: '', recommendation: '' },
  { id: 's-m1', childId: 'miron', date: '20 окт', day: 'mon', hour: '11:00', status: 'held', comment: '', recommendation: '' },
  { id: 's-m2', childId: 'miron', date: '23 окт', day: 'thu', hour: '11:00', status: 'held', comment: '', recommendation: '' },
]

export const sessionStatusLabels = {
  scheduled: { text: 'запланировано', pill: 'info', ev: 'p' },
  held: { text: 'проведено', pill: 'ok', ev: 'd' },
  missed: { text: 'пропущено', pill: 'bad', ev: 'x' },
  cancelled: { text: 'отменено', pill: 'bad', ev: 'x' },
  rescheduled: { text: 'перенесено', pill: 'warn', ev: 'x' },
}

export const goalStatusPill = {
  'не начата': 'bad',
  'в работе': 'info',
  достигнута: 'ok',
}
