// Единый контракт данных и генератор рандомных объектов для Meet&Date × t2
// Второй разработчик может свободно расширять пулы и логику рандомизации,
// сохраняя структуру возвращаемого объекта generateSessionData().

export const CROWD_STYLES = {
  high: {
    label: 'Высокая',
    bars: 4,
    gradient: 'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
    glow: 'rgba(255, 52, 149, 0.55)',
    hexFill: 'rgba(255, 52, 149, 0.24)',
    hexStroke: 'rgba(255, 52, 149, 0.72)',
  },
  medium: {
    label: 'Выше среднего',
    bars: 3,
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
    glow: 'rgba(255, 138, 61, 0.5)',
    hexFill: 'rgba(255, 138, 61, 0.22)',
    hexStroke: 'rgba(255, 138, 61, 0.7)',
  },
  moderate: {
    label: 'Средняя',
    bars: 3,
    gradient: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)',
    glow: 'rgba(0, 191, 255, 0.48)',
    hexFill: 'rgba(0, 191, 255, 0.2)',
    hexStroke: 'rgba(0, 191, 255, 0.65)',
  },
  low: {
    label: 'Камерная',
    bars: 2,
    gradient: 'linear-gradient(135deg, #A7FC00 0%, #00A37A 100%)',
    glow: 'rgba(167, 252, 0, 0.42)',
    hexFill: 'rgba(167, 252, 0, 0.18)',
    hexStroke: 'rgba(167, 252, 0, 0.6)',
  },
}

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
  'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)',
  'linear-gradient(135deg, #A7FC00 0%, #00A37A 100%)',
  'linear-gradient(135deg, #FFD43D 0%, #FF5A00 100%)',
  'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
  'linear-gradient(135deg, #B5A8FF 0%, #3A2BFF 100%)',
]

const EVENT_TEMPLATES = [
  {
    id: 'ev-techno',
    shortTitle: 'Техно-ночь',
    title: 'Техно-ночь в Цехе',
    heroTop: 'ТЕХНО',
    heroBottom: 'НОЧЬ',
    lineup: 'LINE-UP: NINA K · ROMA B2B LEV · ZHENYA',
    place: 'Цех',
    time: 'Сегодня, 23:00',
    carouselTime: 'СЕГОДНЯ · 23:00',
    ageLimit: '18+',
    iconType: 'music',
  },
  {
    id: 'ev-standup',
    shortTitle: 'Стендап',
    title: 'Открытый микрофон в Баре',
    heroTop: 'СТЕНДАП',
    heroBottom: 'ШОУ',
    lineup: 'ВЕДУТ: ТИМУР Б. · КАТЯ В. · СЕКРЕТНЫЙ ГОСТЬ',
    place: 'Бар Союз',
    time: 'Сегодня, 20:30',
    carouselTime: 'СЕГОДНЯ · 20:30',
    ageLimit: '18+',
    iconType: 'mic',
  },
  {
    id: 'ev-market',
    shortTitle: 'Маркет',
    title: 'Ночной дизайн-маркет',
    heroTop: 'ДИЗАЙН',
    heroBottom: 'МАРКЕТ',
    lineup: '35 ЛОКАЛЬНЫХ БРЕНДОВ · ВИНИЛ · СТРИТФУД',
    place: 'Лофт Кластер',
    time: 'Сегодня, 19:00',
    carouselTime: 'СЕГОДНЯ · 19:00',
    ageLimit: '16+',
    iconType: 'bag',
  },
  {
    id: 'ev-cinema',
    shortTitle: 'Кино',
    title: 'Кинопоказ под крышей',
    heroTop: 'КИНО',
    heroBottom: 'НОЧЬ',
    lineup: 'ОРИГИНАЛ + СУБТИТРЫ · ОБСУЖДЕНИЕ ПОСЛЕ',
    place: 'Крыша Дом-2',
    time: 'Сегодня, 21:30',
    carouselTime: 'СЕГОДНЯ · 21:30',
    ageLimit: '16+',
    iconType: 'film',
  },
  {
    id: 'ev-rooftop',
    shortTitle: 'Акустика',
    title: 'Акустик-джем на Набережной',
    heroTop: 'АКУСТИК',
    heroBottom: 'ДЖЕМ',
    lineup: 'ИНДИ-СЕТ · ПЛЕДЫ · ГОРЯЧИЙ ЧАЙ НА ПРИЧАЛЕ',
    place: 'Причал 4',
    time: 'Сегодня, 20:00',
    carouselTime: 'СЕГОДНЯ · 20:00',
    ageLimit: '14+',
    iconType: 'sparkles',
  },
]

