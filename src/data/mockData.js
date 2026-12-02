import annaPhoto from '../assets/jury/anna-zhdanova.jpg'
import alexPhoto from '../assets/jury/alexander-krasnykh.jpg'

// Единый контракт данных и реальные координаты Томска (район Усова — Белинского — Кирова)

export const TOMSK_CENTER = {
  lat: 56.4638,
  lng: 84.9571,
  zoom: 15.6,
}

export const CROWD_STYLES = {
  high: {
    label: 'Высокая',
    bars: 5,
    gradient: 'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
    glow: 'rgba(255, 52, 149, 0.58)',
    hexFill: 'rgba(255, 52, 149, 0.24)',
    hexStroke: 'rgba(255, 52, 149, 0.85)',
  },
  medium: {
    label: 'Выше среднего',
    bars: 4,
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
    glow: 'rgba(255, 138, 61, 0.52)',
    hexFill: 'rgba(255, 138, 61, 0.22)',
    hexStroke: 'rgba(255, 138, 61, 0.78)',
  },
  moderate: {
    label: 'Средняя',
    bars: 3,
    gradient: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)',
    glow: 'rgba(0, 191, 255, 0.48)',
    hexFill: 'rgba(0, 191, 255, 0.2)',
    hexStroke: 'rgba(0, 191, 255, 0.75)',
  },
  low: {
    label: 'Камерная',
    bars: 2,
    gradient: 'linear-gradient(135deg, #A7FC00 0%, #00A37A 100%)',
    glow: 'rgba(167, 252, 0, 0.42)',
    hexFill: 'rgba(167, 252, 0, 0.18)',
    hexStroke: 'rgba(167, 252, 0, 0.7)',
  },
}

export function pluralize(n, forms) {
  const abs = Math.abs(n) % 100
  const mod = abs % 10
  if (abs > 10 && mod > 0 && abs < 20) return forms[2]
  if (mod > 1 && mod < 5) return forms[1]
  if (mod === 1) return forms[0]
  return forms[2]
}

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
  'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)',
  'linear-gradient(135deg, #A7FC00 0%, #00A37A 100%)',
  'linear-gradient(135deg, #FFD43D 0%, #FF5A00 100%)',
  'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
  'linear-gradient(135deg, #B5A8FF 0%, #3A2BFF 100%)',
  'linear-gradient(135deg, #00E5C0 0%, #0066FF 100%)',
  'linear-gradient(135deg, #FF6B6B 0%, #FF2E93 100%)',
]

export const JURY_PARTICIPANTS = [
  {
    id: 'jury-anna',
    isJury: true,
    name: 'Жданова Анна',
    shortName: 'Анна',
    age: 'Жюри',
    role: 'Руководитель отделения, Бизнес-школа ТПУ',
    distance: 'Бизнес-инкубатор ТПУ',
    initial: 'А',
    photo: annaPhoto,
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
    eventId: 'ev-hackathon',
    eventTitle: 'Кейс-чемпионат Т2',
    eventFullTitle: 'Кейс-чемпионат ООО «Т2 Мобайл»',
    eventPlace: 'Бизнес-инкубатор ТПУ · ул. Белинского, 51',
    eventTime: 'сегодня, 14:00',
    arrivalTime: 'на защите кейсов',
    bio: 'Руководитель отделения управления бизнесом и инновациями Бизнес-школы ТПУ. Член жюри кейс-чемпионата: оцениваю исследование аудитории, человекоцентричность и продуктовую логику.',
    tags: ['Жюри', 'Бизнес-школа ТПУ', 'Продукт', 'Gen Z'],
    prompts: [
      {
        q: 'Что важно увидеть в решении',
        a: 'Честное исследование реальных болей молодёжи и понятную ценность для человека.',
      },
      {
        q: 'Главный вопрос командам',
        a: 'Почему пользователь захочет вернуться в сервис на второй месяц?',
      },
    ],
    matchScore: 99,
    lastActive: 'на площадке',
    sharedEvents: 4,
    sharedFriends: 8,
    phone: '+7 9•• •••-51-00',
    lat: 56.46485,
    lng: 84.9557,
  },
  {
    id: 'jury-alex',
    isJury: true,
    name: 'Александр Красных',
    shortName: 'Александр',
    age: 'Жюри',
    role: 'Директор филиала Т2 в Томской области',
    distance: 'Бизнес-инкубатор ТПУ',
    initial: 'А',
    photo: alexPhoto,
    gradient: 'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
    eventId: 'ev-hackathon',
    eventTitle: 'Кейс-чемпионат Т2',
    eventFullTitle: 'Кейс-чемпионат ООО «Т2 Мобайл»',
    eventPlace: 'Бизнес-инкубатор ТПУ · ул. Белинского, 51',
    eventTime: 'сегодня, 14:00',
    arrivalTime: 'на защите кейсов',
    bio: 'Директор Томского филиала ООО «Т2 Мобайл». Член жюри кейс-чемпионата: смотрю на реалистичность запуска, интеграцию в экосистему t2 и бизнес-ценность для Томска.',
    tags: ['Жюри', 'Директор Т2 Томск', 'Другие правила', 'Телеком'],
    prompts: [
      {
        q: 'Качество связи для Т2 — это…',
        a: 'В первую очередь про людей, их задачи, привычки и доверие.',
      },
      {
        q: 'Что цепляет на защите',
        a: 'Когда команда приносит не просто слайды, а рабочий прототип с живой картой.',
      },
    ],
    matchScore: 99,
    lastActive: 'на площадке',
    sharedEvents: 5,
    sharedFriends: 12,
    phone: '+7 9•• •••-02-02',
    lat: 56.46345,
    lng: 84.9577,
  },
]

