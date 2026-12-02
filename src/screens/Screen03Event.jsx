import { ArrowLeft, Calendar, Heart, Share2 } from 'lucide-react'

// Экран 03 · Событие
// Контракт: кликабельны ТОЛЬКО кнопка «Назад» (onBack) и блок «открыты к знакомству» (onOpenDating).
export default function Screen03Event({ event, onBack, onOpenDating }) {
  if (!event) return null

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Верхний градиентный баннер с вырезом */}
      <div
        className="relative w-full min-h-[270px] px-4 pt-4 pb-6 flex flex-col justify-between overflow-hidden shrink-0"
        style={{ background: event.gradient }}
      >
        {/* Декоративный тёмный круг справа сверху как на макете */}
        <div
          className="absolute -right-12 -top-12 w-56 h-56 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 35% 65%, #083042 0%, #000000 72%)',
          }}
        />

        {/* Верхняя панель управления */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/75 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 opacity-90">
            <div className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white/85 cursor-default">
              <Share2 className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white/85 cursor-default">
              <Heart className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Заголовок события */}
        <div className="relative z-10 mt-10">
          <p className="text-[11px] font-medium tracking-wider uppercase text-white/85 mb-2">
            {event.lineup}
          </p>
          <h1 className="font-display font-black text-[34px] leading-[0.95] uppercase tracking-tight">
            {event.heroTop}
            <br />
            {event.heroBottom}
          </h1>
        </div>
      </div>

      {/* Нижняя чёрная карточка деталей */}
      <div className="relative z-10 -mt-4 rounded-t-[24px] bg-[#000000] px-4 pt-5 pb-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Чипсы времени / места / возраста */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
              {event.time}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
              {event.place} · {event.distance}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white">
              {event.ageLimit}
            </span>
          </div>

          <h2 className="font-display font-extrabold text-[22px] leading-[1.1] uppercase mb-5">
            {event.title}
          </h2>

          {/* Две карточки метрик: Загруженность и Идут */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3.5">
              <p className="text-[12px] text-[#8E8E96] mb-1">Загруженность</p>
              <p className="font-display font-bold text-[15px] mb-3">{event.crowdLabel}</p>
              <div className="flex items-end gap-1.5 h-8">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${bar * 20}%`,
                      backgroundColor: bar <= event.crowdBars ? '#FF3495' : '#2A2A30',
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3.5 flex flex-col justify-between">
              <div>
                <p className="text-[12px] text-[#8E8E96] mb-1">Идут</p>
                <p className="font-display font-extrabold text-[22px]">
                  {event.attendeesCount.toLocaleString('ru-RU')}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex -space-x-2">
                  {event.friendsAvatars.map((letter, idx) => (
                    <span
                      key={idx}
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
                </div>
                <span className="text-[11px] text-[#8E8E96]">{event.friendsCount} друзей</span>
              </div>
            </div>
          </div>

          {/* Кликабельная розовая кнопка перехода к знакомствам */}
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
                <p className="text-[12px] text-white/85 mt-0.5">Смотреть на карте события</p>
              </div>
            </div>
            <span className="text-white text-lg font-bold pl-2">→</span>
          </button>
        </div>

        {/* Нижняя панель (не кликабельна по ТЗ) */}
        <div className="flex items-center gap-2.5 mt-5 pt-2">
          <div className="flex-1 h-12 rounded-2xl bg-white text-black font-semibold text-[15px] flex items-center justify-center cursor-default select-none">
            Пойду
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white/80 cursor-default">
            <Calendar className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  )
}
