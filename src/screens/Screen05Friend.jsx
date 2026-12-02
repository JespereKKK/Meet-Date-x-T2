import { useState } from 'react'
import {
  ArrowLeft,
  Battery,
  Calendar,
  Check,
  Gift,
  MapPin,
  MessageSquare,
  Phone,
  Users,
  X,
} from 'lucide-react'

// Экран 05 · Профиль друга
export default function Screen05Friend({
  friend,
  events = [],
  onBack,
  onOpenGift,
  onCallFriend,
  onChatFriend,
  onInviteFriend,
  onOpenEventById,
}) {
  const [showInvitePicker, setShowInvitePicker] = useState(false)
  const [invitedEventId, setInvitedEventId] = useState(null)

  if (!friend) return null

  const handleGift = () => {
    onOpenGift({
      name: friend.shortName,
      fullName: friend.name,
      initial: friend.initial,
      gradient: friend.gradient,
      phone: friend.phone,
    })
  }

  const battery = Number.parseInt(friend.battery, 10) || 0
  const batteryColor = battery > 50 ? '#A7FC00' : battery > 20 ? '#FFD43D' : '#FF5A5A'
  const interests = friend.interests ?? []

  return (
    <div className="relative flex flex-col w-full h-full bg-[#0B0B0D] text-white overflow-hidden">
      {/* Верхняя область */}
      <div className="relative flex-1 flex flex-col overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ background: friend.gradient }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-[#0B0B0D]/55 to-[#0B0B0D]" />

        <div className="relative z-10 flex items-center justify-between px-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative z-10 flex flex-col items-center px-4 mt-3">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-70 scale-125"
              style={{ background: friend.gradient }}
            />
            <div
              className="relative w-24 h-24 rounded-full border-[3px] border-white flex items-center justify-center font-display font-black text-[32px] shadow-2xl"
              style={{ background: friend.gradient }}
            >
              {friend.initial}
            </div>
            {friend.isOnline && (
              <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[#A7FC00] border-2 border-black" />
            )}
          </div>

          <h1 className="font-display font-extrabold text-[22px] uppercase mt-4 text-center">
            {friend.name}
          </h1>
          <p className="text-[12px] text-[#B9B9C2] mt-1 text-center">{friend.locationText}</p>

          <div className="flex items-center gap-2 mt-3">
            <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/15 text-[11px] flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${friend.isOnline ? 'bg-[#A7FC00]' : 'bg-[#8E8E96]'}`}
              />
              {friend.isOnline ? 'онлайн' : `был(а) ${friend.lastSeen}`}
            </span>

            <span className="px-2.5 py-1 rounded-full bg-black/60 border border-white/15 text-[11px] flex items-center gap-1.5">
              <Battery className="w-3.5 h-3.5" style={{ color: batteryColor }} />
              <span className="w-6 h-3 rounded-[2px] border border-[#8E8E96]/70 p-[1px]">
                <span
                  className="block h-full rounded-[1px] transition-all"
                  style={{ width: `${battery}%`, background: batteryColor }}
                />
              </span>
              {friend.battery}
            </span>
          </div>
        </div>
      </div>

      {/* Нижняя шторка профиля */}
      <div className="relative z-10 w-full rounded-t-[28px] bg-[#141416] border-t border-[#2A2A30] px-4 pt-3 pb-6 shadow-2xl overflow-y-auto max-h-[66%] no-scrollbar">
        <div className="w-10 h-1 rounded-full bg-[#2A2A30] mx-auto mb-4" />

        <p className="text-[13px] leading-relaxed text-white/90 mb-4">{friend.bio}</p>

        {interests.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {interests.map((interest) => (
              <span
                key={interest}
                className="px-2.5 py-1 rounded-full bg-[#1E1E22] border border-[#2A2A30] text-[11px] text-white/90"
              >
                {interest}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="rounded-xl bg-[#1E1E22] border border-[#2A2A30] p-2.5 text-center">
            <p className="font-display font-extrabold text-[18px] leading-none">
              {friend.sharedEventsCount}
            </p>
            <p className="text-[10px] text-[#8E8E96] mt-1 leading-tight">общих событий</p>
          </div>
          <div className="rounded-xl bg-[#1E1E22] border border-[#2A2A30] p-2.5 text-center">
            <p className="font-display font-extrabold text-[18px] leading-none">
              {friend.commonFriends}
            </p>
            <p className="text-[10px] text-[#8E8E96] mt-1 leading-tight">общих друзей</p>
          </div>
          <div className="rounded-xl bg-[#1E1E22] border border-[#2A2A30] p-2.5 text-center">
            <p className="font-display font-extrabold text-[13px] leading-none mt-1">
              {friend.friendsSince?.replace('Друзья с ', 'с ') ?? 'давно'}
            </p>
            <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">в друзьях</p>
          </div>
        </div>

        {/* Все 4 кнопки действий кликабельные */}
        <div className="grid grid-cols-2 gap-2.5 mb-3.5">
          <button
            type="button"
            onClick={() => onCallFriend?.(friend)}
            className="rounded-2xl bg-white text-black p-3.5 flex flex-col justify-between min-h-[84px] text-left cursor-pointer active:scale-[0.98] transition-transform"
          >
            <Phone className="w-5 h-5" />
            <span className="font-semibold text-[14px]">Позвонить</span>
          </button>

          <button
            type="button"
            onClick={() => onChatFriend?.(friend)}
            className="rounded-2xl bg-[#1E1E22] border border-[#2A2A30] hover:border-white/30 text-white p-3.5 flex flex-col justify-between min-h-[84px] text-left cursor-pointer active:scale-[0.98] transition-all"
          >
            <MessageSquare className="w-5 h-5 text-white/85" />
            <span className="font-semibold text-[14px]">Написать</span>
          </button>

          <button
            type="button"
            onClick={handleGift}
            className="rounded-2xl bg-[#1E1E22] border border-[#A7FC00]/40 hover:border-[#A7FC00] text-white p-3.5 flex flex-col justify-between min-h-[88px] text-left active:scale-[0.98] transition-all cursor-pointer"
          >
            <Gift className="w-5 h-5 text-[#A7FC00]" />
            <span className="font-semibold text-[13px] leading-tight">Подарить ГБ или минуты</span>
          </button>

          <button
            type="button"
            onClick={() => setShowInvitePicker((v) => !v)}
            className={`rounded-2xl border p-3.5 flex flex-col justify-between min-h-[88px] text-left cursor-pointer active:scale-[0.98] transition-all ${
              invitedEventId
                ? 'bg-[#FF3495]/15 border-[#FF3495] text-white'
                : 'bg-[#1E1E22] border-[#2A2A30] hover:border-white/30 text-white'
            }`}
          >
            {invitedEventId ? (
              <Check className="w-5 h-5 text-[#A7FC00]" />
            ) : (
              <Calendar className="w-5 h-5 text-white/85" />
            )}
            <span className="font-semibold text-[13px] leading-tight">
              {invitedEventId ? 'Приглашение отправлено' : 'Позвать на событие'}
            </span>
          </button>
        </div>

        {/* Быстрый выбор события для приглашения друга */}
        {showInvitePicker && events.length > 0 && (
          <div className="rounded-2xl bg-[#1E1E22] border border-[#FF3495]/50 p-3 mb-3 space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF3495] mb-1">
              Куда позвать {friend.shortName}?
            </p>
            {events.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => {
                  setInvitedEventId(ev.id)
                  setShowInvitePicker(false)
                  onInviteFriend?.(friend, ev)
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#141416] hover:bg-[#25252B] flex items-center justify-between text-left cursor-pointer text-[12px]"
              >
                <span className="font-medium truncate pr-2">{ev.title}</span>
                <span className="text-[10px] text-[#A7FC00] shrink-0">Позвать →</span>
              </button>
            ))}
          </div>
        )}

        {/* Блок события (кликабельный — открывает карточку события) */}
        {friend.eventTitle ? (
          <button
            type="button"
            onClick={() => onOpenEventById?.(friend.goingToEventId)}
            className="w-full rounded-2xl bg-[#1E1E22] border border-[#2A2A30] hover:border-white/30 p-3 mb-3 text-left cursor-pointer active:scale-[0.99] transition-all"
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-11 h-11 rounded-xl shrink-0 relative overflow-hidden"
                  style={{ background: friend.eventGradient }}
                >
                  <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-black" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-[#A7FC00] uppercase tracking-wider">
                    {friend.eventTime}
                  </p>
                  <p className="font-semibold text-[13px] truncate">{friend.eventTitle}</p>
                  <p className="text-[11px] text-[#8E8E96]">
                    Там ещё {friend.eventOtherFriends} друзей
                  </p>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shrink-0">
                Открыть
              </span>
            </div>

            <div className="flex items-center gap-2 mt-3">
              <div className="flex-1 h-9 rounded-xl bg-white/10 border border-[#2A2A30] text-[11px] text-white/85 flex items-center justify-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                {friend.eventOtherFriends} друзей уже там
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-[#8E8E96]">
                <MapPin className="w-4 h-4" />
              </div>
            </div>
          </button>
        ) : (
          <div className="rounded-2xl bg-[#1E1E22]/70 border border-[#2A2A30]/70 p-4 mb-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8E8E96] mb-1">
              Сейчас
            </p>
            <p className="text-[13px] text-white/90 leading-snug">
              {friend.statusNote || 'Сегодня никуда не собирается — отдыхает по своему маршруту.'}
            </p>
            <p className="text-[11px] text-[#8E8E96] mt-2">
              Последний раз в сети: {friend.lastSeen}
            </p>
          </div>
        )}

        <p className="text-[11px] text-[#8E8E96] text-center leading-snug">
          {friend.friendsSince} · звонки и SMS внутри t2 бесплатно
        </p>
      </div>
    </div>
  )
}
