import { useState } from 'react'
import { ArrowLeft, Gift, Heart, MapPin, Share2, Sparkles, Trophy, User, X } from 'lucide-react'
import { pluralize } from '../data/mockData'

// Экран 07 · Анкета участника / знакомств
export default function Screen07DatingCard({
  person,
  onBack,
  onLike,
  onOpenGift,
  onShare,
}) {
  const [storyIdx, setStoryIdx] = useState(0)

  if (!person) return null

  const prompts = person.prompts ?? []
  const matchScore = person.matchScore ?? 86

  const handleGift = () => {
    onOpenGift?.({
      name: person.name,
      fullName: person.name,
      initial: person.initial,
      photo: person.photo,
      gradient: person.gradient,
      phone: person.phone,
    })
  }

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-y-auto no-scrollbar">
      {/* Верхний блок с фото или градиентным силуэтом + переключатель сторис */}
      <div
        className="relative w-full min-h-[385px] px-4 pt-3 pb-6 flex flex-col justify-between overflow-hidden shrink-0"
        style={{ background: person.gradient }}
      >
        {person.photo && storyIdx === 0 && (
          <img
            src={person.photo}
            alt={person.name}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        )}

        {(!person.photo || storyIdx > 0) && (
          <>
            <div
              className="absolute inset-0 opacity-[0.08] pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 pt-10">
              <User className="w-56 h-56 text-black fill-black" />
            </div>
          </>
        )}

        {/* Полоски сторис (кликабельные) */}
        <div className="relative z-20 grid grid-cols-3 gap-1.5 mb-2">
          {[0, 1, 2].map((bar) => (
            <button
              key={bar}
              type="button"
              onClick={() => setStoryIdx(bar)}
              className={`h-1.5 rounded-full cursor-pointer transition-all ${
                bar === storyIdx ? 'bg-white' : 'bg-white/35 hover:bg-white/60'
              }`}
              aria-label={`Слайд ${bar + 1}`}
            />
          ))}
        </div>

        {/* Невидимые зоны переключения слайдов по тапу слева/справа */}
        <button
          type="button"
          onClick={() => setStoryIdx((i) => (i + 2) % 3)}
          className="absolute left-0 top-14 bottom-24 w-1/3 z-10 cursor-pointer"
          aria-label="Предыдущий слайд"
        />
        <button
          type="button"
          onClick={() => setStoryIdx((i) => (i + 1) % 3)}
          className="absolute right-0 top-14 bottom-24 w-1/3 z-10 cursor-pointer"
          aria-label="Следующий слайд"
        />

        {/* Кнопки Назад, совпадение и Поделиться */}
        <div className="relative z-20 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-black/75 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] font-semibold flex items-center gap-1.5">
              {person.isJury ? (
                <>
                  <Trophy className="w-3.5 h-3.5 text-[#A7FC00]" />
                  Жюри Т2
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-[#A7FC00]" />
                  {matchScore}% совпадение
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() => onShare?.(person)}
              className="w-10 h-10 rounded-full bg-black/75 backdrop-blur-md flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
              aria-label="Поделиться профилем"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Контент 2-го и 3-го сторис-слайдов */}
        {storyIdx === 1 && prompts[0] && (
          <div className="relative z-10 my-auto mx-2 rounded-2xl bg-black/65 backdrop-blur-md border border-white/20 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#A7FC00] mb-1">
              {prompts[0].q}
            </p>
            <p className="font-display font-bold text-[15px] leading-snug">{prompts[0].a}</p>
          </div>
        )}
        {storyIdx === 2 && (
          <div className="relative z-10 my-auto mx-2 rounded-2xl bg-black/65 backdrop-blur-md border border-white/20 p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF3495] mb-2">
              Интересы и фокус
            </p>
            <div className="flex flex-wrap gap-1.5">
              {person.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-white text-black text-[11px] font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Нижнее затемнение */}
        <div
          className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 0%, #000000 95%)' }}
        />

        {/* Имя, роль и событие */}
        <div className="relative z-20 mt-auto">
          <h1 className="font-display font-black text-[28px] uppercase leading-tight">
            {person.name}
            {person.isJury ? '' : `, ${person.age}`}
          </h1>
          <p className="text-[13px] text-white/90 mt-1">
            {person.role} · {person.distance}
          </p>

          <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-white text-black text-[12px] font-semibold shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#FF3495]" />
            {person.isJury
              ? `Жюри · ${person.eventTitle}`
              : `Идёт на ${person.eventTitle} · ${person.eventTime}`}
          </div>

          <p className="text-[11px] text-white/70 mt-2">{person.lastActive}</p>
        </div>
      </div>

      {/* Описание, подсказки и кнопки */}
      <div className="flex-1 flex flex-col justify-between px-4 pt-3 pb-6 bg-[#000000]">
        <div>
          <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E8E96] mb-1.5">
            {person.isJury ? 'ЭКСПЕРТИЗА' : 'О СЕБЕ'}
          </p>
          <p className="text-[14px] leading-relaxed text-white/90 mb-4">{person.bio}</p>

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
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">
                {pluralize(person.sharedEvents, ['общее событие', 'общих события', 'общих событий'])}
              </p>
            </div>
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3 text-center">
              <p className="font-display font-extrabold text-[20px] leading-none">
                {person.sharedFriends}
              </p>
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">
                {pluralize(person.sharedFriends, ['общий друг', 'общих друга', 'общих друзей'])}
              </p>
            </div>
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30]/70 p-3 text-center">
              <p className="font-display font-extrabold text-[20px] leading-none text-[#A7FC00]">
                {matchScore}%
              </p>
              <p className="text-[10px] text-[#8E8E96] mt-1.5 leading-tight">совпадение</p>
            </div>
          </div>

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
              <p className="text-[11px] text-[#8E8E96] flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 shrink-0" />
                {person.eventPlace} · {person.arrivalTime}
              </p>
            </div>
          </div>
        </div>

        {/* Нижние 3 полностью рабочие круглые кнопки */}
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
              <span className="text-[10px] text-[#8E8E96]">Назад</span>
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
              <span className="text-[10px] text-white font-semibold">
                {person.isJury ? 'Контакт' : 'Лайк'}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={handleGift}
                className="w-14 h-14 rounded-full bg-[#141416] border border-[#A7FC00]/50 hover:border-[#A7FC00] flex items-center justify-center text-[#A7FC00] active:scale-95 transition-all cursor-pointer"
                aria-label="Подарить ГБ"
              >
                <Gift className="w-5 h-5" />
              </button>
              <span className="text-[10px] text-[#A7FC00]">Подарок</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
