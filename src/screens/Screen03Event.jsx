import {
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  Clock,
  Heart,
  MapPin,
  Share2,
  Shirt,
  Ticket,
  Trophy,
} from 'lucide-react'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-3.5">
      <span className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-white/80 shrink-0">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-wider uppercase text-[#8E8E96] mb-0.5">
          {label}
        </p>
        <p className="text-[12px] text-white/90 leading-snug">{value}</p>
      </div>
    </div>
  )
}

// Экран 03 · Событие
export default function Screen03Event({
  event,
  isJoined = false,
  isFavorite = false,
  isReminded = false,
  onToggleJoin,
  onToggleFavorite,
  onToggleReminder,
  onShare,
  onSelectParticipant,
  onBack,
  onOpenDating,
}) {
  if (!event) return null

  const avatars = event.friendsAvatars ?? []
  const displayAttendees = event.attendeesCount + (isJoined ? 1 : 0)

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Верхний градиентный баннер */}
      <div
        className="relative w-full min-h-[310px] px-4 pt-4 pb-9 flex flex-col justify-between overflow-hidden shrink-0"
        style={{ background: event.gradient }}
      >
        <div
          className="absolute inset-0 opacity-[0.09] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />
        <div
          className="absolute -right-16 -top-20 w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 35% 65%, #083042 0%, #000000 72%)',
          }}
        />
        <div
          className="absolute -left-24 bottom-0 w-64 h-64 rounded-full blur-3xl opacity-40 pointer-events-none"
          style={{ background: event.glow }}
        />

        {/* Верхняя панель управления (вся кликабельна) */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/75 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onShare?.(event)}
              className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
              aria-label="Поделиться событием"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite?.(event.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
                isFavorite ? 'bg-[#FF3495] text-white' : 'bg-black/75 text-white'
              }`}
              aria-label="В избранное"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        <div className="relative z-10 mt-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/20 text-[10px] font-bold uppercase tracking-wider">
              {event.ageLimit}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/20 text-[10px] font-bold uppercase tracking-wider">
              {event.crowdLabel}
            </span>
            {event.isHackathon && (
              <span className="px-2.5 py-1 rounded-full bg-[#A7FC00] text-black text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                Финал
              </span>
            )}
          </div>

          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/80 mb-2">
            {event.lineup}
          </p>
          <h1 className="font-display font-black text-[36px] leading-[0.94] uppercase tracking-tight drop-shadow-lg">
            {event.heroTop}
            <br />
            {event.heroBottom}
          </h1>
        </div>
      </div>

      {/* Нижняя чёрная карточка деталей */}
      <div className="relative z-10 -mt-6 rounded-t-[28px] bg-[#000000] px-4 pt-5 pb-8">
        <div className="w-10 h-1 rounded-full bg-white/20 mx-auto mb-5" />

        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#A7FC00] mb-2">
          {event.vibe}
        </p>
        <h2 className="font-display font-extrabold text-[22px] leading-[1.08] uppercase mb-3">
          {event.title}
        </h2>
        <p className="text-[13px] leading-relaxed text-[#B9B9C2] mb-4">{event.description}</p>

        {/* Чипсы времени / места / цены */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
            <Clock className="w-3.5 h-3.5 text-[#8E8E96]" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
            <MapPin className="w-3.5 h-3.5 text-[#8E8E96]" />
            {event.address || `${event.place} · ${event.distance}`}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
            <Ticket className="w-3.5 h-3.5 text-[#8E8E96]" />
            {event.price}
          </span>
        </div>

        {/* Блок жюри и участников хакатона (для ev-hackathon) */}
        {event.juryMembers && event.juryMembers.length > 0 && (
          <div className="mb-5">
            <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#8E8E96] mb-2.5">
              Участники и жюри на площадке
            </p>
            <div className="space-y-2">
              {event.juryMembers.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => onSelectParticipant?.(member)}
                  className="w-full rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-[#FF3495] p-3 flex items-center gap-3 text-left cursor-pointer active:scale-[0.99] transition-all"
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#A7FC00] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[14px] text-white truncate">{member.name}</p>
                      <span className="px-2 py-0.5 rounded-full bg-[#A7FC00] text-black text-[9px] font-extrabold uppercase shrink-0">
                        Жюри
                      </span>
                    </div>
                    <p className="text-[11px] text-[#8E8E96] truncate mt-0.5">{member.role}</p>
                  </div>
                  <span className="text-[#8E8E96] text-sm pl-1">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Две карточки метрик */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-4">
            <p className="text-[11px] text-[#8E8E96] mb-1">Загруженность</p>
            <p className="font-display font-bold text-[16px] mb-3">{event.crowdLabel}</p>
            <div className="flex items-end gap-1.5 h-9">
              {[1, 2, 3, 4, 5].map((bar) => (
                <div
                  key={bar}
                  className="flex-1 rounded-sm transition-all"
                  style={{
                    height: `${bar * 18}%`,
                    backgroundColor: bar <= event.crowdBars ? '#FF3495' : '#2A2A30',
                  }}
                />
              ))}
            </div>
            <p className="text-[10px] text-[#8E8E96] mt-2">
              {event.isHackathon ? 'Защита команд в разгаре' : 'Пик обычно к 23:00'}
            </p>
          </div>

          <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-4 flex flex-col justify-between">
            <div>
              <p className="text-[11px] text-[#8E8E96] mb-1">Идут</p>
              <p className="font-display font-extrabold text-[26px] leading-none">
                {displayAttendees.toLocaleString('ru-RU')}
              </p>
            </div>

            <div className="mt-3">
              <div className="flex -space-x-2 mb-2">
                {avatars.map((letter, idx) => (
                  <span
                    key={`${letter}-${idx}`}
                    className="w-6 h-6 rounded-full border border-black flex items-center justify-center text-[11px] font-bold"
                    style={{
                      background:
                        idx === 0
                          ? 'linear-gradient(135deg, #FF3495, #6A1BFF)'
                          : idx === 1
                            ? 'linear-gradient(135deg, #00BFFF, #1B2BFF)'
                            : 'linear-gradient(135deg, #A7FC00, #00A37A)',
                    }}
                  >
                    {letter}
                  </span>
                ))}
                <span className="w-6 h-6 rounded-full border border-black bg-[#2A2A30] flex items-center justify-center text-[9px] font-bold">
                  +{event.friendsCount}
                </span>
              </div>
              <p className="text-[11px] text-[#8E8E96]">{event.friendsCount} друзей уже идут</p>
            </div>
          </div>
        </div>

        {/* Практическая информация */}
        <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] divide-y divide-[#2A2A30] mb-4">
          <InfoRow icon={Shirt} label="Дресс-код" value={event.dressCode} />
          <InfoRow icon={MapPin} label="Адрес и вход" value={event.venueNote} />
          <InfoRow icon={Ticket} label="Условия" value={event.price} />
        </div>

        {/* Розовая кнопка перехода к знакомствам и участникам на карте события */}
        <button
          type="button"
          onClick={() => onOpenDating(event.id)}
          className="w-full rounded-2xl bg-[#FF3495] p-3.5 flex items-center justify-between text-left active:scale-[0.99] transition-transform cursor-pointer shadow-lg shadow-[#FF3495]/20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-[#FF3495] fill-[#FF3495]" />
            </div>
            <div>
              <p className="font-semibold text-[14px] leading-tight text-white">
                {event.datingCount} человек открыты к знакомству
              </p>
              <p className="text-[12px] text-white/85 mt-0.5">
                {event.isHackathon
                  ? 'Участники и жюри на карте события'
                  : 'Смотреть на карте события'}
              </p>
            </div>
          </div>
          <span className="text-white text-lg font-bold pl-2">→</span>
        </button>

        {/* Нижняя интерактивная панель Пойду + Напоминание */}
        <div className="flex items-center gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => onToggleJoin?.(event.id)}
            className={`flex-1 h-[52px] rounded-2xl font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] transition-all ${
              isJoined ? 'bg-[#A7FC00] text-black' : 'bg-white text-black'
            }`}
          >
            {isJoined && <Check className="w-4 h-4 stroke-[3]" />}
            {isJoined ? 'Вы идёте' : 'Пойду'}
          </button>
          <button
            type="button"
            onClick={() => onToggleReminder?.(event)}
            className={`w-[52px] h-[52px] rounded-2xl border flex items-center justify-center cursor-pointer active:scale-95 transition-all ${
              isReminded
                ? 'bg-[#FF3495] border-[#FF3495] text-white'
                : 'bg-[#141416] border-[#2A2A30] text-white/85'
            }`}
            aria-label="Напоминание в календарь"
          >
            {isReminded ? <Bell className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  )
}
