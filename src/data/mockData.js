import annaPhoto from '../assets/jury/anna-zhdanova.jpg'
import alexPhoto from '../assets/jury/alexander-krasnykh.jpg'

// Единый контракт данных и генератор рандомных объектов для Meet&Date × t2

export const CROWD_STYLES = {
  high: {
    label: 'Высокая',
    bars: 5,
    gradient: 'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
    glow: 'rgba(255, 52, 149, 0.58)',
    hexFill: 'rgba(255, 52, 149, 0.24)',
    hexStroke: 'rgba(255, 52, 149, 0.8)',
  },
  medium: {
    label: 'Выше среднего',
    bars: 4,
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
    glow: 'rgba(255, 138, 61, 0.52)',
    hexFill: 'rgba(255, 138, 61, 0.22)',
    hexStroke: 'rgba(255, 138, 61, 0.76)',
  },
  moderate: {
    label: 'Средняя',
    bars: 3,
    gradient: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)',
    glow: 'rgba(0, 191, 255, 0.48)',
    hexFill: 'rgba(0, 191, 255, 0.2)',
    hexStroke: 'rgba(0, 191, 255, 0.7)',
  },
  low: {
    label: 'Камерная',
    bars: 2,
    gradient: 'linear-gradient(135deg, #A7FC00 0%, #00A37A 100%)',
    glow: 'rgba(167, 252, 0, 0.42)',
    hexFill: 'rgba(167, 252, 0, 0.18)',
    hexStroke: 'rgba(167, 252, 0, 0.65)',
  },
}

export function pluralize(n, forms) {
  const abs = Math.abs(n) % 100
  const mod = abs % 10
  if (abs > 10 && abs < 20) return forms[2]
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
    distance: 'На площадке ТПУ',
    initial: 'А',
    photo: annaPhoto,
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FF3495 100%)',
    eventId: 'ev-hackathon',
    eventTitle: 'Кейс-чемпионат Т2',
    eventFullTitle: 'Кейс-чемпионат ООО «Т2 Мобайл»',
    eventPlace: 'Бизнес-школа ТПУ · ул. Усова, 7, стр. 6',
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
    phone: '+7 9•• •••-07-06',
  },
  {
    id: 'jury-alex',
    isJury: true,
    name: 'Александр Красных',
    shortName: 'Александр',
    age: 'Жюри',
    role: 'Директор филиала Т2 в Томской области',
    distance: 'На площадке ТПУ',
    initial: 'А',
    photo: alexPhoto,
    gradient: 'linear-gradient(135deg, #FF3495 0%, #6A1BFF 100%)',
    eventId: 'ev-hackathon',
    eventTitle: 'Кейс-чемпионат Т2',
    eventFullTitle: 'Кейс-чемпионат ООО «Т2 Мобайл»',
    eventPlace: 'Бизнес-школа ТПУ · ул. Усова, 7, стр. 6',
    eventTime: 'сегодня, 14:00',
    arrivalTime: 'на защите кейсов',
    bio: 'Директор Томского филиала ООО «Т2 Мобайл». Член жюри кейс-чемпионата: смотрю на реалистичность запуска, интеграцию в экосистему t2 и пользу для жителей Томска.',
    tags: ['Жюри', 'Директор Т2 Томск', 'Другие правила', 'Телеком'],
    prompts: [
      {
        q: 'Качество связи для Т2 — это…',
        a: 'В первую очередь про людей, их задачи, привычки и доверие.',
      },
      {
        q: 'Что цепляет на защите',
        a: 'Когда команда приносит не просто слайды, а рабочий прототип с реальной экономикой.',
      },
    ],
    matchScore: 99,
    lastActive: 'на площадке',
    sharedEvents: 5,
    sharedFriends: 12,
    phone: '+7 9•• •••-02-02',
  },
]

const HACKATHON_EVENT = {
  id: 'ev-hackathon',
  isHackathon: true,
  shortTitle: 'Кейс-чемпионат',
  carouselTitle: 'Кейс-чемпионат «Т2 Мобайл»',
  title: 'Кейс-чемпионат ООО «Т2 Мобайл»',
  heroTop: 'КЕЙС',
  heroBottom: 'Т2 × ТПУ',
  lineup: 'GEN Z CHOICE · 2 ЭТАП · ТПУ',
  place: 'Бизнес-школа ТПУ',
  address: 'Томск, ул. Усова, 7, стр. 6',
  time: 'Сегодня, 14:00',
  carouselTime: 'СЕГОДНЯ · 14:00',
  ageLimit: '16+',
  iconType: 'trophy',
  vibe: 'Другие правила. Новый уровень',
  description:
    'Защита решений 2-го этапа кейс-чемпионата ООО «Т2 Мобайл» на площадке Бизнес-школы ТПУ. Студенческие команды представляют цифровые продукты для поколения Z.',
  dressCode: 'Smart casual / мерч команды',
  price: 'Участники и гости',
  venueNote: 'Томск, ул. Усова, д. 7, стр. 6 (Учебный корпус ТПУ № 7)',
  tags: ['кейс-чемпионат', 't2', 'тпу'],
  juryMembers: JURY_PARTICIPANTS,
}