const HACKATHON_EVENT = {
  id: 'ev-hackathon',
  isHackathon: true,
  shortTitle: 'Кейс-чемпионат',
  carouselTitle: 'Кейс-чемпионат «Т2 Мобайл»',
  title: 'Кейс-чемпионат ООО «Т2 Мобайл»',
  heroTop: 'КЕЙС-ХАКАТОН',
  heroBottom: 'Т2 × ТПУ',
  lineup: 'GEN Z CHOICE · 2 ЭТАП · БИЗНЕС-ИНКУБАТОР ТПУ',
  place: 'Бизнес-инкубатор ТПУ',
  address: 'ул. Белинского, 51',
  time: 'Сегодня, 14:00',
  carouselTime: 'СЕГОДНЯ · 14:00',
  ageLimit: '16+',
  iconType: 'trophy',
  vibe: 'Другие правила. Новый уровень',
  description:
    'Защита решений 2-го этапа кейс-чемпионата ООО «Т2 Мобайл» в Бизнес-инкубаторе ТПУ (перекрёсток Усова и Белинского). Команды представляют продукты для поколения Z.',
  dressCode: 'Smart casual / мерч команды',
  price: 'Участники и гости',
  venueNote: 'Томск, ул. Белинского, 51 (Бизнес-инкубатор ТПУ «Б51», у перекрёстка с ул. Усова)',
  tags: ['кейс-чемпионат', 't2', 'тпу'],
  juryMembers: JURY_PARTICIPANTS,
  lat: 56.463575,
  lng: 84.95718,
}

const LAMPOCHKA_EVENT = {
  id: 'ev-lampochka',
  isLampochka: true,
  shortTitle: 'Лампочка',
  carouselTitle: 'Вечер в гастрохолле «Лампочка»',
  title: 'Лайв-сет и стендап в «Лампочке»',
  heroTop: 'ЛАМПОЧКА',
  heroBottom: 'ВЕЧЕР',
  lineup: 'ФУДКОРТ · ДИДЖЕЙ-СЕТ · ОТКРЫТЫЙ МИКРОФОН',
  place: 'Гастрохолл «Лампочка»',
  address: 'пр. Кирова, 5, стр. 13',
  time: 'Сегодня, 19:30',
  carouselTime: 'СЕГОДНЯ · 19:30',
  ageLimit: '16+',
  iconType: 'mic',
  vibe: 'Вкусная еда и громкий смех',
  description:
    'После защиты собираемся в «Лампочке»: 20+ кухонь мира, акустика и вечерний сет от томских резидентов в пяти минутах от ТПУ.',
  dressCode: 'Свободно',
  price: 'Бесплатно',
  venueNote: 'Томск, пр. Кирова, 5, стр. 13 (Гастрохолл «Лампочка», 1 этаж)',
  tags: ['еда', 'стендап', 'тусовка'],
  lat: 56.465072,
  lng: 84.957297,
}

