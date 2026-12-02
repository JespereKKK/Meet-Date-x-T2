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
  'linear-gradient(135deg, #00E5C0 0%, #0066FF 100%)',
  'linear-gradient(135deg, #FF6B6B 0%, #FF2E93 100%)',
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
    vibe: 'Танцы до первого трамвая',
    description:
      'Пять часов техно в бывшем цехе: два танцпола, свет, дым и бар до последнего гостя. Дресс-код свободный, главное — удобная обувь.',
    dressCode: 'Что угодно, кроме пуховика',
    price: 'Вход 400 ₽',
    venueNote: 'Вход со двора, код на двери',
    tags: ['техно', 'танцы', 'ночь'],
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
    place: 'Крыша Дом-2',
    time: 'Сегодня, 21:30',
    carouselTime: 'СЕГОДНЯ · 21:30',
    ageLimit: '16+',
    iconType: 'film',
    vibe: 'Пледы, чай, тишина',
    description:
      'Смотрим культовое кино на крыше под открытым небом. После показа — короткое обсуждение для тех, кто не хочет расходиться.',
    dressCode: 'Тепло: на крыше ветрено',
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
    place: 'Причал 4',
    time: 'Сегодня, 20:00',
    carouselTime: 'СЕГОДНЯ · 20:00',
    ageLimit: '14+',
    iconType: 'sparkles',
    vibe: 'Тихий вечер у воды',
    description:
      'Гитары, инди и горячий чай на набережной. Можно сидеть на пледе и молчать — здесь за это не осудят.',
    dressCode: 'Тёплый свитер',
    price: 'Донейшн',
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
    id: 'ev-battle',
    shortTitle: 'Баттл',
    title: 'Стендап-баттл в Штабе',
    heroTop: 'СТЕНДАП',
    heroBottom: 'БАТТЛ',
    lineup: '8 КОМИКОВ · 3 РАУНДА · ГОЛОСУЕТ ЗАЛ',
    place: 'Клуб Штаб',
    time: 'Сегодня, 21:00',
    carouselTime: 'СЕГОДНЯ · 21:00',
    ageLimit: '18+',
    iconType: 'mic',
    vibe: 'Жёстко, но смешно',
    description:
      'Восемь комиков, три раунда и зал, который решает, кто прошёл дальше. Без пощады, но с уважением.',
    dressCode: 'Свободно',
    price: 'Вход 500 ₽',
    venueNote: 'Танцпол, стульев мало',
    tags: ['стендап', 'баттл', 'клуб'],
  },
  {
    id: 'ev-quiz',
    shortTitle: 'Квиз',
    title: 'Квиз про кино в Баре Кино',
    heroTop: 'КИНО',
    heroBottom: 'КВИЗ',
    lineup: '6 РАУНДОВ · КОМАНДЫ ДО 6 · ПРИЗЫ',
    place: 'Бар Кино',
    time: 'Сегодня, 19:30',
    carouselTime: 'СЕГОДНЯ · 19:30',
    ageLimit: '16+',
    iconType: 'film',
    vibe: 'Проверить, кто тут киноман',
    description:
      'Шесть раундов про кино: от классики до мемов. Собирайте команду до шести человек — или приходите, вас посадят к кому-нибудь.',
    dressCode: 'Свободно',
    price: '300 ₽ с команды',
    venueNote: 'Собирайте команду заранее',
    tags: ['квиз', 'кино', 'команда'],
  },
  {
    id: 'ev-sunrise',
    shortTitle: 'Рассвет',
    title: 'Рассветный джем на Томи',
    heroTop: 'РАССВЕТ',
    heroBottom: 'ДЖЕМ',
    lineup: 'ЭМБИЕНТ · ЧАЙ · ВСТРЕЧАЕМ СОЛНЦЕ',
    place: 'Набережная Томи',
    time: 'Завтра, 05:30',
    carouselTime: 'ЗАВТРА · 05:30',
    ageLimit: '18+',
    iconType: 'music',
    vibe: 'Встретить рассвет не в кровати',
    description:
      'Эмбиент-сет, чай из термоса и рассвет над Томью. Для тех, кто не спал или наоборот проснулся ради этого.',
    dressCode: 'Тёпло и удобно',
    price: 'Бесплатно',
    venueNote: 'Сбор у камня на набережной',
    tags: ['рассвет', 'эмбиент', 'река'],
  },
]

