import { ArrowLeft, Gift, Heart, MapPin, Share2, Sparkles, User, X } from 'lucide-react'

// Экран 07 · Анкета знакомств
// Контракт: кликабельны ТОЛЬКО «Назад / Крестик» (onBack) и «Сердечко» (onLike → открывает Экран 08).
export default function Screen07DatingCard({ person, onBack, onLike }) {
  if (!person) return null

  const prompts = person.prompts ?? []
  const matchScore = person.matchScore ?? 86

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Верхний блок с градиентным «фото» */}
      <div
        className="relative w-full min-h-[400px] px-4 pt-3 pb-6 flex flex-col justify-between overflow-hidden shrink-0"
        style={{ background: person.gradient }}
      >
        {/* Точечная текстура */}
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Полоски сторис */}
        <div className="relative z-10 grid grid-cols-5 gap-1.5 mb-2">
          {[0, 1, 2, 3, 4].map((bar) => (
            <div
              key={bar}
              className={`h-1 rounded-full ${bar === 0 ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>

        {/* Кнопки Назад, Поделиться и бейдж совпадения */}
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
            <span className="px-3 py-1.5 rounded-full bg-black/70 border border-white/20 text-[11px] font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A7FC00]" />
              {matchScore}% совпадение
            </span>
            <div className="w-10 h-10 rounded-full bg-black/75 flex items-center justify-center text-white/80 cursor-default select-none">
              <Share2 className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Силуэт человека по центру */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 pt-10">
          <User className="w-56 h-56 text-black fill-black" />
        </div>

        {/* Нижнее затемнение */}
        <div
          className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 0%, #000000 95%)' }}
        />

        {/* Имя, роль и событие */}
        <div className="relative z-10 mt-auto">
          <h1 className="font-display font-black text-[30px] uppercase leading-none">
            {person.name}, {person.age}
          </h1>
          <p className="text-[13px] text-white/90 mt-1.5">
            {person.role} · {person.distance}
          </p>

          <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#FF3495]" />
            Идёт на {person.eventTitle} · {person.eventTime}
          </div>

          <p className="text-[11px] text-white/70 mt-2">{person.lastActive}</p>
        </div>
      </div>

      {/* Описание, подсказки и кнопки */}
      <div className="flex-1 flex flex-col justify-between px-4 pt-3 pb-6 bg-[#000000]">
        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E8E96] mb-1.5">
            О СЕБЕ
          </p>
          <p className="text-[14px] leading-relaxed text-white/90 mb-4">{person.bio}</p>

          {/* Карточки-подсказки */}
          {prompts.length > 0 && (
            <div className="space-y-2 mb-4">
              {prompts.map((prompt) => (
                <div
                  key={prompt.q}
                  className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3.5"
                >
                  <p className="text-[10px] font-bold tracking-wider uppercase text-[#FF3495] mb-1">
                    {prompt.q}
                  </p>
                  <p className="text-[13px] leading-snug text-white/90">{prompt.a}</p>
                </div>
              ))}
            </div>
          )}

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

          <div className="grid grid-cols-3 gap-2 mb-5">
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3 text-center">
              <p className="font-display font-extrabold text-[20px] leading-none">
                {person.sharedEvents}
              </p>
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">общих события</p>
            </div>
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3 text-center">
              <p className="font-display font-extrabold text-[20px] leading-none">
                {person.sharedFriends}
              </p>
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">общих друга</p>
            </div>
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3 text-center">
              <p className="font-display font-extrabold text-[20px] leading-none text-[#A7FC00]">
                {matchScore}%
              </p>
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">совпадение</p>
            </div>
          </div>

          {/* Мини-карточка события */}
          <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 mb-5 flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl shrink-0 relative overflow-hidden"
              style={{ background: person.gradient }}
            >
              <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-black" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold text-[#A7FC00] uppercase tracking-wider">
                {person.eventTime}
              </p>
              <p className="font-semibold text-[13px] truncate">{person.eventFullTitle}</p>
              <p className="text-[11px] text-[#8E8E96] flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {person.eventPlace} · {person.arrivalTime}
              </p>
            </div>
          </div>
        </div>

        {/* Нижние круглые кнопки */}
        <div>
          <div className="flex items-center justify-center gap-6 pt-1">
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={onBack}
                className="w-14 h-14 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
                aria-label="Пропустить"
              >
                <X className="w-6 h-6" />
              </button>
              <span className="text-[10px] text-[#8E8E96]">Пропустить</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => onLike(person)}
                className="w-16 h-16 rounded-full bg-[#FF3495] flex items-center justify-center text-white shadow-lg shadow-[#FF3495]/40 active:scale-95 transition-transform cursor-pointer"
                aria-label="Лайк"
              >
                <Heart className="w-7 h-7 fill-white" />
              </button>
              <span className="text-[10px] text-white font-semibold">Лайк</span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-14 h-14 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-[#A7FC00] cursor-default select-none opacity-85"
                aria-hidden="true"
              >
                <Gift className="w-5 h-5" />
              </div>
              <span className="text-[10px] text-[#5E5E66]">Подарок</span>
            </div>
          </div>

          <p className="text-[10px] text-[#5E5E66] text-center mt-3">
            Лайк откроет мэтч, если симпатия взаимна · подарок доступен после мэтча
          </p>
        </div>
      </div>
    </div>
  )
}