const FRIEND_TEMPLATES = [
  { name: 'Аня Смирнова', shortName: 'Аня', initial: 'А' },
  { name: 'Дима Волков', shortName: 'Дима', initial: 'Д' },
  { name: 'Катя Орлова', shortName: 'Катя', initial: 'К' },
  { name: 'Саша Белов', shortName: 'Саша', initial: 'С' },
  { name: 'Максим Лис', shortName: 'Макс', initial: 'М' },
  { name: 'Лера Ким', shortName: 'Лера', initial: 'Л' },
  { name: 'Никита Громов', shortName: 'Никита', initial: 'Н' },
  { name: 'Оля Титова', shortName: 'Оля', initial: 'О' },
]

const DATING_TEMPLATES = [
  {
    name: 'Маша',
    age: 24,
    role: 'Дизайнер',
    bio: 'Люблю техно, кино на языке оригинала и утренние пробежки по набережной. Ищу компанию на концерты.',
    tags: ['Техно', 'Кино', 'Бег', 'Дизайн'],
  },
  {
    name: 'Лера',
    age: 21,
    role: 'Студентка архитектуры',
    bio: 'Собираю пленочные кадры, люблю виниловые маркеты и кофе в тихих дворах. Легко срываюсь на вечерние события.',
    tags: ['Плёнка', 'Маркет', 'Кофе', 'Арт'],
  },
  {
    name: 'Никита',
    age: 23,
    role: 'Разработчик',
    bio: 'После работы выбираюсь на стендап или джемы. Не люблю долгие переписки — проще увидеться на месте.',
    tags: ['Стендап', 'IT', 'Музыка', 'Настолки'],
  },
  {
    name: 'Влад',
    age: 25,
    role: 'Саунд-дизайнер',
    bio: 'Ищу того, с кем можно обсудить сет после концерта и пойти за ночной шавермой. Позитивный и без пафоса.',
    tags: ['Электроника', 'Синты', 'Кино', 'Ночь'],
  },
  {
    name: 'Оля',
    age: 22,
    role: 'SMM и ивенты',
    bio: 'Знаю все секретные крыши города. Открыта к новым знакомствам перед сегодняшней тусовкой.',
    tags: ['Ивенты', 'Йога', 'Танцы', 'Книги'],
  },
  {
    name: 'Егор',
    age: 24,
    role: 'Бариста',
    bio: 'Утром варю фильтр, вечером слушаю инди и хожу на открытые микрофоны. Буду рад компании.',
    tags: ['Кофе', 'Инди', 'Стендап', 'Скейт'],
  },
  {
    name: 'Рита',
    age: 20,
    role: 'Иллюстратор',
    bio: 'Рисую стикеры, обожаю ночные маркеты и атмосферное кино. Пиши, если тоже идёшь сегодня.',
    tags: ['Скетчи', 'Кино', 'Маркет', 'Музыка'],
  },
  {
    name: 'Даня',
    age: 23,
    role: 'Продакт-аналитик',
    bio: 'Выбираюсь развеяться после спринтов. За живое общение вместо бесконечных свайпов.',
    tags: ['Техно', 'Вело', 'Квизы', 'Путешествия'],
  },
]

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function formatCountLabel(n) {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace('.', ',')}k`
  }
  return String(n)
}

export function generateSessionData() {
  const crowdPool = shuffle(['high', 'high', 'medium', 'moderate', 'low'])
  const shuffledEvents = shuffle(EVENT_TEMPLATES)

  const events = shuffledEvents.map((tpl, idx) => {
    const crowdLevel = crowdPool[idx]
    const style = CROWD_STYLES[crowdLevel]
    const attendeesCount =
      crowdLevel === 'high'
        ? randInt(1050, 1850)
        : crowdLevel === 'medium'
          ? randInt(550, 950)
          : crowdLevel === 'moderate'
            ? randInt(280, 490)
            : randInt(110, 260)

    const dist = (randInt(4, 29) / 10).toFixed(1).replace('.', ',')

    return {
      ...tpl,
      crowdLevel,
      crowdLabel: style.label,
      crowdBars: style.bars,
      gradient: style.gradient,
      glow: style.glow,
      hexFill: style.hexFill,
      hexStroke: style.hexStroke,
      attendeesCount,
      attendeesLabel: formatCountLabel(attendeesCount),
      distance: `${dist} км`,
      friendsCount: randInt(3, 14),
      datingCount: randInt(18, 46),
      friendsAvatars: shuffle(['А', 'К', 'М', 'Д', 'С', 'Л']).slice(0, 3),
    }
  })

  const friendStatusesHomeOrWay = [
    { pill: 'дома', loc: 'Дома · отдыхает', online: true },
    { pill: 'в пути', loc: 'В пути на встречу', online: true },
    { pill: 'кофе', loc: 'В кофейне у дома', online: false },
    { pill: 'учёба', loc: 'В кампусе · учится', online: true },
  ]

  const friends = shuffle(FRIEND_TEMPLATES).map((tpl, idx) => {
    const goesToEvent = idx < 4 // Половина друзей идёт на событие, половина просто по своим делам
    const event = goesToEvent ? events[idx % events.length] : null
    const dist = (randInt(3, 34) / 10).toFixed(1).replace('.', ',')
    const battery = `${randInt(12, 96)}%`
    const altStatus = friendStatusesHomeOrWay[idx % friendStatusesHomeOrWay.length]
    const gradient = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]

    return {
      id: `fr-${idx + 1}`,
      name: tpl.name,
      shortName: tpl.shortName,
      initial: tpl.initial,
      gradient,
      mapBadge: event ? `${randInt(3, 18)} мин` : idx % 2 === 0 ? battery : altStatus.pill,
      locationText: event
        ? `${event.place} · ${event.shortTitle} · ${dist} км`
        : `${altStatus.loc} · ${dist} км`,
      isOnline: event ? true : altStatus.online,
      battery,
      goingToEventId: event ? event.id : null,
      eventTitle: event ? event.title : null,
      eventTime: event ? 'Сейчас · до 03:00' : null,
      eventGradient: event ? event.gradient : null,
      eventOtherFriends: event ? randInt(4, 12) : 0,
      friendsSince: `Друзья с ${['января', 'марта', 'мая', 'сентября'][idx % 4]} 2026`,
      sharedEventsCount: randInt(2, 11),
      phone: `+7 9•• •••-${randInt(10, 99)}-${randInt(10, 99)}`,
    }
  })

  const datingProfiles = shuffle(DATING_TEMPLATES).map((tpl, idx) => {
    const event = events[idx % events.length]
    const dist = (randInt(3, 25) / 10).toFixed(1).replace('.', ',')
    const gradient = AVATAR_GRADIENTS[(idx + 1) % AVATAR_GRADIENTS.length]
    return {
      id: `dt-${idx + 1}`,
      name: tpl.name,
      age: tpl.age,
      role: tpl.role,
      distance: `${dist} км от вас`,
      initial: tpl.name[0],
      gradient,
      eventId: event.id,
      eventTitle: event.shortTitle,
      eventFullTitle: event.title,
      eventPlace: event.place,
      eventTime: event.time.toLowerCase(),
      arrivalTime: `будет к ${['21:30', '22:00', '23:00', '23:30'][idx % 4]}`,
      bio: tpl.bio,
      tags: tpl.tags,
      sharedEvents: randInt(1, 5),
      sharedFriends: randInt(0, 4),
      phone: `+7 9•• •••-${randInt(10, 99)}-${randInt(10, 99)}`,
    }
  })

  return { events, friends, datingProfiles }
}