const FRIEND_TEMPLATES = [
  {
    name: 'Аня Смирнова',
    shortName: 'Аня',
    initial: 'А',
    bio: 'Снимает плёнку, таскает всех на маркеты и всегда знает, где лучший кофе в городе.',
    interests: ['плёнка', 'маркеты', 'кофе'],
  },
  {
    name: 'Дима Волков',
    shortName: 'Дима',
    initial: 'Д',
    bio: 'Живёт на техно, знает все бары Томска и умеет находить хороший звук даже в подвале.',
    interests: ['техно', 'бары', 'ночь'],
  },
  {
    name: 'Катя Орлова',
    shortName: 'Катя',
    initial: 'К',
    bio: 'Архитектор, любит крыши, тихие дворы и разговоры о том, как сделать город удобнее.',
    interests: ['архитектура', 'крыши', 'вино'],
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
    bio: 'Учится на дизайне, ищет компанию на кино и всегда готова обсудить финал.',
    interests: ['кино', 'дизайн', 'йога'],
  },
  {
    name: 'Никита Громов',
    shortName: 'Никита',
    initial: 'Н',
    bio: 'Разработчик, выбирается из дома на джемы и иногда приносит на встречу свой синтезатор.',
    interests: ['IT', 'музыка', 'вело'],
  },
  {
    name: 'Оля Титова',
    shortName: 'Оля',
    initial: 'О',
    bio: 'SMM, знает все события города и умеет собрать компанию на что угодно за час.',
    interests: ['ивенты', 'танцы', 'книги'],
  },
  {
    name: 'Влад Соколов',
    shortName: 'Влад',
    initial: 'В',
    bio: 'Саунд-дизайнер, любит синты и ночные прогулки. Всегда с наушниками и термосом.',
    interests: ['синты', 'электроника', 'ночь'],
  },
  {
    name: 'Рита Морозова',
    shortName: 'Рита',
    initial: 'Р',
    bio: 'Иллюстратор, рисует стикеры и ходит на маркеты за вдохновением и странными брошками.',
    interests: ['скетчи', 'маркеты', 'аниме'],
  },
  {
    name: 'Егор Лебедев',
    shortName: 'Егор',
    initial: 'Е',
    bio: 'Бариста, играет в квизы и слушает инди. Считает, что идеальный вечер — это музыка и разговор.',
    interests: ['кофе', 'инди', 'квизы'],
  },
  {
    name: 'Даня Крылов',
    shortName: 'Даня',
    initial: 'Д',
    bio: 'Аналитик, любит вело и путешествия. Может собрать маршрут на выходные за пять минут.',
    interests: ['вело', 'квизы', 'путешествия'],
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
    loc: 'В пути на встречу',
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
    loc: 'В кампусе · учится',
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
    loc: 'На работе · до 20:00',
    note: 'Закрывает задачи, вечером свободен.',
    online: true,
  },
]

