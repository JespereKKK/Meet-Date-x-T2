import { ArrowLeft, Gift, Heart, Share2, User, X } from 'lucide-react'

// Экран 07 · Анкета знакомств
// Контракт: кликабельны ТОЛЬКО «Назад / Крестик» (onBack) и «Сердечко» (onLike → открывает Экран 08).
export default function Screen07DatingCard({ person, onBack, onLike }) {
  if (!person) return null

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Верхний блок с градиентным фото-силуэтом */}
      <div
        className="relative w-full min-h-[340px] px-4 pt-3 pb-5 flex flex-col justify-between overflow-hidden shrink-0"
        style={{ background: person.gradient }}
      >
        {/* Полоски сторис */}
        <div className="relative z-10 grid grid-cols-4 gap-1.5 mb-2">
          <div className="h-1 rounded-full bg-white" />
          <div className="h-1 rounded-full bg-white/35" />
          <div className="h-1 rounded-full bg-white/35" />
          <div className="h-1 rounded-full bg-white/35" />
        </div>

        {/* Кнопки Назад и Поделиться */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white/80 cursor-default">
            <Share2 className="w-4 h-4" />
          </div>
        </div>

        {/* Силуэт человека по центру */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 pt-8">
          <User className="w-52 h-52 text-black fill-black" />
        </div>

        {/* Нижнее затемнение для читаемости текста */}
        <div
          className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 0%, #000000 95%)' }}
        />

        {/* Имя, роль и событие */}
        <div className="relative z-10 mt-auto">
          <h1 className="font-display font-black text-[28px] uppercase leading-none">
            {person.name}, {person.age}
          </h1>
          <p className="text-[13px] text-white/90 mt-1.5">
            {person.role} · {person.distance}
          </p>
          <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#FF3495]" />
            Идёт на {person.eventTitle} · {person.eventTime}
          </div>
        </div>
      </div>

      {/* Описание, теги и кнопки */}
      <div className="flex-1 flex flex-col justify-between px-4 pt-3 pb-6 bg-[#000000]">
        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E8E96] mb-1.5">
            О СЕБЕ
          </p>
          <p className="text-[14px] leading-relaxed text-white/90 mb-4">{person.bio}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {person.tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[12px] text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3.5">
              <p className="font-display font-extrabold text-[22px] leading-none">
                {person.sharedEvents}
              </p>
              <p className="text-[12px] text-[#8E8E96] mt-1.5">общих события</p>
            </div>
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3.5">
              <p className="font-display font-extrabold text-[22px] leading-none">
                {person.sharedFriends}
              </p>
              <p className="text-[12px] text-[#8E8E96] mt-1.5">общих друга</p>
            </div>
          </div>
        </div>

        {/* Нижние 3 круглые кнопки */}
        <div className="flex items-center justify-center gap-5 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="w-14 h-14 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Пропустить"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => onLike(person)}
            className="w-16 h-16 rounded-full bg-[#FF3495] flex items-center justify-center text-white shadow-lg shadow-[#FF3495]/40 active:scale-95 transition-transform cursor-pointer"
            aria-label="Лайк"
          >
            <Heart className="w-7 h-7 fill-white" />
          </button>

          <div
            className="w-14 h-14 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-[#A7FC00] cursor-default opacity-85"
            aria-hidden="true"
          >
            <Gift className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  )
}