const OTHER_EVENT_TEMPLATES = [
  {
    id: 'ev-standup',
    shortTitle: 'Стендап',
    title: 'Открытый микрофон в Баре',
    heroTop: 'СТЕНДАП',
    heroBottom: 'ШОУ',
    lineup: 'ВЕДУТ: ТИМУР Б. · КАТЯ В. · СЕКРЕТНЫЙ ГОСТЬ',
    place: 'Бар Союз',
    address: 'пр. Ленина, 85',
    time: 'Сегодня, 20:30',
    carouselTime: 'СЕГОДНЯ · 20:30',
    ageLimit: '18+',
    iconType: 'mic',
    vibe: 'Смех и неловкие паузы',
    description:
      'Новые комики проверяют материал на живом зале. Кто-то порвёт зал, кто-то — нет. Именно поэтому и смешно.',
    dressCode: 'Свободно',
    price: 'Вход 300 ₽',
    venueNote: 'Столики у сцены — приходите заранее',
    tags: ['стендап', 'юмор', 'вечер'],
  },
  {
    id: 'ev-market',
    shortTitle: 'Маркет',
    title: 'Ночной дизайн-маркет',
    heroTop: 'ДИЗАЙН',
    heroBottom: 'МАРКЕТ',
    lineup: '35 ЛОКАЛЬНЫХ БРЕНДОВ · ВИНИЛ · СТРИТФУД',
    place: 'Лофт Кластер',
    address: 'ул. Советская, 44',
    time: 'Сегодня, 19:00',
    carouselTime: 'СЕГОДНЯ · 19:00',
    ageLimit: '16+',
    iconType: 'bag',
    vibe: 'Полистать, потрогать, купить',
    description:
      'Локальные бренды, винил, постеры и стритфуд до полуночи. Можно прийти без денег — просто посмотреть и познакомиться.',
    dressCode: 'Свободно',
    price: 'Бесплатно',
    venueNote: 'Второй этаж, вход через кофейню',
    tags: ['маркет', 'дизайн', 'винил'],
  },
  {
    id: 'ev-cinema',
    shortTitle: 'Кино',
    title: 'Кинопоказ под крышей',
    heroTop: 'КИНО',
    heroBottom: 'НОЧЬ',
    lineup: 'ОРИГИНАЛ + СУБТИТРЫ · ОБСУЖДЕНИЕ ПОСЛЕ',
    place: 'Крыша на Кирова',
    address: 'пр. Кирова, 51а',
    time: 'Сегодня, 21:30',
    carouselTime: 'СЕГОДНЯ · 21:30',
    ageLimit: '16+',
    iconType: 'film',
    vibe: 'Пледы, чай, тишина',
    description:
      'Смотрим культовое кино под открытым небом. После показа — короткое обсуждение для тех, кто не хочет расходиться.',
    dressCode: 'Тепло: вечером ветрено',
    price: 'Вход 350 ₽',
    venueNote: 'Лифт до 8-го, дальше лестница',
    tags: ['кино', 'крыша', 'вечер'],
  },
  {
    id: 'ev-rooftop',
    shortTitle: 'Акустика',
    title: 'Акустик-джем на Набережной',
    heroTop: 'АКУСТИК',
    heroBottom: 'ДЖЕМ',
    lineup: 'ИНДИ-СЕТ · ПЛЕДЫ · ГОРЯЧИЙ ЧАЙ НА ПРИЧАЛЕ',
    place: 'Набережная Томи',
    address: 'Причал № 4',
    time: 'Сегодня, 20:00',
    carouselTime: 'СЕГОДНЯ · 20:00',
    ageLimit: '14+',
    iconType: 'sparkles',
    vibe: 'Тихий вечер у воды',
    description:
      'Гитары, инди и горячий чай на набережной. Можно сидеть на пледе и молчать — здесь за это не осудят.',
    dressCode: 'Тёплый свитер',
    price: 'Бесплатно',
    venueNote: 'Сбор у четвёртого причала',
    tags: ['акустика', 'набережная', 'чай'],
  },
  {
    id: 'ev-boardgames',
    shortTitle: 'Настолки',
    title: 'Ночь настолок в Кубике',
    heroTop: 'НАСТОЛКИ',
    heroBottom: 'ДО УТРА',
    lineup: '50 ИГР · НАСТОЛЬНЫЙ ГИД · ПИЦЦА',
    place: 'Хобби-бар Кубик',
    address: 'ул. Красноармейская, 101',
    time: 'Сегодня, 18:00',
    carouselTime: 'СЕГОДНЯ · 18:00',
    ageLimit: '16+',
    iconType: 'sparkles',
    vibe: 'Свои люди и кубики',
    description:
      'Полка на 50 игр, гид поможет выбрать и объяснит правила. Приходить можно одному — посадят за стол к кому-нибудь.',
    dressCode: 'Свободно',
    price: 'Вход 250 ₽',
    venueNote: 'Бронируйте стол заранее',
    tags: ['настолки', 'игры', 'пицца'],
  },
  {
    id: 'ev-vinyl',
    shortTitle: 'Винил',
    title: 'Виниловый своп в Доме книги',
    heroTop: 'ВИНИЛ',
    heroBottom: 'СВОП',
    lineup: 'ПЛАСТИНКИ · ОБМЕН · ЛОКАЛЬНЫЕ ДИДЖЕИ',
    place: 'Дом книги',
    address: 'пр. Ленина, 97',
    time: 'Сегодня, 17:00',
    carouselTime: 'СЕГОДНЯ · 17:00',
    ageLimit: '12+',
    iconType: 'bag',
    vibe: 'Покопаться в пластинках',
    description:
      'Приносите свои пластинки и меняйте на чужие. Локальные диджеи играют то, что нашлось на свопе.',
    dressCode: 'Свободно',
    price: 'Бесплатно',
    venueNote: 'Вход со стороны двора',
    tags: ['винил', 'музыка', 'своп'],
  },
  {
    id: 'ev-quiz',
    shortTitle: 'Квиз',
    title: 'Квиз про кино и музыку',
    heroTop: 'КИНО',
    heroBottom: 'КВИЗ',
    lineup: '6 РАУНДОВ · КОМАНДЫ ДО 6 · ПРИЗЫ',
    place: 'Бар Кино',
    address: 'пер. Нахановича, 12',
    time: 'Сегодня, 19:30',
    carouselTime: 'СЕГОДНЯ · 19:30',
    ageLimit: '16+',
    iconType: 'film',
    vibe: 'Проверить эрудицию',
    description:
      'Шесть раундов про кино и музыку: от классики до мемов. Собирайте команду до шести человек — или приходите сами.',
    dressCode: 'Свободно',
    price: '300 ₽ с команды',
    venueNote: 'Сбор за 15 минут до старта',
    tags: ['квиз', 'кино', 'команда'],
  },
  {
    id: 'ev-techno',
    shortTitle: 'Электроника',
    title: 'Ночной лайв в Цехе',
    heroTop: 'ЦЕХ',
    heroBottom: 'ЛАЙВ',
    lineup: 'LINE-UP: NINA K · ROMA B2B LEV · ZHENYA',
    place: 'Цех',
    address: 'ул. Вершинина, 46',
    time: 'Сегодня, 23:00',
    carouselTime: 'СЕГОДНЯ · 23:00',
    ageLimit: '18+',
    iconType: 'music',
    vibe: 'Свет, звук и танцпол',
    description:
      'Пять часов электронной музыки в бывшем цехе: два танцпола, свет и бар. Дресс-код свободный, главное — удобная обувь.',
    dressCode: 'Свободно',
    price: 'Вход 400 ₽',
    venueNote: 'Вход со двора, ориентир — неон',
    tags: ['музыка', 'танцы', 'ночь'],
  },
]

