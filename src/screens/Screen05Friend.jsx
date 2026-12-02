import { Calendar, Gift, MessageSquare, Phone, X } from 'lucide-react'

// Экран 05 · Профиль друга
// Контракт: кликабельны «Назад/Закрыть» (onBack) и «Подарить ГБ или минуты» (onOpenGift).
export default function Screen05Friend({ friend, onBack, onOpenGift }) {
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

  return (
    <div className="relative flex flex-col justify-end w-full h-full bg-[#0B0B0D]/90 backdrop-blur-sm text-white overflow-hidden">
      {/* Верхняя область с выбранной точкой друга на фоне */}
      <div
        onClick={onBack}
        className="flex-1 flex flex-col items-center justify-center cursor-pointer px-4"
      >
        <div className="flex flex-col items-center">
          <div
            className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center font-display font-bold text-[22px] shadow-xl"
            style={{ background: friend.gradient }}
          >
            {friend.initial}
          </div>
          <span className="mt-2 px-3 py-1 rounded-full bg-black/80 border border-[#2A2A30] text-[12px]">
            <strong className="text-white">{friend.shortName}</strong>{' '}
            <span className="text-[#8E8E96]">{friend.mapBadge}</span>
          </span>
        </div>
      </div>

      {/* Нижняя шторка профиля друга */}
      <div className="relative w-full rounded-t-[26px] bg-[#141416] border-t border-[#2A2A30] px-4 pt-3 pb-6 shadow-2xl overflow-y-auto max-h-[78%] no-scrollbar">
        <div className="w-10 h-1 rounded-full bg-[#2A2A30] mx-auto mb-4" />

        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center font-display font-extrabold text-[22px] shrink-0"
              style={{ background: friend.gradient }}
            >
              {friend.initial}
            </div>
            <div>
              <h2 className="font-display font-extrabold text-[18px] uppercase leading-tight">
                {friend.name}
              </h2>
              <p className="text-[12px] text-[#8E8E96] mt-0.5">{friend.locationText}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#1E1E22] border border-[#2A2A30] text-[11px] flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${friend.isOnline ? 'bg-[#A7FC00]' : 'bg-[#8E8E96]'}`}
                  />
                  {friend.isOnline ? 'онлайн' : 'не в сети'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1E1E22] border border-[#2A2A30] text-[11px] text-[#8E8E96]">
                  заряд {friend.battery}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-[#1E1E22] flex items-center justify-center text-[#8E8E96] hover:text-white cursor-pointer shrink-0"
            aria-label="Закрыть"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Сетка 2х2 действий */}
        <div className="grid grid-cols-2 gap-2.5 mb-3.5">
          <div className="rounded-2xl bg-white text-black p-3.5 flex flex-col justify-between min-h-[82px] cursor-default select-none">
            <Phone className="w-5 h-5" />
            <span className="font-semibold text-[14px]">Позвонить</span>
          </div>

          <div className="rounded-2xl bg-[#1E1E22] border border-[#2A2A30] text-white p-3.5 flex flex-col justify-between min-h-[82px] cursor-default select-none">
            <MessageSquare className="w-5 h-5 text-white/85" />
            <span className="font-semibold text-[14px]">Написать SMS</span>
          </div>

          <button
            type="button"
            onClick={handleGift}
            className="rounded-2xl bg-[#1E1E22] border border-[#A7FC00]/40 hover:border-[#A7FC00] text-white p-3.5 flex flex-col justify-between min-h-[88px] text-left active:scale-[0.98] transition-all cursor-pointer"
          >
            <Gift className="w-5 h-5 text-[#A7FC00]" />
            <span className="font-semibold text-[13px] leading-tight">
              Подарить ГБ или минуты
            </span>
          </button>

          <div className="rounded-2xl bg-[#1E1E22] border border-[#2A2A30] text-white p-3.5 flex flex-col justify-between min-h-[88px] cursor-default select-none">
            <Calendar className="w-5 h-5 text-white/85" />
            <span className="font-semibold text-[13px] leading-tight">Позвать на событие</span>
          </div>
        </div>

        {/* Блок события (показываем только если друг идёт на мероприятие) */}
        {friend.eventTitle ? (
          <div className="rounded-2xl bg-[#1E1E22] border border-[#2A2A30] p-3 flex items-center justify-between gap-2.5 mb-3">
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
            <span className="px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shrink-0 cursor-default">
              Иду
            </span>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#1E1E22]/70 border border-[#2A2A30]/70 p-3 mb-3">
            <p className="text-[12px] text-[#8E8E96]">
              Сегодня никуда не собирается — отдыхает по своему маршруту.
            </p>
          </div>
        )}

        <p className="text-[11px] text-[#8E8E96] text-center leading-snug">
          {friend.friendsSince} · {friend.sharedEventsCount} общих событий · звонки внутри t2
          бесплатно
        </p>
      </div>
    </div>
  )
}
