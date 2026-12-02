import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  Film,
  Flame,
  Ghost,
  Gift,
  Heart,
  MessageSquare,
  Mic,
  Music,
  Phone,
  Search,
  ShoppingBag,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import { TabBar } from '../components/TabBar'
import { T2Logo } from '../components/T2Logo'

const HEX_RADIUS = 44
const SQRT3 = Math.sqrt(3)

function buildHexPoints(cx, cy, r) {
  const pts = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30)
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

function pickSpacedCells(safeCells, count, minDistance, seedOffset = 0) {
  if (!safeCells.length) return []
  const pool = [...safeCells]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(((Math.sin(i * 17.3 + seedOffset * 31.7) + 1) / 2) * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  const chosen = []
  for (const cell of pool) {
    if (chosen.length >= count) break
    const ok = chosen.every((c) => Math.hypot(c.cx - cell.cx, c.cy - cell.cy) >= minDistance)
    if (ok) chosen.push(cell)
  }

  if (chosen.length < count) {
    for (const cell of pool) {
      if (chosen.length >= count) break
      if (!chosen.some((c) => c.key === cell.key)) chosen.push(cell)
    }
  }
  return chosen
}

function EventIcon({ type, className = 'w-5 h-5 text-white' }) {
  switch (type) {
    case 'trophy':
      return <Trophy className={className} />
    case 'music':
      return <Music className={className} />
    case 'mic':
      return <Mic className={className} />
    case 'bag':
      return <ShoppingBag className={className} />
    case 'film':
      return <Film className={className} />
    default:
      return <Sparkles className={className} />
  }
}

export default function MapWorkspace({
  mode, // 'afisha' | 'friends' | 'dating'
  events,
  friends,
  datingProfiles,
  activeDatingEventId,
  layoutSeed,
  joinedEventIds = [],
  ghostMode = false,
  onToggleGhostMode,
  onShuffleSession,
  onSelectTab,
  onSelectEvent,
  onSelectFriend,
  onSelectPerson,
  onQuickLikePerson,
  onQuickGiftPerson,
  onCallFriend,
  onChatFriend,
  onClearDatingFilter,
  onShowToast,
}) {
  const containerRef = useRef(null)
  const [size, setSize] = useState({ width: 390, height: 844 })

  // Состояния фильтров и поиска
  const [eventQuery, setEventQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [hotOnly, setHotOnly] = useState(false)
  const [eventFilter, setEventFilter] = useState('all') // 'all' | 'hackathon' | 'free'

  const [friendQuery, setFriendQuery] = useState('')
  const [friendsExpanded, setFriendsExpanded] = useState(false)

  const [datingFilter, setDatingFilter] = useState('all') // 'all' | 'jury' | 'young' | 'today'
  const [skippedIds, setSkippedIds] = useState([])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) })
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Единая сетка одинаковых сот
  const hexGrid = useMemo(() => {
    const { width, height } = size
    const hexW = SQRT3 * HEX_RADIUS
    const dy = 1.5 * HEX_RADIUS
    const cols = Math.ceil(width / hexW) + 2
    const rows = Math.ceil(height / dy) + 2

    const cells = []
    for (let row = -1; row < rows; row++) {
      for (let col = -1; col < cols; col++) {
        const cx = col * hexW + (Math.abs(row) % 2 === 1 ? hexW / 2 : 0)
        const cy = row * dy
        cells.push({
          key: `${col}:${row}`,
          col,
          row,
          cx,
          cy,
          points: buildHexPoints(cx, cy, HEX_RADIUS - 0.5),
        })
      }
    }
    return { cells, hexW, width, height }
  }, [size])

  const { safeTop, safeBottom } = useMemo(() => {
    if (mode === 'friends') {
      return { safeTop: 158, safeBottom: friendsExpanded ? 415 : 345 }
    }
    if (mode === 'dating') {
      return { safeTop: 215, safeBottom: 318 }
    }
    return { safeTop: showFilters ? 215 : 188, safeBottom: 268 }
  }, [mode, showFilters, friendsExpanded])

  const safeCells = useMemo(() => {
    const { cells, width, height } = hexGrid
    return cells.filter(
      (c) => c.cx >= 48 && c.cx <= width - 48 && c.cy >= safeTop && c.cy <= height - safeBottom,
    )
  }, [hexGrid, safeTop, safeBottom])

  // Фильтрация событий
  const visibleEvents = useMemo(() => {
    return events.filter((ev) => {
      if (hotOnly && ev.crowdLevel !== 'high' && ev.crowdLevel !== 'medium') return false
      if (eventFilter === 'hackathon' && !ev.isHackathon) return false
      if (eventFilter === 'free' && !ev.price?.toLowerCase().includes('бесплат')) return false
      if (eventQuery.trim()) {
        const q = eventQuery.trim().toLowerCase()
        const hay = `${ev.title} ${ev.shortTitle} ${ev.place} ${ev.address || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [events, hotOnly, eventFilter, eventQuery])

  // Размещение событий в центрах сот
  const placedEvents = useMemo(() => {
    const chosen = pickSpacedCells(
      safeCells,
      visibleEvents.length,
      hexGrid.hexW * 1.25,
      layoutSeed + 1,
    )
    return visibleEvents.map((ev, idx) => ({
      event: ev,
      cell: chosen[idx] || safeCells[idx % Math.max(1, safeCells.length)],
    }))
  }, [visibleEvents, safeCells, hexGrid.hexW, layoutSeed])

  // Фильтрация друзей
  const visibleFriends = useMemo(() => {
    if (!friendQuery.trim()) return friends
    const q = friendQuery.trim().toLowerCase()
    return friends.filter((f) => `${f.name} ${f.locationText}`.toLowerCase().includes(q))
  }, [friends, friendQuery])

  const placedFriends = useMemo(() => {
    const mapSubset = visibleFriends.slice(0, 6)
    const chosen = pickSpacedCells(
      safeCells,
      mapSubset.length,
      hexGrid.hexW * 1.15,
      layoutSeed + 7,
    )
    return mapSubset.map((fr, idx) => ({
      friend: fr,
      cell: chosen[idx] || safeCells[idx % Math.max(1, safeCells.length)],
    }))
  }, [visibleFriends, safeCells, hexGrid.hexW, layoutSeed])

  // Знакомства и участники события (для Хакатона обязательно включаем жюри!)
  const activeEventForDating = useMemo(() => {
    if (activeDatingEventId) {
      return events.find((e) => e.id === activeDatingEventId) || events[0]
    }
    return events.find((e) => e.isHackathon) || events[0]
  }, [events, activeDatingEventId])

  const datingList = useMemo(() => {
    let pool = datingProfiles
    if (activeEventForDating?.isHackathon) {
      const jury = pool.filter((p) => p.isJury)
      const others = pool.filter((p) => !p.isJury).slice(0, 4)
      pool = [...jury, ...others].map((p) => ({
        ...p,
        eventId: activeEventForDating.id,
        eventTitle: activeEventForDating.shortTitle,
        eventFullTitle: activeEventForDating.title,
        eventPlace: activeEventForDating.place,
        eventTime: activeEventForDating.time.toLowerCase(),
      }))
    } else if (activeDatingEventId && activeEventForDating) {
      pool = pool
        .filter((p) => !p.isJury)
        .slice(0, 6)
        .map((p) => ({
          ...p,
          eventId: activeEventForDating.id,
          eventTitle: activeEventForDating.shortTitle,
          eventFullTitle: activeEventForDating.title,
          eventPlace: activeEventForDating.place,
          eventTime: activeEventForDating.time.toLowerCase(),
        }))
    } else {
      pool = pool.slice(0, 7)
    }

    if (datingFilter === 'jury') {
      pool = pool.filter((p) => p.isJury)
    } else if (datingFilter === 'young') {
      pool = pool.filter((p) => p.isJury || (typeof p.age === 'number' && p.age <= 24))
    } else if (datingFilter === 'today') {
      pool = pool.filter((p) => p.eventTime?.includes('сегодня'))
    }

    const activePool = pool.filter((p) => !skippedIds.includes(p.id))
    return activePool.length ? activePool : pool
  }, [datingProfiles, activeDatingEventId, activeEventForDating, datingFilter, skippedIds])

  const placedDating = useMemo(() => {
    const chosen = pickSpacedCells(
      safeCells,
      datingList.length,
      hexGrid.hexW * 1.05,
      layoutSeed + 19,
    )
    return datingList.map((person, idx) => ({
      person,
      cell: chosen[idx] || safeCells[idx % Math.max(1, safeCells.length)],
    }))
  }, [datingList, safeCells, hexGrid.hexW, layoutSeed])

  const featuredPerson = placedDating[0]?.person || datingList[0] || datingProfiles[0]

  // Подсветка активных сот
  const activeHexMap = useMemo(() => {
    const map = new Map()
    if (mode === 'afisha') {
      for (const item of placedEvents) {
        if (item.cell)
          map.set(item.cell.key, {
            kind: 'event',
            crowdLevel: item.event.crowdLevel,
            item: item.event,
          })
      }
    } else if (mode === 'friends') {
      for (const item of placedFriends) {
        if (item.cell) map.set(item.cell.key, { kind: 'friend', item: item.friend })
      }
    } else if (mode === 'dating') {
      for (const item of placedDating) {
        if (item.cell) map.set(item.cell.key, { kind: 'dating', item: item.person })
      }
    }
    return map
  }, [mode, placedEvents, placedFriends, placedDating])

  const mePosition = useMemo(() => {
    return { x: size.width * 0.44, y: Math.min(size.height * 0.49, size.height - 295) }
  }, [size])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-[#0C0D11] text-white overflow-hidden select-none"
    >
      {/* Слой 1: Читаемая укрупнённая карта Томска (кварталы, проспекты, река Томь, парки, улицы) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="390" height="844" fill="#0D0F14" />

        {/* Река Томь (слева-снизу диагональной дугой с набережной) */}
        <path
          d="M-55 370 C 18 355, 58 415, 78 510 C 98 610, 62 720, -35 860"
          stroke="#0D2745"
          strokeWidth="92"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-55 370 C 18 355, 58 415, 78 510 C 98 610, 62 720, -35 860"
          stroke="#153B66"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.55"
        />
        <path
          d="M-10 395 C 46 392, 86 440, 102 522 C 118 610, 88 710, 10 855"
          stroke="#274E7D"
          strokeWidth="2.5"
          fill="none"
          opacity="0.6"
        />

        {/* Крупные парки (Университетская роща, Городской сад, Лагерный сад) */}
        <g>
          <rect
            x="230"
            y="110"
            width="126"
            height="104"
            rx="22"
            fill="#112A1C"
            stroke="#1F4D33"
            strokeWidth="1.5"
          />
          <rect
            x="16"
            y="148"
            width="92"
            height="86"
            rx="18"
            fill="#112A1C"
            stroke="#1F4D33"
            strokeWidth="1.5"
          />
          <rect
            x="196"
            y="538"
            width="148"
            height="112"
            rx="24"
            fill="#112A1C"
            stroke="#1F4D33"
            strokeWidth="1.5"
          />
          {/* Кроны деревьев в парках */}
          <circle cx="265" cy="148" r="14" fill="#173826" />
          <circle cx="305" cy="166" r="18" fill="#173826" />
          <circle cx="282" cy="188" r="11" fill="#173826" />
          <circle cx="242" cy="586" r="18" fill="#173826" />
          <circle cx="294" cy="602" r="22" fill="#173826" />
          <circle cx="262" cy="624" r="13" fill="#173826" />
        </g>

        {/* Городские кварталы и корпуса (укрупнённая застройка, сразу видно структуру города) */}
        <g fill="#171A23" stroke="#252938" strokeWidth="1.2">
          {/* Кварталы центра */}
          <rect x="122" y="88" width="84" height="54" rx="8" />
          <rect x="124" y="164" width="82" height="68" rx="8" />
          <rect x="228" y="232" width="68" height="54" rx="8" />
          <rect x="308" y="232" width="64" height="54" rx="8" />
          {/* Кварталы вокруг ТПУ / ул. Усова / пр. Кирова */}
          <rect x="124" y="266" width="82" height="62" rx="8" />
          <rect x="124" y="348" width="82" height="72" rx="8" />
          <rect x="228" y="308" width="76" height="66" rx="8" />
          <rect x="316" y="308" width="58" height="66" rx="8" />
          {/* Бизнес-школа ТПУ / Корпус 7 — заметный силуэт здания */}
          <rect x="228" y="394" width="88" height="64" rx="10" fill="#1C202E" stroke="#343B52" />
          <rect x="328" y="394" width="46" height="64" rx="8" />
          <rect x="126" y="446" width="80" height="64" rx="8" />
          <rect x="116" y="544" width="66" height="62" rx="8" />
          <rect x="92" y="630" width="88" height="68" rx="8" />
        </g>

        {/* Второстепенные улицы */}
        <g stroke="#222634" strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M-20 150 L 420 140" />
          <path d="M-20 248 L 420 242" />
          <path d="M-20 472 L 420 468" />
          <path d="M-20 676 L 420 666" />
          <path d="M98 -20 L 98 380" />
          <path d="M304 -20 L 316 880" />
        </g>

        {/* Главные проспекты и мост через реку */}
        <g stroke="#2F3446" strokeWidth="18" strokeLinecap="round" fill="none">
          {/* пр. Ленина */}
          <path d="M214 -20 L 210 880" />
          {/* пр. Кирова + мост */}
          <path d="M-30 336 L 420 326" />
          {/* ул. Усова */}
          <path d="M110 526 L 420 518" />
        </g>

        {/* Осевая разметка главных проспектов для чёткого считывания дорог */}
        <g
          stroke="#464E68"
          strokeWidth="1.6"
          strokeDasharray="6 8"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        >
          <path d="M214 -20 L 210 880" />
          <path d="M-30 336 L 420 326" />
          <path d="M110 526 L 420 518" />
        </g>

        {/* Площадь Новособорная / Кольцо на пересечении проспектов */}
        <circle cx="213" cy="331" r="24" fill="#171A23" stroke="#2F3446" strokeWidth="10" />
        <circle cx="213" cy="331" r="10" fill="#112A1C" stroke="#2A5E41" strokeWidth="1.5" />

        {/* Подписи улиц и районов Томска */}
        <g
          fill="rgba(255, 255, 255, 0.34)"
          fontFamily="Onest, sans-serif"
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          <text x="214" y="218" transform="rotate(-90 214 218)">
            ПР. ЛЕНИНА
          </text>
          <text x="128" y="339">ПР. КИРОВА</text>
          <text x="234" y="521">УЛ. УСОВА · ТПУ</text>
          <text x="24" y="545" transform="rotate(-76 24 545)" fill="rgba(110, 180, 255, 0.45)">
            Р. ТОМЬ
          </text>
          <text x="248" y="132" fontSize="8" fill="rgba(167, 252, 0, 0.36)">
            ГОРСАД
          </text>
          <text x="216" y="564" fontSize="8" fill="rgba(167, 252, 0, 0.36)">
            РОЩА ТПУ
          </text>
        </g>
      </svg>

      {/* Слой 2: Градиентное свечение под событиями / знакомствами */}
      {mode === 'afisha' &&
        placedEvents.map(({ event, cell }) =>
          cell ? (
            <div
              key={`glow-${event.id}`}
              className="absolute rounded-full blur-2xl pointer-events-none transition-all duration-500"
              style={{
                left: cell.cx,
                top: cell.cy,
                width: event.crowdLevel === 'high' ? 175 : event.crowdLevel === 'medium' ? 140 : 115,
                height: event.crowdLevel === 'high' ? 175 : event.crowdLevel === 'medium' ? 140 : 115,
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, ${event.glow} 0%, transparent 72%)`,
              }}
            />
          ) : null,
        )}

      {mode === 'dating' && (
        <div
          className="absolute rounded-[32px] border border-dashed border-white/25 pointer-events-none"
          style={{
            top: 138,
            bottom: 268,
            left: '6%',
            right: '6%',
            background:
              'radial-gradient(circle at 50% 50%, rgba(255, 52, 149, 0.22) 0%, rgba(167, 252, 0, 0.08) 55%, transparent 80%)',
          }}
        >
          {activeEventForDating && (
            <div className="inline-flex items-center gap-1.5 m-3 px-3 py-1 rounded-full bg-black/85 border border-[#2A2A30] text-[10px]">
              <span className="font-display font-bold uppercase text-white">
                {activeEventForDating.place}
              </span>
              <span className="text-[#8E8E96]">
                {activeEventForDating.shortTitle} · {activeEventForDating.attendeesCount} чел.
              </span>
            </div>
          )}
        </div>
      )}

      {/* Слой 3: Чистая единая сетка одинаковых сот (БЕЗ иконок вышек) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        width={hexGrid.width}
        height={hexGrid.height}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hex-grad-high" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FF3495" stopOpacity="0.54" />
            <stop offset="65%" stopColor="#6A1BFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6A1BFF" stopOpacity="0.08" />
          </radialGradient>
          <radialGradient id="hex-grad-medium" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.5" />
            <stop offset="65%" stopColor="#FF3495" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#FF3495" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="hex-grad-moderate" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#00BFFF" stopOpacity="0.46" />
            <stop offset="65%" stopColor="#1B2BFF" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#1B2BFF" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="hex-grad-low" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#A7FC00" stopOpacity="0.42" />
            <stop offset="65%" stopColor="#00A37A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00A37A" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="hex-grad-person" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF3495" stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {hexGrid.cells.map((cell) => {
          const active = activeHexMap.get(cell.key)
          let fill = 'rgba(255, 255, 255, 0.01)'
          let stroke = 'rgba(255, 255, 255, 0.12)'
          let strokeWidth = 0.95

          if (active?.kind === 'event') {
            fill = `url(#hex-grad-${active.crowdLevel})`
            stroke = active.item.hexStroke
            strokeWidth = 1.8
          } else if (active?.kind === 'friend') {
            fill = 'url(#hex-grad-person)'
            stroke = 'rgba(0, 191, 255, 0.5)'
            strokeWidth = 1.35
          } else if (active?.kind === 'dating') {
            fill = 'url(#hex-grad-person)'
            stroke = active.item.isJury ? 'rgba(167, 252, 0, 0.7)' : 'rgba(255, 52, 149, 0.5)'
            strokeWidth = active.item.isJury ? 1.6 : 1.35
          }

          return (
            <polygon
              key={cell.key}
              points={cell.points}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
            />
          )
        })}
      </svg>

      {/* Синяя точка текущего пользователя (скрывается при Режиме призрака) */}
      {!ghostMode && (
        <div
          className="absolute pointer-events-none z-10"
          style={{
            left: mePosition.x,
            top: mePosition.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="w-14 h-14 rounded-full bg-[#00BFFF]/20 flex items-center justify-center animate-pulse-soft">
            <div className="w-4 h-4 rounded-full bg-[#00BFFF] border-2 border-white shadow-lg" />
          </div>
        </div>
      )}

      {/* Слой 4: Пины внутри центров сот */}
      {/* РЕЖИМ 02: События в сотах */}
      {mode === 'afisha' &&
        placedEvents.map(({ event, cell }) => {
          if (!cell) return null
          const isJoined = joinedEventIds.includes(event.id)
          return (
            <button
              key={event.id}
              type="button"
              onClick={() => onSelectEvent(event)}
              className="absolute z-20 flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
              style={{
                left: cell.cx,
                top: cell.cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <div
                  className={`relative w-12 h-12 rounded-[14px] border-2 shadow-xl flex items-center justify-center overflow-hidden ${
                    event.isHackathon ? 'border-[#A7FC00]' : 'border-white/95'
                  }`}
                  style={{ background: event.gradient }}
                >
                  <div className="absolute -right-2.5 -top-2.5 w-6 h-6 rounded-full bg-black" />
                  <EventIcon type={event.iconType} className="w-5 h-5 text-white relative z-10" />
                </div>
                {isJoined && (
                  <span className="absolute -left-1.5 -top-1.5 w-5 h-5 rounded-full bg-[#A7FC00] border-2 border-black flex items-center justify-center">
                    <Check className="w-3 h-3 text-black stroke-[3]" />
                  </span>
                )}
              </div>
              <span className="mt-1 px-2 py-0.5 rounded-full bg-black/90 border border-[#2A2A30] text-[10px] whitespace-nowrap shadow-md">
                <strong className="text-white font-semibold">{event.shortTitle}</strong>{' '}
                <span className="text-[#8E8E96]">{event.attendeesLabel}</span>
              </span>
            </button>
          )
        })}

      {/* РЕЖИМ 04: Друзья в сотах */}
      {mode === 'friends' &&
        placedFriends.map(({ friend, cell }) =>
          cell ? (
            <button
              key={friend.id}
              type="button"
              onClick={() => onSelectFriend(friend)}
              className="absolute z-20 flex flex-col items-center cursor-pointer active:scale-95 transition-transform"
              style={{
                left: cell.cx,
                top: cell.cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full border-2 border-white shadow-xl flex items-center justify-center font-display font-bold text-[17px]"
                style={{ background: friend.gradient }}
              >
                {friend.initial}
              </div>
              <span className="mt-1 px-2 py-0.5 rounded-full bg-black/90 border border-[#2A2A30] text-[10px] whitespace-nowrap shadow-md">
                <strong className="text-white font-semibold">{friend.shortName}</strong>{' '}
                <span className="text-[#8E8E96]">{friend.mapBadge}</span>
              </span>
            </button>
          ) : null,
        )}

      {/* РЕЖИМ 06: Знакомства и участники события (включая жюри с реальными фото) */}
      {mode === 'dating' &&
        placedDating.map(({ person, cell }, idx) => {
          if (!cell) return null
          const isMain = idx === 0
          return (
            <button
              key={person.id}
              type="button"
              onClick={() => onSelectPerson(person)}
              className="absolute z-20 flex flex-col items-center cursor-pointer active:scale-95 transition-transform"
              style={{
                left: cell.cx,
                top: cell.cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <div
                  className={`${
                    isMain || person.isJury ? 'w-14 h-14 text-[20px]' : 'w-11 h-11 text-[16px]'
                  } rounded-full border-2 ${
                    person.isJury ? 'border-[#A7FC00]' : 'border-white'
                  } shadow-xl flex items-center justify-center font-display font-extrabold overflow-hidden`}
                  style={{ background: person.gradient }}
                >
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    person.initial
                  )}
                </div>
                {!isMain && (
                  <span
                    className={`absolute -right-1 -bottom-1 w-5 h-5 rounded-full border-2 border-black flex items-center justify-center ${
                      person.isJury ? 'bg-[#A7FC00]' : 'bg-[#FF3495]'
                    }`}
                  >
                    {person.isJury ? (
                      <Trophy className="w-2.5 h-2.5 text-black" />
                    ) : (
                      <Heart className="w-2.5 h-2.5 text-white fill-white" />
                    )}
                  </span>
                )}
              </div>
              {(isMain || person.isJury) && (
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-black/90 border border-[#2A2A30] text-[10px] font-semibold whitespace-nowrap">
                  {person.shortName || person.name}
                  {person.isJury ? ' · Жюри' : `, ${person.age}`}
                </span>
              )}
            </button>
          )
        })}

      {/* Слой 5: Верхние интерактивные панели */}
      <div className="relative z-30 px-4 pt-3 pointer-events-none">
        {mode === 'afisha' && (
          <>
            <div className="h-12 rounded-full bg-[#141416]/95 backdrop-blur-md border border-[#2A2A30] px-3.5 flex items-center justify-between gap-2 mb-2.5 pointer-events-auto">
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#8E8E96] shrink-0" />
                <input
                  type="text"
                  value={eventQuery}
                  onChange={(e) => setEventQuery(e.target.value)}
                  placeholder="Куда пойти сегодня?"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-[#8E8E96] focus:outline-none"
                />
              </div>
              {eventQuery && (
                <button
                  type="button"
                  onClick={() => setEventQuery('')}
                  className="w-6 h-6 rounded-full bg-[#222227] flex items-center justify-center text-[#8E8E96] hover:text-white cursor-pointer shrink-0"
                  aria-label="Очистить поиск"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  showFilters || eventFilter !== 'all'
                    ? 'bg-[#FF3495] text-white'
                    : 'text-white/80 hover:bg-[#222227]'
                }`}
                aria-label="Фильтры событий"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {showFilters && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mb-2.5 pointer-events-auto">
                {[
                  { id: 'all', label: 'Все' },
                  { id: 'hackathon', label: 'Кейс-хакатон' },
                  { id: 'free', label: 'Бесплатно' },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setEventFilter(chip.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 cursor-pointer transition-all ${
                      eventFilter === chip.id
                        ? 'bg-white text-black'
                        : 'bg-[#141416]/95 border border-[#2A2A30] text-[#8E8E96] hover:text-white'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    onShuffleSession?.()
                    onShowToast?.('События на карте обновлены')
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#141416]/95 border border-[#2A2A30] text-[11px] font-semibold text-[#A7FC00] flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
                >
                  <Shuffle className="w-3 h-3" />
                  Перемешать
                </button>
              </div>
            )}

            <div className="flex items-start justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141416]/90 border border-[#2A2A30]">
                <span className="text-[11px] text-[#8E8E96]">Толпы</span>
                <span
                  className="w-12 h-1.5 rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #A7FC00 0%, #00BFFF 38%, #FF8A3D 70%, #FF3495 100%)',
                  }}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !hotOnly
                  setHotOnly(next)
                  onShowToast?.(next ? 'Показаны самые людные места' : 'Показаны все события')
                }}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95 ${
                  hotOnly
                    ? 'bg-[#FF3495] border-[#FF3495] text-white shadow-lg shadow-[#FF3495]/30'
                    : 'bg-[#141416]/95 border-[#2A2A30] text-[#A7FC00]'
                }`}
                aria-label="Только горячие события"
              >
                <Flame className="w-5 h-5" />
              </button>
            </div>
          </>
        )}

        {mode === 'friends' && (
          <>
            <div className="h-12 rounded-full bg-[#141416]/95 backdrop-blur-md border border-[#2A2A30] px-4 flex items-center justify-between gap-2 mb-2.5 pointer-events-auto">
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <Search className="w-4 h-4 text-[#8E8E96] shrink-0" />
                <input
                  type="text"
                  value={friendQuery}
                  onChange={(e) => setFriendQuery(e.target.value)}
                  placeholder="Найти друга"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-[#8E8E96] focus:outline-none"
                />
              </div>
              {friendQuery ? (
                <button
                  type="button"
                  onClick={() => setFriendQuery('')}
                  className="w-6 h-6 rounded-full bg-[#222227] flex items-center justify-center text-[#8E8E96] cursor-pointer"
                  aria-label="Очистить"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <span className="text-[11px] text-[#8E8E96]">{visibleFriends.length} рядом</span>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onToggleGhostMode}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95 ${
                  ghostMode
                    ? 'bg-[#FF3495] border-[#FF3495] text-white shadow-lg shadow-[#FF3495]/30'
                    : 'bg-[#141416]/95 border-[#2A2A30] text-white/85'
                }`}
                aria-label="Режим призрака"
                title="Режим призрака"
              >
                <Ghost className="w-5 h-5" />
              </button>
            </div>
          </>
        )}

        {mode === 'dating' && (
          <>
            <div className="h-12 rounded-full bg-[#141416]/95 backdrop-blur-md border border-[#2A2A30] pl-1.5 pr-4 flex items-center justify-between mb-2.5 pointer-events-auto">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    onClearDatingFilter()
                    onSelectTab('afisha')
                  }}
                  className="w-9 h-9 rounded-full bg-[#222227] flex items-center justify-center text-white cursor-pointer shrink-0"
                  aria-label="Назад на карту"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-[13px] font-medium truncate">
                  {activeEventForDating?.title || 'События рядом'}
                </span>
              </div>
              <span className="text-[12px] text-[#8E8E96] shrink-0 pl-2">
                {activeEventForDating?.datingCount || 34} открыты
              </span>
            </div>

            {/* Рабочие фильтры знакомств */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pointer-events-auto">
              {[
                { id: 'all', label: 'Все' },
                { id: 'jury', label: 'Жюри Т2' },
                { id: 'young', label: '18–24' },
                { id: 'today', label: 'Идут сегодня' },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => {
                    setDatingFilter(chip.id)
                    setSkippedIds([])
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold shrink-0 cursor-pointer transition-all ${
                    datingFilter === chip.id
                      ? 'bg-white text-black'
                      : 'bg-[#141416]/90 border border-[#2A2A30] text-white hover:border-white/40'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Слой 6: Нижние панели поверх карты + NavBar */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 pb-3 pt-2 bg-gradient-to-t from-black via-black/85 to-transparent">
        {/* Нижняя карусель событий в режиме Афиша */}
        {mode === 'afisha' && (
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 no-scrollbar">
            {visibleEvents.length === 0 ? (
              <button
                type="button"
                onClick={() => {
                  setEventQuery('')
                  setHotOnly(false)
                  setEventFilter('all')
                }}
                className="w-full rounded-[22px] bg-[#141416]/95 border border-[#2A2A30] p-4 text-center text-[13px] text-[#8E8E96] cursor-pointer"
              >
                События по фильтру не найдены · <span className="text-white">Сбросить</span>
              </button>
            ) : (
              visibleEvents.map((ev) => (
                <button
                  key={`carousel-${ev.id}`}
                  type="button"
                  onClick={() => onSelectEvent(ev)}
                  className={`snap-start shrink-0 w-[285px] rounded-[22px] bg-[#141416]/95 border p-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform cursor-pointer ${
                    ev.isHackathon ? 'border-[#A7FC00]/55' : 'border-[#2A2A30]'
                  }`}
                >
                  <div
                    className="w-24 h-24 rounded-2xl relative overflow-hidden shrink-0 flex items-center justify-center"
                    style={{ background: ev.gradient }}
                  >
                    <div className="absolute -right-4 -top-4 w-12 h-12 rounded-full bg-black" />
                    <EventIcon type={ev.iconType} className="w-7 h-7 text-white relative z-10" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold text-[#A7FC00] tracking-wider uppercase mb-1">
                      {ev.carouselTime}
                    </p>
                    <p className="font-display font-extrabold text-[12px] leading-tight uppercase line-clamp-2 mb-1">
                      {ev.carouselTitle || ev.title}
                    </p>
                    <p className="text-[11px] text-[#8E8E96] mb-2 truncate">
                      {ev.address ? `${ev.address}` : `${ev.distance} · ${ev.crowdLabel.toLowerCase()}`}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <div className="flex -space-x-1.5">
                        {ev.friendsAvatars.map((ch, i) => (
                          <span
                            key={i}
                            className="w-5 h-5 rounded-full border border-[#141416] flex items-center justify-center text-[9px] font-bold"
                            style={{
                              background:
                                i === 0
                                  ? 'linear-gradient(135deg,#FF3495,#6A1BFF)'
                                  : i === 1
                                    ? 'linear-gradient(135deg,#00BFFF,#1B2BFF)'
                                    : 'linear-gradient(135deg,#FF8A3D,#FF3495)',
                            }}
                          >
                            {ch}
                          </span>
                        ))}
                      </div>
                      <span className="text-[10px] text-[#8E8E96]">+{ev.friendsCount} друзей</span>
                    </div>
                  </div>
                </button>
              ))
            )}

            {/* Промо-карточка Т2 (теперь кликабельная — открывает Хакатон / бонус) */}
            <button
              type="button"
              onClick={() => {
                const hack = events.find((e) => e.isHackathon) || events[0]
                if (hack) {
                  onShowToast?.('Приходи на событие с картой — начислим +5 ГБ')
                  onSelectEvent(hack)
                }
              }}
              className="snap-start shrink-0 w-[210px] rounded-[22px] bg-[#141416]/95 border border-[#FF3495]/60 p-3.5 flex flex-col justify-between text-left cursor-pointer active:scale-[0.98] transition-transform"
            >
              <T2Logo className="w-9 h-6" />
              <div>
                <p className="font-display font-extrabold text-[12px] leading-tight uppercase mb-1">
                  Сходи на событие — +5 ГБ в подарок
                </p>
                <p className="text-[11px] text-[#8E8E96]">Для абонентов t2 →</p>
              </div>
            </button>
          </div>
        )}

        {/* Нижняя шторка «Друзья рядом» в режиме Друзья */}
        {mode === 'friends' && (
          <div className="mx-0 rounded-t-[24px] bg-[#141416]/95 border-t border-[#2A2A30] px-4 pt-2.5 pb-1">
            <div className="w-9 h-1 rounded-full bg-[#2A2A30] mx-auto mb-2.5" />
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display font-extrabold text-[15px] uppercase">
                  ДРУЗЬЯ РЯДОМ
                </h2>
                <span className="text-[14px] font-bold text-[#8E8E96]">
                  {visibleFriends.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setFriendsExpanded((v) => !v)}
                className="text-[12px] text-[#FF3495] font-semibold cursor-pointer"
              >
                {friendsExpanded ? 'Свернуть' : `Все ${visibleFriends.length}`}
              </button>
            </div>

            <div
              className={`overflow-y-auto space-y-2.5 pb-1 no-scrollbar transition-all ${
                friendsExpanded ? 'max-h-[215px]' : 'max-h-[135px]'
              }`}
            >
              {visibleFriends.map((fr) => (
                <div
                  key={`list-${fr.id}`}
                  onClick={() => onSelectFriend(fr)}
                  className="flex items-center justify-between gap-2.5 cursor-pointer active:opacity-80"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-[15px] shrink-0"
                      style={{ background: fr.gradient }}
                    >
                      {fr.initial}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[14px] truncate">{fr.name}</p>
                      <p className="text-[11px] text-[#8E8E96] truncate">{fr.locationText}</p>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-1.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onCallFriend?.(fr)}
                      className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-white/85 hover:border-white/40 cursor-pointer active:scale-95"
                      aria-label={`Позвонить ${fr.shortName}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChatFriend?.(fr)}
                      className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-white/85 hover:border-white/40 cursor-pointer active:scale-95"
                      aria-label={`Написать ${fr.shortName}`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Нижняя карточка превью кандидата в режиме Знакомства */}
        {mode === 'dating' && featuredPerson && (
          <div className="px-4">
            <div
              onClick={() => onSelectPerson(featuredPerson)}
              className="rounded-[22px] bg-[#141416]/95 border border-[#2A2A30] p-3 flex items-center gap-3.5 cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div
                className="w-24 h-28 rounded-2xl flex items-end p-2.5 shrink-0 overflow-hidden relative"
                style={{ background: featuredPerson.gradient }}
              >
                {featuredPerson.photo ? (
                  <img
                    src={featuredPerson.photo}
                    alt={featuredPerson.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-display font-black text-[28px] leading-none text-white">
                    {featuredPerson.initial}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display font-extrabold text-[16px] uppercase truncate">
                  {featuredPerson.name}
                  {featuredPerson.isJury ? '' : `, ${featuredPerson.age}`}
                </p>
                <p className="text-[11px] text-[#8E8E96] mt-0.5 mb-2 truncate">
                  {featuredPerson.isJury
                    ? featuredPerson.role
                    : `Тоже идёт · ${featuredPerson.arrivalTime}`}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {featuredPerson.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[#1E1E22] border border-[#2A2A30] text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSkippedIds((prev) => [...prev, featuredPerson.id])
                      onShowToast?.('Следующий участник')
                    }}
                    className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-white/85 hover:border-white/40 cursor-pointer active:scale-95"
                    aria-label="Пропустить"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickLikePerson?.(featuredPerson)}
                    className="w-9 h-9 rounded-full bg-[#FF3495] flex items-center justify-center text-white cursor-pointer active:scale-95 shadow-md shadow-[#FF3495]/30"
                    aria-label="Лайк"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickGiftPerson?.(featuredPerson)}
                    className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#A7FC00]/45 flex items-center justify-center text-[#A7FC00] cursor-pointer active:scale-95"
                    aria-label="Подарить ГБ"
                  >
                    <Gift className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Нижний NavBar */}
        <div className="px-4">
          <TabBar activeTab={mode} onSelectTab={onSelectTab} />
        </div>
      </div>
    </div>
  )
}
