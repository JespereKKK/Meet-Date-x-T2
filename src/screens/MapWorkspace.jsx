import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Film,
  Flame,
  Ghost,
  Heart,
  MessageSquare,
  Mic,
  Music,
  Phone,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { TabBar } from '../components/TabBar'
import { T2Logo } from '../components/T2Logo'

const HEX_RADIUS = 44 // Единый размер соты на всём пространстве карты (pointy-top)
const SQRT3 = Math.sqrt(3)

function buildHexPoints(cx, cy, r) {
  const pts = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30)
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

// Выбор несмежных случайных сот с минимальным разносом, чтобы иконки не слипались
function pickSpacedCells(safeCells, count, minDistance, seedOffset = 0) {
  if (!safeCells.length) return []
  const pool = [...safeCells]
  // Детерминированно-случайный порядок в рамках сессии + учёт порядка
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(((Math.sin(i * 17.3 + seedOffset * 31.7) + 1) / 2) * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  const chosen = []
  for (const cell of pool) {
    if (chosen.length >= count) break
    const ok = chosen.every(
      (c) => Math.hypot(c.cx - cell.cx, c.cy - cell.cy) >= minDistance,
    )
    if (ok) chosen.push(cell)
  }

  // Если экран очень маленький, добираем из оставшихся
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

// Главное окно приложения: Карта города + Единые соты + Режимы 02 (Афиша), 04 (Друзья), 06 (Знакомства)
export default function MapWorkspace({
  mode, // 'afisha' | 'friends' | 'dating'
  events,
  friends,
  datingProfiles,
  activeDatingEventId,
  layoutSeed,
  onSelectTab,
  onSelectEvent,
  onSelectFriend,
  onSelectPerson,
  onClearDatingFilter,
}) {
  const containerRef = useRef(null)
  const [size, setSize] = useState({ width: 390, height: 844 })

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

  // Генерация единой сетки одинаковых сот по всей площади карты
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

  // Безопасная внутренняя зона карты для каждого режима (чтобы не перекрывать шапку и низ)
  const { safeTop, safeBottom } = useMemo(() => {
    if (mode === 'friends') {
      return { safeTop: 158, safeBottom: 345 }
    }
    if (mode === 'dating') {
      return { safeTop: 215, safeBottom: 318 }
    }
    return { safeTop: 192, safeBottom: 268 }
  }, [mode])

  const safeCells = useMemo(() => {
    const { cells, width, height } = hexGrid
    return cells.filter(
      (c) => c.cx >= 48 && c.cx <= width - 48 && c.cy >= safeTop && c.cy <= height - safeBottom,
    )
  }, [hexGrid, safeTop, safeBottom])

  // Размещение 5 событий в центрах случайных сот (Экран 02)
  const placedEvents = useMemo(() => {
    const chosen = pickSpacedCells(safeCells, events.length, hexGrid.hexW * 1.25, layoutSeed + 1)
    return events.map((ev, idx) => ({
      event: ev,
      cell: chosen[idx] || safeCells[idx % Math.max(1, safeCells.length)],
    }))
  }, [events, safeCells, hexGrid.hexW, layoutSeed])

  // Размещение друзей в центрах случайных сот (Экран 04)
  const placedFriends = useMemo(() => {
    const mapSubset = friends.slice(0, 6)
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
  }, [friends, safeCells, hexGrid.hexW, layoutSeed])

  // Люди на событие для режима Знакомства (Экран 06)
  const activeEventForDating = useMemo(() => {
    if (activeDatingEventId) {
      return events.find((e) => e.id === activeDatingEventId) || events[0]
    }
    return events[0]
  }, [events, activeDatingEventId])

  const datingList = useMemo(() => {
    const base = datingProfiles.slice(0, 6)
    if (activeDatingEventId && activeEventForDating) {
      return base.map((p) => ({
        ...p,
        eventId: activeEventForDating.id,
        eventTitle: activeEventForDating.shortTitle,
        eventFullTitle: activeEventForDating.title,
        eventPlace: activeEventForDating.place,
        eventTime: activeEventForDating.time.toLowerCase(),
      }))
    }
    return base
  }, [datingProfiles, activeDatingEventId, activeEventForDating])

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

  const featuredPerson = placedDating[0]?.person || datingProfiles[0]

  // Подсветка активных сот (для режима Афиша — градиент массовости под каждой иконкой;
  // для Друзей и Знакомств — мягкая подсветка выбранной ячейки)
  const activeHexMap = useMemo(() => {
    const map = new Map()
    if (mode === 'afisha') {
      for (const item of placedEvents) {
        if (item.cell) map.set(item.cell.key, { kind: 'event', crowdLevel: item.event.crowdLevel, item: item.event })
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

  // Точка «Моё местоположение» (в центре экрана, если не занята)
  const mePosition = useMemo(() => {
    return { x: size.width * 0.44, y: Math.min(size.height * 0.49, size.height - 280) }
  }, [size])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-[#0B0B0D] text-white overflow-hidden select-none"
    >
      {/* Слой 1: Стилизованная тёмная карта любого города (улицы, кварталы, парки, река) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="390" height="844" fill="#0B0B0D" />
        {/* Городские кварталы (лёгкая геометрия застройки) */}
        <g fill="#111115">
          <rect x="18" y="96" width="54" height="48" rx="8" />
          <rect x="86" y="88" width="42" height="54" rx="8" />
          <rect x="155" y="180" width="66" height="58" rx="10" />
          <rect x="242" y="168" width="56" height="62" rx="10" />
          <rect x="315" y="156" width="58" height="54" rx="8" />
          <rect x="28" y="330" width="68" height="58" rx="10" />
          <rect x="115" y="325" width="58" height="50" rx="10" />
          <rect x="245" y="315" width="70" height="54" rx="10" />
          <rect x="148" y="482" width="76" height="54" rx="10" />
          <rect x="262" y="472" width="64" height="58" rx="10" />
          <rect x="35" y="655" width="74" height="54" rx="10" />
          <rect x="128" y="650" width="60" height="52" rx="10" />
        </g>
        {/* Парки и зелёные зоны */}
        <rect x="210" y="600" width="130" height="90" rx="18" fill="#0F1A12" />
        <rect x="20" y="220" width="90" height="70" rx="14" fill="#0F1A12" />
        <rect x="250" y="20" width="110" height="70" rx="14" fill="#0F1A12" />
        <rect x="-10" y="490" width="75" height="95" rx="16" fill="#0F1A12" />
        {/* Река */}
        <path
          d="M-40 430C60 380 140 470 230 420C320 370 350 350 440 380"
          stroke="#0E1A2A"
          strokeWidth="44"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M-40 430C60 380 140 470 230 420C320 370 350 350 440 380"
          stroke="#13253B"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        {/* Второстепенные улицы */}
        <path
          d="M-20 320L420 290M-20 720L420 680M60 -20L30 880M370 -20L395 880M-20 70L420 40M200 300L420 250M-20 640L180 630M220 120L240 860M-20 800L420 770M90 300L110 560M-20 220L420 190M-20 495L420 465"
          stroke="#161619"
          strokeWidth="5"
          fill="none"
        />
        {/* Крупные магистрали и мосты */}
        <path
          d="M-20 170L420 120M-20 560C120 540 260 600 420 540M130 -20L180 880M300 -20L250 880"
          stroke="#1E1E23"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        {/* Кольцевые развязки */}
        <circle cx="152" cy="148" r="16" fill="#0B0B0D" stroke="#1E1E23" strokeWidth="8" />
        <circle cx="272" cy="560" r="14" fill="#0B0B0D" stroke="#1E1E23" strokeWidth="7" />
      </svg>

      {/* Слой 2: Градиентное тепловое свечение под массовыми событиями / знакомствами */}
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

      {/* Слой 3: Единая сетка одинаковых сот мобильной связи на всю карту */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        width={hexGrid.width}
        height={hexGrid.height}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="hex-grad-high" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FF3495" stopOpacity="0.52" />
            <stop offset="65%" stopColor="#6A1BFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#6A1BFF" stopOpacity="0.08" />
          </radialGradient>
          <radialGradient id="hex-grad-medium" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#FF3495" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FF3495" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="hex-grad-moderate" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#00BFFF" stopOpacity="0.44" />
            <stop offset="65%" stopColor="#1B2BFF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#1B2BFF" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="hex-grad-low" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#A7FC00" stopOpacity="0.4" />
            <stop offset="65%" stopColor="#00A37A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00A37A" stopOpacity="0.05" />
          </radialGradient>
          <radialGradient id="hex-grad-person" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FF3495" stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {hexGrid.cells.map((cell) => {
          const active = activeHexMap.get(cell.key)
          let fill = 'rgba(255, 255, 255, 0.012)'
          let stroke = 'rgba(255, 255, 255, 0.1)'
          let strokeWidth = 0.95

          if (active?.kind === 'event') {
            fill = `url(#hex-grad-${active.crowdLevel})`
            stroke = active.item.hexStroke
            strokeWidth = 1.7
          } else if (active?.kind === 'friend') {
            fill = 'url(#hex-grad-person)'
            stroke = 'rgba(0, 191, 255, 0.45)'
            strokeWidth = 1.3
          } else if (active?.kind === 'dating') {
            fill = 'url(#hex-grad-person)'
            stroke = 'rgba(255, 52, 149, 0.48)'
            strokeWidth = 1.3
          }

          return (
            <g key={cell.key}>
              <polygon
                points={cell.points}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
              />
              {/* Микро-иконка вышки/сигнала внутри пустых сот (как соты сотовой связи) */}
              {!active && (
                <g
                  transform={`translate(${cell.cx}, ${cell.cy})`}
                  opacity="0.16"
                  stroke="#FFFFFF"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  fill="none"
                >
                  <circle cx="0" cy="-2.5" r="1.4" fill="#FFFFFF" stroke="none" />
                  <path d="M-2.8 5.5 L0 -1.5 L2.8 5.5" />
                  <path d="M-4.6 -0.8 A5 5 0 0 1 -4.6 -4.5" />
                  <path d="M4.6 -0.8 A5 5 0 0 0 4.6 -4.5" />
                </g>
              )}
            </g>
          )
        })}
      </svg>

      {/* Синяя точка текущего пользователя */}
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

      {/* Слой 4: Пины внутри центров сот */}
      {/* РЕЖИМ 02: 5 рандомных событий в сотах */}
      {mode === 'afisha' &&
        placedEvents.map(({ event, cell }) =>
          cell ? (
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
              <div
                className="relative w-12 h-12 rounded-[14px] border-2 border-white/95 shadow-xl flex items-center justify-center overflow-hidden"
                style={{ background: event.gradient }}
              >
                <div className="absolute -right-2.5 -top-2.5 w-6 h-6 rounded-full bg-black" />
                <EventIcon type={event.iconType} className="w-5 h-5 text-white relative z-10" />
              </div>
              <span className="mt-1 px-2 py-0.5 rounded-full bg-black/90 border border-[#2A2A30] text-[10px] whitespace-nowrap shadow-md">
                <strong className="text-white font-semibold">{event.shortTitle}</strong>{' '}
                <span className="text-[#8E8E96]">{event.attendeesLabel}</span>
              </span>
            </button>
          ) : null,
        )}

      {/* РЕЖИМ 04: Друзья в центрах сот */}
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

      {/* РЕЖИМ 06: Знакомства (люди на событии в центрах сот) */}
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
                    isMain ? 'w-14 h-14 text-[20px]' : 'w-11 h-11 text-[16px]'
                  } rounded-full border-2 border-white shadow-xl flex items-center justify-center font-display font-extrabold`}
                  style={{ background: person.gradient }}
                >
                  {person.initial}
                </div>
                {!isMain && (
                  <span className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-[#FF3495] border-2 border-black flex items-center justify-center">
                    <Heart className="w-2.5 h-2.5 text-white fill-white" />
                  </span>
                )}
              </div>
              {isMain && (
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-black/90 border border-[#2A2A30] text-[10px] font-semibold whitespace-nowrap">
                  {person.name}, {person.age}
                </span>
              )}
            </button>
          )
        })}

      {/* Слой 5: Верхние панели (декоративные для вида в Афише и Друзьях; навигация в Знакомствах) */}
      <div className="relative z-30 px-4 pt-3 pointer-events-none">
        {mode === 'afisha' && (
          <>
            {/* Поиск и фильтры (для вида, не кликабельны) */}
            <div className="h-12 rounded-full bg-[#141416]/90 backdrop-blur-md border border-[#2A2A30] px-4 flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2.5 text-[#8E8E96]">
                <Search className="w-4 h-4" />
                <span className="text-[14px]">Куда пойти сегодня?</span>
              </div>
              <SlidersHorizontal className="w-4 h-4 text-white/80" />
            </div>

            <div className="flex items-start justify-between">
              {/* Легенда массовости «Толпы» */}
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

              {/* Огонёк (для вида, не кликабельный) */}
              <div className="w-11 h-11 rounded-full bg-[#141416]/90 border border-[#2A2A30] flex items-center justify-center text-[#A7FC00]">
                <Flame className="w-5 h-5" />
              </div>
            </div>
          </>
        )}

        {mode === 'friends' && (
          <>
            <div className="h-12 rounded-full bg-[#141416]/90 backdrop-blur-md border border-[#2A2A30] px-4 flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2.5 text-[#8E8E96]">
                <Search className="w-4 h-4" />
                <span className="text-[14px]">Найти друга</span>
              </div>
              <Users className="w-4 h-4 text-white/80" />
            </div>

            <div className="flex justify-end">
              <div className="w-11 h-11 rounded-full bg-[#141416]/90 border border-[#2A2A30] flex items-center justify-center text-white/85">
                <Ghost className="w-5 h-5" />
              </div>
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

            {/* Декоративные фильтры как на макете */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shrink-0">
                18–30
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#141416]/90 border border-[#2A2A30] text-[12px] text-white shrink-0">
                Идут сегодня
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#141416]/90 border border-[#2A2A30] text-[12px] text-white shrink-0">
                Общие интересы
              </span>
            </div>
          </>
        )}
      </div>

      {/* Слой 6: Нижние панели поверх карты + NavBar */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 pb-3 pt-2 bg-gradient-to-t from-black via-black/80 to-transparent">
        {/* Нижняя карусель событий в режиме Афиша */}
        {mode === 'afisha' && (
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 no-scrollbar">
            {events.map((ev) => (
              <button
                key={`carousel-${ev.id}`}
                type="button"
                onClick={() => onSelectEvent(ev)}
                className="snap-start shrink-0 w-[285px] rounded-[22px] bg-[#141416]/95 border border-[#2A2A30] p-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform cursor-pointer"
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
                  <p className="font-display font-extrabold text-[13px] leading-tight uppercase line-clamp-2 mb-1">
                    {ev.title}
                  </p>
                  <p className="text-[11px] text-[#8E8E96] mb-2">
                    {ev.distance} · {ev.crowdLabel.toLowerCase()}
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
            ))}

            {/* Декоративная промо-карточка Т2 в конце карусели (как на макете) */}
            <div className="snap-start shrink-0 w-[210px] rounded-[22px] bg-[#141416]/95 border border-[#FF3495]/60 p-3.5 flex flex-col justify-between cursor-default">
              <T2Logo className="w-9 h-6" />
              <div>
                <p className="font-display font-extrabold text-[12px] leading-tight uppercase mb-1">
                  Сходи на событие — +5 ГБ в подарок
                </p>
                <p className="text-[11px] text-[#8E8E96]">Для абонентов t2</p>
              </div>
            </div>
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
                <span className="text-[14px] font-bold text-[#8E8E96]">{friends.length}</span>
              </div>
              <span className="text-[12px] text-[#8E8E96]">Все 24</span>
            </div>

            <div className="max-h-[135px] overflow-y-auto space-y-2.5 pb-1 no-scrollbar">
              {friends.map((fr) => (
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
                    <span className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-[#8E8E96]">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-[#8E8E96]">
                      <MessageSquare className="w-3.5 h-3.5" />
                    </span>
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
                className="w-24 h-28 rounded-2xl flex items-end p-2.5 shrink-0"
                style={{ background: featuredPerson.gradient }}
              >
                <span className="font-display font-black text-[28px] leading-none text-white">
                  {featuredPerson.initial}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display font-extrabold text-[17px] uppercase truncate">
                  {featuredPerson.name}, {featuredPerson.age}
                </p>
                <p className="text-[12px] text-[#8E8E96] mt-0.5 mb-2">
                  Тоже идёт · {featuredPerson.arrivalTime}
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
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-white/80">
                    <X className="w-4 h-4" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#FF3495] flex items-center justify-center text-white">
                    <Heart className="w-4 h-4 fill-white" />
                  </span>
                  <span className="text-[11px] text-[#8E8E96] ml-1">Открыть анкету →</span>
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