const DATING_TEMPLATES = [
  {
    name: 'Маша',
    age: 24,
    role: 'Дизайнер',
    bio: 'Люблю техно, кино на языке оригинала и утренние пробежки по набережной. Ищу компанию на концерты.',
    tags: ['Техно', 'Кино', 'Бег', 'Дизайн'],
    prompts: [
      { q: 'Идеальный вечер — это…', a: 'Сначала шумный концерт, потом тихая шаверма на набережной.' },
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
      { q: 'Лучшее место в Томске', a: 'Крыша, куда мы однажды залезли без спроса.' },
      { q: 'Что взять на встречу', a: 'Плёнку, если у тебя есть. Если нет — просто себя.' },
    ],
  },
  {
    name: 'Никита',
    age: 23,
    role: 'Разработчик',
    bio: 'После работы выбираюсь на стендап или джемы. Не люблю долгие переписки — проще увидеться на месте.',
    tags: ['Стендап', 'IT', 'Музыка', 'Настолки'],
    prompts: [
      { q: 'Самый неловкий момент на свидании', a: 'Когда оба достали телефон, чтобы проверить, кто же был прав.' },
      { q: 'Без чего не выхожу из дома', a: 'Без шутки, которую некому рассказать.' },
    ],
  },
  {
    name: 'Влад',
    age: 25,
    role: 'Саунд-дизайнер',
    bio: 'Ищу того, с кем можно обсудить сет после концерта и пойти за ночной шавермой. Позитивный и без пафоса.',
    tags: ['Электроника', 'Синты', 'Кино', 'Ночь'],
    prompts: [
      { q: 'Мой красный флаг', a: 'Начинаю рассказывать про синты, когда нервничаю.' },
      { q: 'Идеальное первое свидание', a: 'Пластиночный магазин, кофе и спорить, какой альбом лучше.' },
    ],
  },
  {
    name: 'Оля',
    age: 22,
    role: 'SMM и ивенты',
    bio: 'Знаю все секретные крыши города. Открыта к новым знакомствам перед сегодняшней тусовкой.',
    tags: ['Ивенты', 'Йога', 'Танцы', 'Книги'],
    prompts: [
      { q: 'Что я говорю, когда нервничаю', a: '«А вы были на этом событии?» — дальше обычно само идёт.' },
      { q: 'Идеальный вечер — это…', a: 'Танцы до трёх, а утром — йога и смеяться над собой.' },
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
      { q: 'Идеальный вечер — это…', a: 'Маркет, где ничего не купила, но познакомилась с тремя людьми.' },
    ],
  },
  {
    name: 'Даня',
    age: 23,
    role: 'Продакт-аналитик',
    bio: 'Выбираюсь развеяться после спринтов. За живое общение вместо бесконечных свайпов.',
    tags: ['Техно', 'Вело', 'Квизы', 'Путешествия'],
    prompts: [
      { q: 'Без чего не выхожу из дома', a: 'Без плана Б. Но с планом А обычно веселее.' },
      { q: 'Самый неловкий момент на свидании', a: 'Когда оба поняли, что пришли не в тот бар.' },
    ],
  },
  {
    name: 'Соня',
    age: 22,
    role: 'Фотограф',
    bio: 'Снимаю людей на плёнку и на цифру. Люблю длинные прогулки и короткие разговоры.',
    tags: ['Фото', 'Плёнка', 'Прогулки', 'Кофе'],
    prompts: [
      { q: 'Идеальное первое свидание', a: 'Прогулка без маршрута и камера в кармане.' },
      { q: 'Мой красный флаг', a: 'Прошу переснять кадр ещё двадцать раз.' },
    ],
  },
  {
    name: 'Артём',
    age: 25,
    role: 'Инженер',
    bio: 'Собираю велосипед, хожу на квизы и иногда играю на гитаре. Ценю людей, которые не боятся молчать.',
    tags: ['Вело', 'Квизы', 'Гитара', 'Походы'],
    prompts: [
      { q: 'Что я говорю, когда нервничаю', a: 'Начинаю объяснять, как работает подвеска велосипеда.' },
      { q: 'Лучшее место в Томске', a: 'Любая точка, где видно воду.' },
    ],
  },
  {
    name: 'Полина',
    age: 21,
    role: 'Журналистка',
    bio: 'Пишу про город и людей. Люблю стендап, книжные и разговоры до утра.',
    tags: ['Тексты', 'Стендап', 'Книги', 'Кино'],
    prompts: [
      { q: 'Идеальный вечер — это…', a: 'Стендап, где смеёшься так, что потом болит лицо.' },
      { q: 'Без чего не выхожу из дома', a: 'Без блокнота. Вдруг случится что-то, о чём надо написать.' },
    ],
  },
  {
    name: 'Марк',
    age: 24,
    role: 'Продюсер',
    bio: 'Делаю события и хожу на чужие. Люблю музыку, людей и когда всё идёт не по сценарию.',
    tags: ['Музыка', 'События', 'Ночь', 'Бар'],
    prompts: [
      { q: 'Мой трек на повторе', a: 'Что-то, под что хочется идти по городу пешком.' },
      { q: 'Идеальное первое свидание', a: 'Прийти на событие и уйти с него вдвоём раньше всех.' },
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
  const crowdPool = shuffle(['high', 'high', 'medium', 'moderate', 'low'])
  const shuffledEvents = shuffle(EVENT_TEMPLATES).slice(0, 5)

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
      friendsAvatars: shuffle(['А', 'К', 'М', 'Д', 'С', 'Л', 'Н', 'О']).slice(0, 3),
    }
  })

  const friends = shuffle(FRIEND_TEMPLATES)
    .slice(0, 8)
    .map((tpl, idx) => {
      const goesToEvent = idx % 2 === 0
      const event = goesToEvent ? pick(events) : null
      const dist = formatDistance()
      const batteryLevel = randInt(12, 96)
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
        eventTime: event ? pick(['Сейчас · до 03:00', 'Сейчас · до 02:00', 'Уже там · до конца']) : null,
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

  const datingProfiles = shuffle(DATING_TEMPLATES)
    .slice(0, 10)
    .map((tpl, idx) => {
      const event = pick(events)
      const dist = (randInt(3, 25) / 10).toFixed(1).replace('.', ',')
      const gradient = AVATAR_GRADIENTS[(idx + 2) % AVATAR_GRADIENTS.length]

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
        arrivalTime: `будет к ${pick(['21:30', '22:00', '22:30', '23:00', '23:30'])}`,
        bio: tpl.bio,
        tags: tpl.tags,
        prompts: tpl.prompts,
        matchScore: randInt(78, 98),
        lastActive: pick(['была 5 мин назад', 'был 12 мин назад', 'онлайн', 'была час назад']),
        sharedEvents: randInt(1, 5),
        sharedFriends: randInt(0, 4),
        phone: `+7 9•• •••-${randInt(10, 99)}-${randInt(10, 99)}`,
      }
    })

  return { events, friends, datingProfiles }
}