const OTHER_EVENT_TEMPLATES = [
  {
    id: 'ev-mkc',
    shortTitle: 'Маркет МКЦ',
    carouselTitle: 'Дизайн-маркет в МКЦ ТПУ',
    title: 'Ночной дизайн-маркет в МКЦ ТПУ',
    heroTop: 'ДИЗАЙН',
    heroBottom: 'МАРКЕТ',
    lineup: '35 ЛОКАЛЬНЫХ БРЕНДОВ · ВИНИЛ · КОФЕ',
    place: 'МКЦ ТПУ',
    address: 'ул. Усова, 13в',
    time: 'Сегодня, 18:30',
    carouselTime: 'СЕГОДНЯ · 18:30',
    ageLimit: '16+',
    iconType: 'bag',
    vibe: 'Локальные бренды и музыка',
    description:
      'Студенческие бренды, стикеры, винил и кофе в двух шагах от перекрёстка Усова и Белинского.',
    dressCode: 'Свободно',
    price: 'Бесплатно',
    venueNote: 'Томск, ул. Усова, 13в (МКЦ ТПУ)',
    tags: ['маркет', 'дизайн', 'тпу'],
    lat: 56.463172,
    lng: 84.960216,
  },
  {
    id: 'ev-main-tpu',
    shortTitle: 'Кино у ТПУ',
    carouselTitle: 'Кинопоказ у сквера на Советской',
    title: 'Кинопоказ под открытым небом',
    heroTop: 'КИНО',
    heroBottom: 'ВЕЧЕР',
    lineup: 'ОРИГИНАЛ + СУБТИТРЫ · ПЛЕДЫ · ОБСУЖДЕНИЕ',
    place: 'Сквер у ТПУ',
    address: 'ул. Советская, 78',
    time: 'Сегодня, 21:00',
    carouselTime: 'СЕГОДНЯ · 21:00',
    ageLimit: '16+',
    iconType: 'film',
    vibe: 'Пледы, чай и хорошее кино',
    description:
      'Смотрим культовое кино рядом с корпусами ТПУ на Советской — Кирова, потом обсуждаем финал с кофе.',
    dressCode: 'Тёплая кофта',
    price: 'Бесплатно',
    venueNote: 'Томск, ул. Советская, 78 (у сквера и пр. Кирова)',
    tags: ['кино', 'тпу', 'вечер'],
    lat: 56.465236,
    lng: 84.954045,
  },
  {
    id: 'ev-vershinina',
    shortTitle: 'Акустика',
    carouselTitle: 'Акустик-джем на Пирогова',
    title: 'Акустик-джем в студгородке',
    heroTop: 'АКУСТИК',
    heroBottom: 'ДЖЕМ',
    lineup: 'ИНДИ-ГИТАРЫ · КВАРТИРНИК · ЧАЙ',
    place: 'Студгородок ТПУ',
    address: 'ул. Пирогова, 14',
    time: 'Сегодня, 20:00',
    carouselTime: 'СЕГОДНЯ · 20:00',
    ageLimit: '16+',
    iconType: 'music',
    vibe: 'Уютный вечер среди своих',
    description:
      'Акустические каверы и авторские песни от студентов рядом со студгородком на Пирогова.',
    dressCode: 'Свободно',
    price: 'Бесплатно',
    venueNote: 'Томск, ул. Пирогова, 14 (студгородок ТПУ)',
    tags: ['музыка', 'акустика', 'общаги'],
    lat: 56.461994,
    lng: 84.959596,
  },
  {
    id: 'ev-ntb',
    shortTitle: 'Настолки',
    carouselTitle: 'Ночь настолок у ТПУ',
    title: 'Вечер настольных игр у ТПУ',
    heroTop: 'НАСТОЛКИ',
    heroBottom: 'НОЧЬ',
    lineup: '40 ИГР · МАФИЯ · КОФЕ-ПОЙНТ',
    place: 'Коворкинг на Советской',
    address: 'ул. Советская, 84',
    time: 'Сегодня, 19:00',
    carouselTime: 'СЕГОДНЯ · 19:00',
    ageLimit: '16+',
    iconType: 'sparkles',
    vibe: 'Собрать команду и сыграть',
    description:
      'Игротека в двух минутах от корпусов ТПУ и Бизнес-инкубатора. Можно приходить одному — найдётся стол.',
    dressCode: 'Свободно',
    price: 'Бесплатно',
    venueNote: 'Томск, ул. Советская, 84',
    tags: ['настолки', 'игры', 'тпу'],
    lat: 56.462337,
    lng: 84.954045,
  },
]

