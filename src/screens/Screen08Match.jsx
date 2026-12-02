import { ChevronRight, Heart, X } from 'lucide-react'
import { T2Logo } from '../components/T2Logo'

// Экран 08 · Мэтч
// Контракт: кликабельны ТОЛЬКО кнопка «Выйти (×)» (onExit) и «Подарить 1 ГБ» (onOpenGift).
// Всё остальное окружение («Предложить встречу», «Позвонить», «Написать SMS») — НЕ кликабельно.
export default function Screen08Match({ person, onExit, onOpenGift }) {
  if (!person) return null

  const handleGift = () => {
    onOpenGift({
      name: person.name,
      fullName: person.name,
      initial: person.initial,
      gradient: person.gradient,
      phone: person.phone,
    })
  }

  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white px-4 pt-4 pb-6 overflow-y-auto no-scrollbar">
      {/* Мягкое розовое свечение на фоне */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, rgba(255, 52, 149, 0.25) 0%, rgba(106, 27, 255, 0.12) 38%, rgba(0, 0, 0, 0) 70%)',
        }}
      />

      {/* Верхняя строка: лого + кнопка выйти */}
      <div className="relative z-10 flex items-center justify-between">
        <T2Logo className="w-10 h-7" />
        <button
          type="button"
          onClick={onExit}
          className="w-10 h-10 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
          aria-label="Выйти"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Центр: ЭТО МЭТЧ + два кружка */}
      <div className="relative z-10 flex flex-col items-center text-center my-4">
        <h1 className="font-display font-black text-[38px] leading-[0.95] uppercase mb-7">
          ЭТО
          <br />
          МЭТЧ
        </h1>

        <div className="relative flex items-center justify-center mb-6">
          <div
            className="w-28 h-28 rounded-full border-4 border-white flex items-center justify-center font-display font-black text-[36px] -mr-3 shadow-xl"
            style={{ background: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)' }}
          >
            Т
          </div>
          <div
            className="w-28 h-28 rounded-full border-4 border-white flex items-center justify-center font-display font-black text-[36px] -ml-3 shadow-xl"
            style={{ background: person.gradient }}
          >
            {person.initial}
          </div>
          <div className="absolute -bottom-2 w-11 h-11 rounded-full bg-[#FF3495] border-4 border-black flex items-center justify-center shadow-lg">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
        </div>

        <p className="text-[14px] text-white/85 max-w-[260px] leading-snug">
          Вы с {person.name} идёте на {person.eventTitle} {person.eventTime}
        </p>
      </div>

      {/* Нижний блок кнопок */}
      <div className="relative z-10 space-y-2.5">
        {/* Предложить встречу — декоративное */}
        <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 flex items-center justify-between cursor-default select-none">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl relative overflow-hidden shrink-0"
              style={{ background: 'linear-gradient(135deg, #FF3495, #6A1BFF)' }}
            >
              <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-black" />
            </div>
            <div>
              <p className="font-semibold text-[14px]">Предложить встречу</p>
              <p className="text-[12px] text-[#8E8E96]">
                {person.eventPlace} · у бара · {person.arrivalTime.replace('будет к ', '')}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8E8E96]" />
        </div>

        {/* Позвонить — не кликабельно */}
        <div className="w-full h-12 rounded-2xl bg-white text-black font-semibold text-[14px] flex items-center justify-center cursor-default select-none">
          Позвонить
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {/* Написать SMS — не кликабельно */}
          <div className="h-12 rounded-2xl bg-[#141416] border border-[#2A2A30] text-white font-semibold text-[14px] flex items-center justify-center cursor-default select-none">
            Написать SMS
          </div>

          {/* Подарить — КЛИКАБЕЛЬНО (переход на экран 09) */}
          <button
            type="button"
            onClick={handleGift}
            className="h-12 rounded-2xl bg-[#141416] border border-[#FF3495]/60 hover:border-[#FF3495] text-white font-semibold text-[14px] flex items-center justify-center active:scale-[0.98] transition-all cursor-pointer"
          >
            Подарить 1 ГБ
          </button>
        </div>

        <p className="text-[11px] text-[#8E8E96] text-center pt-1">
          Звонки и SMS внутри сети t2 — без расхода пакета
        </p>
      </div>
    </div>
  )
}