const FRIEND_TEMPLATES = [
  {
    name: 'Аня Смирнова',
    shortName: 'Аня',
    initial: 'А',
    bio: 'Снимает плёнку, таскает всех на маркеты и всегда знает, где лучший кофе в Томске.',
    interests: ['плёнка', 'маркеты', 'кофе'],
  },
  {
    name: 'Дима Волков',
    shortName: 'Дима',
    initial: 'Д',
    bio: 'Знает все бары и площадки города, всегда с пауэрбанком и хорошим плейлистом.',
    interests: ['музыка', 'бары', 'ночь'],
  },
  {
    name: 'Катя Орлова',
    shortName: 'Катя',
    initial: 'К',
    bio: 'Архитектор, любит крыши, тихие дворы и разговоры о том, как сделать город удобнее.',
    interests: ['архитектура', 'крыши', 'кино'],
  },
  {
    name: 'Саша Белов',
    shortName: 'Саша',
    initial: 'С',
    bio: 'Играет в настолки, собирает винил и может объяснить правила любой игры за две минуты.',
    interests: ['настолки', 'винил', 'гитара'],
  },
  {
    name: 'Максим Лис',
    shortName: 'Макс',
    initial: 'М',
    bio: 'Стендап, кофе и немного бега. Шутит про себя раньше, чем это сделают другие.',
    interests: ['стендап', 'кофе', 'бег'],
  },
  {
    name: 'Лера Ким',
    shortName: 'Лера',
    initial: 'Л',
    bio: 'Учится на дизайне в ТПУ, ищет компанию на кино и всегда готова обсудить финал.',
    interests: ['кино', 'дизайн', 'йога'],
  },
  {
    name: 'Никита Громов',
    shortName: 'Никита',
    initial: 'Н',
    bio: 'Разработчик, выбирается из дома на хакатоны и джемы, иногда приносит синтезатор.',
    interests: ['IT', 'музыка', 'вело'],
  },
  {
    name: 'Оля Титова',
    shortName: 'Оля',
    initial: 'О',
    bio: 'SMM, знает все события Томска и умеет собрать компанию на что угодно за час.',
    interests: ['ивенты', 'танцы', 'книги'],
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
    loc: 'В пути по пр. Ленина',
    note: 'Едет через центр, отвечает на сообщения.',
    online: true,
  },
  {
    pill: 'кофе',
    loc: 'В кофейне у дома',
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
    bio: 'Люблю техно, кино на языке оригинала и утренние пробежки по набережной Томи. Ищу компанию на события.',
    tags: ['Техно', 'Кино', 'Бег', 'Дизайн'],
    prompts: [
      { q: 'Идеальный вечер — это…', a: 'Сначала шумный концерт, потом прогулка по набережной.' },
      { q: 'Мой трек на повторе', a: 'Что-то из раннего Burial, когда хочется тишины.' },
    ],
  },
  {
    name: 'Лера',
    age: 21,
    role: 'Студентка архитектуры',
    bio: 'Собираю плёночные кадры, люблю виниловые маркеты и кофе в тихих дворах. Легко срываюсь на вечерние события.',
    tags: ['Плёнка', 'Маркет', 'Кофе', 'Арт'],
    prompts: [
      { q: 'Лучшее место в Томске', a: 'Лагерный сад на закате или деревянные улочки центра.' },
      { q: 'Что взять на встречу', a: 'Плёнку, если у тебя есть. Если нет — просто себя.' },
    ],
  },
  {
    name: 'Никита',
    age: 23,
    role: 'Разработчик',
    bio: 'После работы выбираюсь на хакатоны, стендап или джемы. Не люблю долгие переписки — проще увидеться на месте.',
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
    bio: 'Знаю все открытые площадки города. Открыта к новым знакомствам и совместным походам на мероприятия.',
    tags: ['Ивенты', 'Йога', 'Танцы', 'Книги'],
    prompts: [
      { q: 'Что я говорю, когда нервничаю', a: '«А вы уже были на этом событии?» — дальше само идёт.' },
      { q: 'Идеальный вечер — это…', a: 'Маркет или кейс-шоу, а потом тёплый ужин с друзьями.' },
    ],
  },
  {
    name: 'Егор',
    age: 24,
    role: 'Бариста',
    bio: 'Утром варю фильтр, вечером слушаю инди и хожу на открытые микрофоны. Буду рад компании.',
    tags: ['Кофе', 'Инди', 'Стендап', 'Скейт'],
    prompts: [
      { q: 'Лучшее место в Томске', a: 'Кофейня, где помнят мой заказ и не спрашивают про планы.' },
      { q: 'Мой трек на повторе', a: 'Что-то из инди, чтобы не думать по дороге.' },
    ],
  },
  {
    name: 'Рита',
    age: 20,
    role: 'Иллюстратор',
    bio: 'Рисую стикеры, обожаю ночные маркеты и атмосферное кино. Пиши, если тоже идёшь сегодня.',
    tags: ['Скетчи', 'Кино', 'Маркет', 'Музыка'],
    prompts: [
      { q: 'Что взять на встречу', a: 'Маркер. Буду рисовать тебя на салфетке.' },
      { q: 'Идеальный вечер — это…', a: 'Маркет, где ничего не купила, но познакомилась с людьми.' },
    ],
  },
  {
    name: 'Даня',
    age: 23,
    role: 'Продакт-аналитик',
    bio: 'Выбираюсь развеяться после спринтов. За живое общение вместо бесконечных свайпов.',
    tags: ['Продукт', 'Вело', 'Квизы', 'Путешествия'],
    prompts: [
      { q: 'Без чего не выхожу из дома', a: 'Без плана Б. Но с планом А обычно веселее.' },
      { q: 'Идеальная встреча', a: 'Пойматься на одном событии и обсудить его за кофе.' },
    ],
  },
  {
    name: 'Соня',
    age: 22,
    role: 'Фотограф',
    bio: 'Снимаю людей на плёнку и на цифру. Люблю длинные прогулки по набережной и короткие разговоры.',
    tags: ['Фото', 'Плёнка', 'Прогулки', 'Кофе'],
    prompts: [
      { q: 'Идеальное первое свидание', a: 'Прогулка без маршрута и камера в кармане.' },
      { q: 'Мой красный флаг', a: 'Прошу переснять кадр ещё двадцать раз.' },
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
  return `${(randInt(3, 34) / 10).toFixed(1).replace('.', ',')} км`
}

export function generateSessionData() {
  // Хакатон всегда среди 5 событий на карте + 4 случайных других ивента
  const others = shuffle(OTHER_EVENT_TEMPLATES).slice(0, 4)
  const chosenTemplates = shuffle([HACKATHON_EVENT, ...others])
  const crowdPool = shuffle(['high', 'high', 'medium', 'moderate', 'low'])

  const events = chosenTemplates.map((tpl, idx) => {
    const crowdLevel = tpl.isHackathon ? 'high' : crowdPool[idx]
    const style = CROWD_STYLES[crowdLevel]
    const attendeesCount = tpl.isHackathon
      ? randInt(1120, 1480)
      : crowdLevel === 'high'
        ? randInt(1050, 1850)
        : crowdLevel === 'medium'
          ? randInt(550, 950)
          : crowdLevel === 'moderate'
            ? randInt(280, 490)
            : randInt(110, 260)

    const dist = tpl.isHackathon ? '0,6' : (randInt(4, 29) / 10).toFixed(1).replace('.', ',')

    return {
      ...tpl,
      crowdLevel,
      crowdLabel: style.label,
      crowdBars: style.bars,
      gradient: tpl.isHackathon ? CROWD_STYLES.high.gradient : style.gradient,
      glow: tpl.isHackathon ? CROWD_STYLES.high.glow : style.glow,
      hexFill: tpl.isHackathon ? CROWD_STYLES.high.hexFill : style.hexFill,
      hexStroke: tpl.isHackathon ? CROWD_STYLES.high.hexStroke : style.hexStroke,
      attendeesCount,
      attendeesLabel: formatCountLabel(attendeesCount),
      distance: `${dist} км`,
      friendsCount: randInt(3, 14),
      datingCount: randInt(22, 46),
      friendsAvatars: shuffle(['А', 'К', 'М', 'Д', 'С', 'Л']).slice(0, 3),
    }
  })

  const friends = shuffle(FRIEND_TEMPLATES).map((tpl, idx) => {
    const goesToEvent = idx % 2 === 0
    const event = goesToEvent ? pick(events) : null
    const dist = formatDistance()
    const batteryLevel = randInt(15, 96)
    const status = pick(FRIEND_STATUSES)
    const gradient = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length]
    const online = event ? Math.random() > 0.15 : status.online

    return {
      id: `fr-${idx + 1}`,
      name: tpl.name,
      shortName: tpl.shortName,
      initial: tpl.initial,
      gradient,
      mapBadge: event ? `${randInt(3, 18)} мин` : status.pill,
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

  const regularDating = shuffle(DATING_TEMPLATES).map((tpl, idx) => {
    const nonHackEvents = events.filter((e) => !e.isHackathon)
    const event = pick(nonHackEvents.length ? nonHackEvents : events)
    const dist = (randInt(3, 25) / 10).toFixed(1).replace('.', ',')
    const gradient = AVATAR_GRADIENTS[(idx + 2) % AVATAR_GRADIENTS.length]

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

  // Жданова Анна и Александр Красных всегда привязаны к Хакатону
  const datingProfiles = [...JURY_PARTICIPANTS, ...regularDating]

  return { events, friends, datingProfiles }
}