const FRIEND_TEMPLATES = [
  {
    name: 'Аня Смирнова',
    shortName: 'Аня',
    initial: 'А',
    bio: 'Снимает плёнку, таскает всех в «Лампочку» и всегда знает, где лучший фильтр-кофе в Томске.',
    interests: ['плёнка', 'маркеты', 'кофе'],
    lat: 56.4662,
    lng: 84.9554,
  },
  {
    name: 'Дима Волков',
    shortName: 'Дима',
    initial: 'Д',
    bio: 'Учится на Кирова, всегда с пауэрбанком и свежим плейлистом.',
    interests: ['музыка', 'бары', 'ночь'],
    lat: 56.464,
    lng: 84.9585,
  },
  {
    name: 'Катя Орлова',
    shortName: 'Катя',
    initial: 'К',
    bio: 'Архитектор, любит прогулки по центру Томска и разговоры о городе.',
    interests: ['архитектура', 'крыши', 'кино'],
    lat: 56.4664,
    lng: 84.9528,
  },
  {
    name: 'Саша Белов',
    shortName: 'Саша',
    initial: 'С',
    bio: 'Играет в настолки у НТБ и может объяснить правила любой игры за две минуты.',
    interests: ['настолки', 'винил', 'гитара'],
    lat: 56.4636,
    lng: 84.9532,
  },
  {
    name: 'Максим Лис',
    shortName: 'Макс',
    initial: 'М',
    bio: 'Ходит на стендап в «Лампочке» и бегает по Лагерному саду.',
    interests: ['стендап', 'кофе', 'бег'],
    lat: 56.465,
    lng: 84.9582,
  },
  {
    name: 'Лера Ким',
    shortName: 'Лера',
    initial: 'Л',
    bio: 'Учится в ТПУ, рисует интерфейсы и обожает вечерние кинопоказы.',
    interests: ['кино', 'дизайн', 'йога'],
    lat: 56.4648,
    lng: 84.953,
  },
  {
    name: 'Никита Громов',
    shortName: 'Никита',
    initial: 'Н',
    bio: 'Разработчик, выступает на кейс-хакатоне в Бизнес-инкубаторе на Белинского, 51.',
    interests: ['IT', 'музыка', 'вело'],
    lat: 56.467,
    lng: 84.957,
  },
  {
    name: 'Оля Титова',
    shortName: 'Оля',
    initial: 'О',
    bio: 'SMM, знает все тусовки на Усова и Кирова и собирает компанию за 10 минут.',
    interests: ['ивенты', 'танцы', 'книги'],
    lat: 56.4638,
    lng: 84.9562,
  },
]

const FRIEND_STATUSES = [
  {
    pill: 'дома',
    loc: 'Дома · отдыхает',
    note: 'Смотрит сериал и никуда не собирается. Но если позвать — может передумать.',
    online: true,
  },
  {
    pill: 'в пути',
    loc: 'Идёт по ул. Усова',
    note: 'Идёт к перекрёстку Усова — Белинского, отвечает в чате.',
    online: true,
  },
  {
    pill: 'кофе',
    loc: 'Кофейня на пр. Кирова',
    note: 'Сидит с ноутбуком, будет рад компании.',
    online: false,
  },
  {
    pill: 'учёба',
    loc: 'В кампусе ТПУ · учится',
    note: 'До 18:00 на парах, потом свободен.',
    online: true,
  },
  {
    pill: 'зал',
    loc: 'В зале · тренировка',
    note: 'Вернётся к вечеру и напишет.',
    online: false,
  },
  {
    pill: 'работа',
    loc: 'На смене · до 20:00',
    note: 'Закрывает задачи, вечером свободен.',
    online: true,
  },
]

