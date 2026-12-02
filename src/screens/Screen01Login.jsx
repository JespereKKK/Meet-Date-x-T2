import { Heart } from 'lucide-react'
import { T2Logo } from '../components/T2Logo'

// Экран 01 · Вход
// По ТЗ все кнопки и карточки ведут сразу на главную карту (02 · Карта · Афиша).
export default function Screen01Login({ onEnterMap }) {
  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white px-4 pt-4 pb-5 overflow-y-auto no-scrollbar">
      {/* Атмосферное верхнее свечение */}
      <div
        className="absolute inset-x-0 top-0 h-72 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 8%, rgba(255, 52, 149, 0.25) 0%, rgba(106, 27, 255, 0.08) 40%, rgba(0, 0, 0, 0) 75%)',
        }}
      />

      <div className="relative z-10">
        {/* Шапка */}
        <div className="flex items-center justify-between mb-6">
          <T2Logo className="w-12 h-9" />
          <div className="px-3.5 py-1.5 rounded-full bg-[#141416] border border-[#2A2A30] text-[11px] font-display font-bold tracking-wider text-white">
            MEET&amp;DATE
          </div>
        </div>

        {/* Главный заголовок */}
        <h1 className="font-display font-black text-[34px] leading-[0.96] uppercase tracking-tight mb-3.5">
          ГОРОД,
          <br />
          ГДЕ ВСЕ
          <br />
          СВОИ
        </h1>

        <p className="text-[14px] leading-snug text-[#8E8E96] max-w-[320px] mb-6">
          Афиша, друзья и знакомства на одной живой карте. Вся связь — на сети t2.
        </p>

        {/* Бенто-сетка фич (кликабельна и ведёт на карту) */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {/* Левая высокая карточка */}
          <button
            type="button"
            onClick={onEnterMap}
            className="relative rounded-[22px] bg-[#141416] border border-[#2A2A30] p-4 text-left flex flex-col justify-between min-h-[248px] overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
          >
            {/* Мягкие градиентные пятна */}
            <div
              className="absolute -right-6 top-14 w-32 h-32 rounded-full blur-xl opacity-55 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #00BFFF, transparent 70%)' }}
            />
            <div
              className="absolute left-2 bottom-2 w-36 h-36 rounded-full blur-xl opacity-65 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #FF3495, transparent 70%)' }}
            />

            <div className="relative z-10">
              <p className="font-display font-extrabold text-[15px] leading-tight uppercase mb-3">
                АФИША
                <br />
                И ТОЛПЫ
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#A7FC00] text-black text-[11px] font-extrabold tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-black" />
                LIVE
              </span>
            </div>

            <p className="relative z-10 text-[12px] leading-snug text-white/90 mt-8">
              Где сейчас людно и что идёт рядом
            </p>
          </button>

          {/* Правая колонка из двух карточек */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onEnterMap}
              className="rounded-[22px] bg-[#141416] border border-[#2A2A30] p-4 text-left flex flex-col justify-between flex-1 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <p className="font-display font-extrabold text-[13px] leading-tight uppercase">
                ДРУЗЬЯ
                <br />
                НА КАРТЕ
              </p>
              <div className="flex items-center -space-x-2 mt-3">
                {[
                  { ch: 'А', bg: 'linear-gradient(135deg, #FF3495, #6A1BFF)' },
                  { ch: 'К', bg: 'linear-gradient(135deg, #00BFFF, #1B2BFF)' },
                  { ch: 'М', bg: 'linear-gradient(135deg, #A7FC00, #00A37A)' },
                  { ch: '+5', bg: 'linear-gradient(135deg, #B5A8FF, #3A2BFF)' },
                ].map((av) => (
                  <span
                    key={av.ch}
                    className="w-8 h-8 rounded-full border-2 border-[#141416] flex items-center justify-center text-[11px] font-bold text-white"
                    style={{ background: av.bg }}
                  >
                    {av.ch}
                  </span>
                ))}
              </div>
            </button>

            <button
              type="button"
              onClick={onEnterMap}
              className="rounded-[22px] bg-[#FF3495] p-4 text-left flex flex-col justify-between flex-1 active:scale-[0.98] transition-transform cursor-pointer shadow-lg shadow-[#FF3495]/25"
            >
              <Heart className="w-6 h-6 text-white fill-white" />
              <p className="font-display font-extrabold text-[12px] leading-tight uppercase text-white mt-3">
                ЗНАКОМСТВА
                <br />
                НА СОБЫТИЯХ
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Кнопки входа */}
      <div className="relative z-10 space-y-2.5">
        <button
          type="button"
          onClick={onEnterMap}
          className="w-full h-12 rounded-2xl bg-white text-black font-semibold text-[15px] active:scale-[0.99] transition-transform cursor-pointer"
        >
          Войти по номеру t2
        </button>

        <button
          type="button"
          onClick={onEnterMap}
          className="w-full h-12 rounded-2xl bg-transparent border border-[#2A2A30] hover:border-white/40 text-white font-semibold text-[15px] active:scale-[0.99] transition-all cursor-pointer"
        >
          Я не абонент t2
        </button>

        <p className="text-[11px] text-[#8E8E96] text-center leading-snug px-2 pt-1">
          Без SIM t2 доступна только афиша. Друзья, знакомства и подарки — для абонентов t2
        </p>
      </div>
    </div>
  )
}
