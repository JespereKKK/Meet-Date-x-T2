import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import {
  ArrowLeft,
  Check,
  Film,
  Flame,
  Ghost,
  Gift,
  Heart,
  LocateFixed,
  MessageSquare,
  Mic,
  Minus,
  Music,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import { TOMSK_CENTER } from '../data/mockData'
import { TabBar } from '../components/TabBar'
import { T2Logo } from '../components/T2Logo'

const HEX_RADIUS = 40 // Единый размер соты в пикселях экрана
const SQRT3 = Math.sqrt(3)

function hexToWorldPixel(q, r, radius) {
  return {
    wx: radius * SQRT3 * (q + r / 2),
    wy: radius * 1.5 * r,
  }
}

function worldPixelToHex(wx, wy, radius) {
  const qf = ((SQRT3 / 3) * wx - (1 / 3) * wy) / radius
  const rf = ((2 / 3) * wy) / radius
  const xf = qf
  const zf = rf
  const yf = -xf - zf
  let rx = Math.round(xf)
  let ry = Math.round(yf)
  let rz = Math.round(zf)
  const xDiff = Math.abs(rx - xf)
  const yDiff = Math.abs(ry - yf)
  const zDiff = Math.abs(rz - zf)
  if (xDiff > yDiff && xDiff > zDiff) {
    rx = -ry - rz
  } else if (yDiff > zDiff) {
    ry = -rx - rz
  } else {
    rz = -rx - ry
  }
  return { q: rx, r: rz }
}

function buildHexPoints(cx, cy, r) {
  const pts = []
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30)
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

// Спираль поиска ближайшей свободной соты с гарантированным разносом (чтобы пины и подписи не налезали)
const SPIRAL_OFFSETS = (() => {
  const list = [[0, 0]]
  for (let ring = 1; ring <= 4; ring++) {
    for (let dq = -ring; dq <= ring; dq++) {
      for (let dr = -ring; dr <= ring; dr++) {
        if (Math.abs(dq + dr) <= ring && (dq !== 0 || dr !== 0)) {
          list.push([dq, dr])
        }
      }
    }
  }
  return list
})()

function assignGeoHexes(
  items,
  zoom,
  originX,
  originY,
  viewSize = null,
  bounds = null,
  minPixelDist = HEX_RADIUS * 2.25,
) {
  const placed = []
  const centerWorld = L.CRS.EPSG3857.latLngToPoint(
    L.latLng(TOMSK_CENTER.lat, TOMSK_CENTER.lng),
    zoom,
  )
  const initOriginX = viewSize ? centerWorld.x - viewSize.width / 2 : originX
  const initOriginY = viewSize ? centerWorld.y - viewSize.height / 2 : originY

  return items.map((item) => {
    const worldPt = L.CRS.EPSG3857.latLngToPoint(L.latLng(item.lat, item.lng), zoom)
    const baseHex = worldPixelToHex(worldPt.x, worldPt.y, HEX_RADIUS)
    let chosen = baseHex
    let chosenWorld = hexToWorldPixel(chosen.q, chosen.r, HEX_RADIUS)

    // Сортируем кандидатов по расстоянию от исходной точки, учитывая безопасные поля стартового экрана
    // (при сдвиге карты пины остаются жёстко привязанными к выбранным сотам зданий)
    const candidates = SPIRAL_OFFSETS.map(([dq, dr]) => {
      const candidate = { q: baseHex.q + dq, r: baseHex.r + dr }
      const cw = hexToWorldPixel(candidate.q, candidate.r, HEX_RADIUS)
      const distFromOrig = Math.hypot(cw.wx - worldPt.x, cw.wy - worldPt.y)
      const distFromCenter = Math.hypot(cw.wx - centerWorld.x, cw.wy - centerWorld.y)

      let boundsPenalty = 0
      if (bounds) {
        const sx = cw.wx - initOriginX
        const sy = cw.wy - initOriginY
        if (sx < bounds.minX || sx > bounds.maxX || sy < bounds.minY || sy > bounds.maxY) {
          boundsPenalty = 360
        }
      }

      return {
        candidate,
        cw,
        score: distFromOrig + distFromCenter * 0.25 + boundsPenalty,
      }
    }).sort((a, b) => a.score - b.score)

    for (const entry of candidates) {
      const tooClose = placed.some(
        (p) => Math.hypot(p.wx - entry.cw.wx, p.wy - entry.cw.wy) < minPixelDist,
      )
      if (!tooClose) {
        chosen = entry.candidate
        chosenWorld = entry.cw
        break
      }
    }

    placed.push(chosenWorld)
    return {
      item,
      key: `${chosen.q}:${chosen.r}`,
      cx: chosenWorld.wx - originX,
      cy: chosenWorld.wy - originY,
    }
  })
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
  const mapHostRef = useRef(null)
  const mapRef = useRef(null)

  const [size, setSize] = useState({ width: 396, height: 810 })
  const [mapView, setMapView] = useState({
    lat: TOMSK_CENTER.lat,
    lng: TOMSK_CENTER.lng,
    zoom: TOMSK_CENTER.zoom,
  })

  // Состояния фильтров и поиска
  const [eventQuery, setEventQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [hotOnly, setHotOnly] = useState(false)
  const [eventFilter, setEventFilter] = useState('all')

  const [friendQuery, setFriendQuery] = useState('')
  const [friendsExpanded, setFriendsExpanded] = useState(false)

  const [datingFilter, setDatingFilter] = useState('all')
  const [skippedIds, setSkippedIds] = useState([])

  // Инициализация живой подвижной карты Томска (Leaflet + OpenStreetMap без API-ключей)
  useEffect(() => {
    const host = mapHostRef.current
    if (!host || mapRef.current) return

    const map = L.map(host, {
      center: [TOMSK_CENTER.lat, TOMSK_CENTER.lng],
      zoom: TOMSK_CENTER.zoom,
      zoomSnap: 0.2,
      zoomDelta: 0.5,
      minZoom: 13.8,
      maxZoom: 18,
      zoomControl: false,
      attributionControl: false,
      inertia: true,
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      className: 'tomsk-tile-pane',
    }).addTo(map)

    const sync = () => {
      const center = map.getCenter()
      setMapView({
        lat: center.lat,
        lng: center.lng,
        zoom: map.getZoom(),
      })
    }

    map.on('move', sync)
    map.on('zoom', sync)
    map.on('moveend', sync)
    map.on('zoomend', sync)

    mapRef.current = map
    sync()

    return () => {
      map.off('move', sync)
      map.off('zoom', sync)
      map.off('moveend', sync)
      map.off('zoomend', sync)
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Отслеживаем размер контейнера
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) })
        mapRef.current?.invalidateSize()
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // При переходе в режим знакомств конкретного события — плавно фокусируемся на его здании
  useEffect(() => {
    if (mode === 'dating' && activeDatingEventId && mapRef.current) {
      const targetEv = events.find((e) => e.id === activeDatingEventId)
      if (targetEv?.lat && targetEv?.lng) {
        mapRef.current.setView([targetEv.lat, targetEv.lng], 15.8, { animate: true })
      }
    }
  }, [mode, activeDatingEventId, events])

  // Мировые пиксели левого верхнего угла контейнера при текущем pan/zoom
  const { originX, originY, zoom } = useMemo(() => {
    const centerWorld = L.CRS.EPSG3857.latLngToPoint(
      L.latLng(mapView.lat, mapView.lng),
      mapView.zoom,
    )
    return {
      originX: centerWorld.x - size.width / 2,
      originY: centerWorld.y - size.height / 2,
      zoom: mapView.zoom,
    }
  }, [mapView, size])

  // Генерация только видимых сот, привязанных к координатам карты (двигаются вместе с Томском!)
  const visibleHexCells = useMemo(() => {
    const pad = HEX_RADIUS * 2.2
    const rMin = Math.floor((originY - pad) / (1.5 * HEX_RADIUS))
    const rMax = Math.ceil((originY + size.height + pad) / (1.5 * HEX_RADIUS))
    const cells = []

    for (let r = rMin; r <= rMax; r++) {
      const qMin = Math.floor((originX - pad) / (HEX_RADIUS * SQRT3) - r / 2) - 1
      const qMax = Math.ceil((originX + size.width + pad) / (HEX_RADIUS * SQRT3) - r / 2) + 1
      for (let q = qMin; q <= qMax; q++) {
        const { wx, wy } = hexToWorldPixel(q, r, HEX_RADIUS)
        const cx = wx - originX
        const cy = wy - originY
        cells.push({
          key: `${q}:${r}`,
          cx,
          cy,
          points: buildHexPoints(cx, cy, HEX_RADIUS - 0.5),
        })
      }
    }
    return cells
  }, [originX, originY, size])

  // Фильтрация и привязка событий к реальным сотам Томска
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

  const afishaBounds = useMemo(
    () => ({
      minX: 66,
      maxX: size.width - 66,
      minY: 185,
      maxY: size.height - 275,
    }),
    [size],
  )

  const placedEvents = useMemo(
    () => assignGeoHexes(visibleEvents, zoom, originX, originY, size, afishaBounds),
    [visibleEvents, zoom, originX, originY, size, afishaBounds],
  )

  // Фильтрация друзей и привязка к сотам Томска
  const visibleFriends = useMemo(() => {
    if (!friendQuery.trim()) return friends
    const q = friendQuery.trim().toLowerCase()
    return friends.filter((f) => `${f.name} ${f.locationText}`.toLowerCase().includes(q))
  }, [friends, friendQuery])

  const friendsBounds = useMemo(
    () => ({
      minX: 64,
      maxX: size.width - 64,
      minY: 165,
      maxY: size.height - (friendsExpanded ? 410 : 335),
    }),
    [size, friendsExpanded],
  )

  const placedFriends = useMemo(
    () => assignGeoHexes(visibleFriends.slice(0, 6), zoom, originX, originY, size, friendsBounds),
    [visibleFriends, zoom, originX, originY, size, friendsBounds],
  )

  // Знакомства / участники события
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
        .map((p, idx) => ({
          ...p,
          lat: activeEventForDating.lat + ((idx % 3) - 1) * 0.0012,
          lng: activeEventForDating.lng + (Math.floor(idx / 3) - 0.5) * 0.0022,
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

  const datingBounds = useMemo(
    () => ({
      minX: 64,
      maxX: size.width - 64,
      minY: 185,
      maxY: size.height - 305,
    }),
    [size],
  )

  const placedDating = useMemo(
    () => assignGeoHexes(datingList, zoom, originX, originY, size, datingBounds),
    [datingList, zoom, originX, originY, size, datingBounds],
  )

  const featuredPerson = placedDating[0]?.item || datingList[0] || datingProfiles[0]

  // Подсветка активных сот
  const activeHexMap = useMemo(() => {
    const map = new Map()
    if (mode === 'afisha') {
      for (const entry of placedEvents) {
        map.set(entry.key, {
          kind: 'event',
          crowdLevel: entry.item.crowdLevel,
          item: entry.item,
        })
      }
    } else if (mode === 'friends') {
      for (const entry of placedFriends) {
        map.set(entry.key, { kind: 'friend', item: entry.item })
      }
    } else if (mode === 'dating') {
      for (const entry of placedDating) {
        map.set(entry.key, { kind: 'dating', item: entry.item })
      }
    }
    return map
  }, [mode, placedEvents, placedFriends, placedDating])

  // Точка «Моё местоположение» — прямо на перекрёстке Усова и Белинского (56.4638, 84.9575)
  const mePosition = useMemo(() => {
    const pt = L.CRS.EPSG3857.latLngToPoint(L.latLng(56.4638, 84.9575), zoom)
    return { x: pt.x - originX, y: pt.y - originY }
  }, [zoom, originX, originY])

  const handleRecenter = () => {
    mapRef.current?.setView([TOMSK_CENTER.lat, TOMSK_CENTER.lng], TOMSK_CENTER.zoom, {
      animate: true,
    })
    onShowToast?.('Перекрёсток Усова — Белинского')
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full bg-[#0D0F14] text-white overflow-hidden select-none"
    >
      {/* Слой 1: Живая интерактивная карта Томска (перетаскивание, зум, перекрёсток Усова—Белинского) */}
      <div ref={mapHostRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Лёгкая тёмная вуаль, чтобы пины и соты читались контрастно поверх карты */}
      <div className="absolute inset-0 bg-black/22 pointer-events-none z-[1]" />

      {/* Слой 2: Градиентное тепловое свечение под событиями (двигается вместе с картой) */}
      {mode === 'afisha' &&
        placedEvents.map(({ item: event, cx, cy }) => (
          <div
            key={`glow-${event.id}`}
            className="absolute rounded-full blur-2xl pointer-events-none z-[2]"
            style={{
              left: cx,
              top: cy,
              width: event.crowdLevel === 'high' ? 168 : event.crowdLevel === 'medium' ? 136 : 112,
              height: event.crowdLevel === 'high' ? 168 : event.crowdLevel === 'medium' ? 136 : 112,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${event.glow} 0%, transparent 72%)`,
            }}
          />
        ))}

      {/* Слой 3: Единые гексагоны (соты), синхронизированные с картой (БЕЗ вышек) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
        width={size.width}
        height={size.height}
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
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FF3495" stopOpacity="0.04" />
          </radialGradient>
        </defs>

        {visibleHexCells.map((cell) => {
          const active = activeHexMap.get(cell.key)
          let fill = 'rgba(255, 255, 255, 0.008)'
          let stroke = 'rgba(255, 255, 255, 0.14)'
          let strokeWidth = 0.9

          if (active?.kind === 'event') {
            fill = `url(#hex-grad-${active.crowdLevel})`
            stroke = active.item.hexStroke
            strokeWidth = 1.9
          } else if (active?.kind === 'friend') {
            fill = 'url(#hex-grad-person)'
            stroke = 'rgba(0, 191, 255, 0.58)'
            strokeWidth = 1.4
          } else if (active?.kind === 'dating') {
            fill = 'url(#hex-grad-person)'
            stroke = active.item.isJury ? 'rgba(167, 252, 0, 0.78)' : 'rgba(255, 52, 149, 0.58)'
            strokeWidth = active.item.isJury ? 1.7 : 1.4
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

      {/* Синяя точка текущего пользователя на перекрёстке Усова — Белинского */}
      {!ghostMode && (
        <div
          className="absolute pointer-events-none z-10"
          style={{
            left: mePosition.x,
            top: mePosition.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="w-12 h-12 rounded-full bg-[#00BFFF]/22 flex items-center justify-center animate-pulse-soft">
            <div className="w-3.5 h-3.5 rounded-full bg-[#00BFFF] border-2 border-white shadow-lg" />
          </div>
        </div>
      )}

      {/* Слой 4: Кликабельные пины зданий и людей (синхронизированы с картой) */}
      {mode === 'afisha' &&
        placedEvents.map(({ item: event, cx, cy }) => {
          const isJoined = joinedEventIds.includes(event.id)
          return (
            <button
              key={event.id}
              type="button"
              onClick={() => onSelectEvent(event)}
              className="absolute z-20 flex flex-col items-center group cursor-pointer active:scale-95 transition-transform"
              style={{
                left: cx,
                top: cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <div
                  className={`relative w-11 h-11 rounded-[13px] border-2 shadow-xl flex items-center justify-center overflow-hidden ${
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
              <span className="mt-1 px-2 py-0.5 rounded-full bg-black/92 border border-[#2A2A30] text-[10px] whitespace-nowrap shadow-md">
                <strong className="text-white font-semibold">{event.shortTitle}</strong>{' '}
                <span className="text-[#8E8E96]">{event.attendeesLabel}</span>
              </span>
            </button>
          )
        })}

      {mode === 'friends' &&
        placedFriends.map(({ item: friend, cx, cy }) => (
          <button
            key={friend.id}
            type="button"
            onClick={() => onSelectFriend(friend)}
            className="absolute z-20 flex flex-col items-center cursor-pointer active:scale-95 transition-transform"
            style={{
              left: cx,
              top: cy,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div
              className="w-11 h-11 rounded-full border-2 border-white shadow-xl flex items-center justify-center font-display font-bold text-[16px]"
              style={{ background: friend.gradient }}
            >
              {friend.initial}
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full bg-black/92 border border-[#2A2A30] text-[10px] whitespace-nowrap shadow-md">
              <strong className="text-white font-semibold">{friend.shortName}</strong>{' '}
              <span className="text-[#8E8E96]">{friend.mapBadge}</span>
            </span>
          </button>
        ))}

      {mode === 'dating' &&
        placedDating.map(({ item: person, cx, cy }, idx) => {
          const isMain = idx === 0
          return (
            <button
              key={person.id}
              type="button"
              onClick={() => onSelectPerson(person)}
              className="absolute z-20 flex flex-col items-center cursor-pointer active:scale-95 transition-transform"
              style={{
                left: cx,
                top: cy,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <div
                  className={`${
                    isMain || person.isJury ? 'w-13 h-13 text-[19px]' : 'w-11 h-11 text-[15px]'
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
                <span className="mt-1 px-2.5 py-0.5 rounded-full bg-black/92 border border-[#2A2A30] text-[10px] font-semibold whitespace-nowrap">
                  {person.shortName || person.name}
                  {person.isJury ? ' · Жюри' : `, ${person.age}`}
                </span>
              )}
            </button>
          )
        })}

      {/* Слой 5: Верхние интерактивные панели + кнопки зума/центра */}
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
                  placeholder="Куда пойти в Томске?"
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
                    onShowToast?.('События в округе обновлены')
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#141416]/95 border border-[#2A2A30] text-[11px] font-semibold text-[#A7FC00] flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
                >
                  <Shuffle className="w-3 h-3" />
                  Перемешать
                </button>
              </div>
            )}

            <div className="flex items-start justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141416]/92 border border-[#2A2A30]">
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

      {/* Правые кнопки управления подвижной картой: Приблизить / Отдалить / Усова—Белинского */}
      <div className="absolute right-4 top-[178px] z-30 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn(0.6)}
          className="w-9 h-9 rounded-full bg-[#141416]/90 backdrop-blur-md border border-[#2A2A30] flex items-center justify-center text-white/90 hover:border-white/40 cursor-pointer active:scale-95"
          aria-label="Приблизить карту"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut(0.6)}
          className="w-9 h-9 rounded-full bg-[#141416]/90 backdrop-blur-md border border-[#2A2A30] flex items-center justify-center text-white/90 hover:border-white/40 cursor-pointer active:scale-95"
          aria-label="Отдалить карту"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleRecenter}
          className="w-9 h-9 rounded-full bg-[#141416]/90 backdrop-blur-md border border-[#2A2A30] flex items-center justify-center text-[#00BFFF] hover:border-[#00BFFF] cursor-pointer active:scale-95"
          aria-label="Центрировать на Усова — Белинского"
          title="Перекрёсток Усова — Белинского"
        >
          <LocateFixed className="w-4 h-4" />
        </button>
      </div>

      {/* Слой 6: Нижние панели поверх карты + NavBar */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-2.5 pb-3 pt-2 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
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
                        {ev.address ? `${ev.place} · ${ev.address}` : `${ev.distance}`}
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
        </div>

        <div className="px-4 pointer-events-auto">
          <TabBar activeTab={mode} onSelectTab={onSelectTab} />
        </div>
      </div>
    </div>
  )
}