const DATING_TEMPLATES = [
  {
    name: 'Маша',
    age: 24,
    role: 'Дизайнер',
    bio: 'Люблю маркеты, кино на языке оригинала и утренние пробежки. Ищу компанию на вечер в «Лампочке».',
    tags: ['Дизайн', 'Кино', 'Бег', 'Кофе'],
    prompts: [
      { q: 'Идеальный вечер — это…', a: 'Встретиться в «Лампочке», потом пройтись по пр. Кирова.' },
      { q: 'Мой трек на повторе', a: 'Что-то из раннего Burial, когда хочется тишины.' },
    ],
  },
  {
    name: 'Лера',
    age: 21,
    role: 'Студентка ТПУ',
    bio: 'Собираю плёночные кадры, люблю виниловые маркеты и кофе на Усова. Легко срываюсь на события.',
    tags: ['Плёнка', 'Маркет', 'Кофе', 'Арт'],
    prompts: [
      { q: 'Лучшее место в Томске', a: 'Лагерный сад на закате и старые улочки центра.' },
      { q: 'Что взять на встречу', a: 'Плёнку, если у тебя есть. Если нет — просто себя.' },
    ],
  },
  {
    name: 'Никита',
    age: 23,
    role: 'Разработчик',
    bio: 'После работы выбираюсь на хакатоны в «Б51», стендап или джемы. Не люблю долгие переписки.',
    tags: ['IT', 'Стендап', 'Музыка', 'Настолки'],
    prompts: [
      { q: 'Самый неловкий момент', a: 'Когда оба достали телефон, чтобы проверить, кто прав.' },
      { q: 'Без чего не выхожу из дома', a: 'Без ноутбука и шутки, которую некому рассказать.' },
    ],
  },
  {
    name: 'Оля',
    age: 22,
    role: 'SMM и ивенты',
    bio: 'Знаю все открытые площадки Томска. Открыта к новым знакомствам на событиях.',
    tags: ['Ивенты', 'Йога', 'Танцы', 'Книги'],
    prompts: [
      { q: 'Что я говорю, когда нервничаю', a: '«А вы уже были в Лампочке?» — дальше само идёт.' },
      { q: 'Идеальный вечер — это…', a: 'Маркет или кейс-хакатон, а потом тёплый ужин.' },
    ],
  },
  {
    name: 'Егор',
    age: 24,
    role: 'Бариста',
    bio: 'Утром варю фильтр на Кирова, вечером слушаю инди и хожу на открытые микрофоны.',
    tags: ['Кофе', 'Инди', 'Стендап', 'Скейт'],
    prompts: [
      { q: 'Лучшее место в Томске', a: 'Кофейня у ТПУ, где помнят мой заказ.' },
      { q: 'Мой трек на повторе', a: 'Что-то из инди, чтобы идти пешком по Усова.' },
    ],
  },
  {
    name: 'Рита',
    age: 20,
    role: 'Иллюстратор',
    bio: 'Рисую стикеры, обожаю ночные маркеты и атмосферное кино.',
    tags: ['Скетчи', 'Кино', 'Маркет', 'Музыка'],
    prompts: [
      { q: 'Что взять на встречу', a: 'Маркер. Буду рисовать тебя на салфетке.' },
      { q: 'Идеальный вечер — это…', a: 'Маркет в МКЦ, где познакомилась с крутыми людьми.' },
    ],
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

function pick(arr) {
  return arr[randInt(0, arr.length - 1)]
}

function formatCountLabel(n) {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace('.', ',')}k`
  }
  return String(n)
}

function formatDistance() {
  return `${(randInt(2, 18) / 10).toFixed(1).replace('.', ',')} км`
}

const FRIEND_GEO_SLOTS = [
  { lat: 56.4668, lng: 84.9569 },
  { lat: 56.466, lng: 84.9537 },
  { lat: 56.466, lng: 84.96 },
  { lat: 56.4648, lng: 84.957 },
  { lat: 56.464, lng: 84.954 },
  { lat: 56.4642, lng: 84.9602 },
  { lat: 56.4628, lng: 84.9554 },
  { lat: 56.4628, lng: 84.9588 },
]

const DATING_GEO_SLOTS = [
  { lat: 56.466, lng: 84.9542 },
  { lat: 56.4663, lng: 84.9573 },
  { lat: 56.4655, lng: 84.9598 },
  { lat: 56.4634, lng: 84.9543 },
  { lat: 56.4631, lng: 84.9604 },
  { lat: 56.4622, lng: 84.9562 },
]

export function generateSessionData() {
  // Хакатон (Бизнес-инкубатор ТПУ, Белинского 51) и Лампочка (Кирова 5 стр 13) всегда на карте + 3 события в округе
  const surrounding = shuffle(OTHER_EVENT_TEMPLATES).slice(0, 3)
  const chosenTemplates = [HACKATHON_EVENT, LAMPOCHKA_EVENT, ...surrounding]
  const crowdPool = shuffle(['high', 'medium', 'moderate', 'low', 'medium'])

  const events = chosenTemplates.map((tpl, idx) => {
    const crowdLevel = tpl.isHackathon ? 'high' : tpl.isLampochka ? 'medium' : crowdPool[idx]
    const style = CROWD_STYLES[crowdLevel]
    const attendeesCount = tpl.isHackathon
      ? randInt(1180, 1480)
      : tpl.isLampochka
        ? randInt(640, 920)
        : crowdLevel === 'high'
          ? randInt(980, 1350)
          : crowdLevel === 'medium'
            ? randInt(480, 780)
            : crowdLevel === 'moderate'
              ? randInt(240, 440)
              : randInt(120, 230)

    const dist = tpl.isHackathon
      ? '0,1'
      : tpl.isLampochka
        ? '0,2'
        : (randInt(3, 12) / 10).toFixed(1).replace('.', ',')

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
      datingCount: randInt(22, 46),
      friendsAvatars: shuffle(['А', 'К', 'М', 'Д', 'С', 'Л']).slice(0, 3),
    }
  })

  const friendSlots = shuffle(FRIEND_GEO_SLOTS)

  const friends = shuffle(FRIEND_TEMPLATES).map((tpl, idx) => {
    const goesToEvent = idx % 2 === 0
    const event = goesToEvent ? pick(events) : null
    const dist = formatDistance()
    const batteryLevel = randInt(18, 96)
    const status = pick(FRIEND_STATUSES)
    const gradient = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]
    const online = event ? Math.random() > 0.15 : status.online
    const slot = friendSlots[idx % friendSlots.length]

    return {
      id: `fr-${idx + 1}`,
      name: tpl.name,
      shortName: tpl.shortName,
      initial: tpl.initial,
      gradient,
      lat: slot.lat,
      lng: slot.lng,
      mapBadge: event ? `${randInt(3, 14)} мин` : status.pill,
      locationText: event
        ? `${event.place} · ${event.shortTitle} · ${dist}`
        : `${status.loc} · ${dist}`,
      isOnline: online,
      battery: `${batteryLevel}%`,
      batteryLevel,
      goingToEventId: event ? event.id : null,
      eventTitle: event ? event.title : null,
      eventTime: event ? pick(['Сейчас · до 21:00', 'Сейчас · до 23:00', 'Уже там']) : null,
      eventGradient: event ? event.gradient : null,
      eventOtherFriends: event ? randInt(4, 12) : 0,
      friendsSince: `Друзья с ${pick(['января', 'марта', 'мая', 'сентября', 'ноября'])} 2026`,
      sharedEventsCount: randInt(2, 11),
      commonFriends: randInt(2, 18),
      phone: `+7 9•• •••-${randInt(10, 99)}-${randInt(10, 99)}`,
      bio: tpl.bio,
      interests: tpl.interests,
      statusNote: event ? null : status.note,
      lastSeen: event ? 'на событии' : online ? 'онлайн' : pick(['5 мин назад', '18 мин назад', '1 ч назад']),
    }
  })

  const datingSlots = shuffle(DATING_GEO_SLOTS)

  const regularDating = shuffle(DATING_TEMPLATES).map((tpl, idx) => {
    const event = events[idx % events.length]
    const dist = (randInt(2, 15) / 10).toFixed(1).replace('.', ',')
    const gradient = AVATAR_GRADIENTS[(idx + 2) % AVATAR_GRADIENTS.length]
    const slot = datingSlots[idx % datingSlots.length]

    return {
      id: `dt-${idx + 1}`,
      isJury: false,
      name: tpl.name,
      age: tpl.age,
      role: tpl.role,
      distance: `${dist} км от вас`,
      initial: tpl.name[0],
      photo: null,
      gradient,
      lat: slot.lat,
      lng: slot.lng,
      eventId: event.id,
      eventTitle: event.shortTitle,
      eventFullTitle: event.title,
      eventPlace: event.place,
      eventTime: event.time.toLowerCase(),
      arrivalTime: `будет к ${pick(['19:30', '20:30', '21:30', '22:00'])}`,
      bio: tpl.bio,
      tags: tpl.tags,
      prompts: tpl.prompts,
      matchScore: randInt(78, 97),
      lastActive: pick(['была 5 мин назад', 'был 12 мин назад', 'онлайн', 'была час назад']),
      sharedEvents: randInt(1, 5),
      sharedFriends: randInt(0, 4),
      phone: `+7 9•• •••-${randInt(10, 99)}-${randInt(10, 99)}`,
    }
  })

  const datingProfiles = [...JURY_PARTICIPANTS, ...regularDating]

  return { events, friends, datingProfiles }
}
