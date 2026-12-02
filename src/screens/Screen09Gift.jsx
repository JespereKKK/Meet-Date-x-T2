import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'

const GB_OPTIONS = [
  { amount: 1, label: '1 ГБ', desc: '3 часа музыки' },
  { amount: 3, label: '3 ГБ', desc: '2 часа видео' },
  { amount: 5, label: '5 ГБ', desc: 'вечер сторис' },
  { amount: 10, label: '10 ГБ', desc: 'целые выходные' },
]

const MIN_OPTIONS = [
  { amount: 30, label: '30 МИН', desc: 'долгий созвон' },
  { amount: 60, label: '60 МИН', desc: 'час разговоров' },
  { amount: 120, label: '120 МИН', desc: 'на пару дней' },
  { amount: 300, label: '300 МИН', desc: 'на весь месяц' },
]

// Экран 09 · Подарок ГБ и минут
export default function Screen09Gift({
  recipient,
  balanceGb = 24.6,
  balanceMin = 340,
  onBack,
  onSendGift,
}) {
  const [tab, setTab] = useState('gb') // 'gb' | 'min'
  const [selectedGb, setSelectedGb] = useState(3)
  const [selectedMin, setSelectedMin] = useState(60)
  const [sent, setSent] = useState(false)

  const options = tab === 'gb' ? GB_OPTIONS : MIN_OPTIONS
  const selectedAmount = tab === 'gb' ? selectedGb : selectedMin
  const currentBalance = tab === 'gb' ? balanceGb : balanceMin
  const nextBalance = Math.max(0, +(currentBalance - selectedAmount).toFixed(1))

  const formattedCurrent =
    tab === 'gb' ? `${currentBalance.toFixed(1).replace('.', ',')} ГБ` : `${currentBalance} мин`
  const formattedNext =
    tab === 'gb' ? `${nextBalance.toFixed(1).replace('.', ',')} ГБ` : `${nextBalance} мин`
  const selectedLabel = tab === 'gb' ? `${selectedAmount} ГБ` : `${selectedAmount} мин`

  const handleConfirm = () => {
    setSent(true)
    if (onSendGift) {
      onSendGift(tab, selectedAmount)
    }
    setTimeout(() => {
      onBack()
    }, 900)
  }

  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white px-4 pt-4 pb-6 overflow-y-auto no-scrollbar">
      <div>
        {/* Шапка */}
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-black text-[18px] uppercase tracking-wide">
            ПОДАРОК
          </h1>
          <div className="w-10" />
        </div>

        {/* Получатель */}
        <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-[16px]"
              style={{
                background: recipient?.gradient || 'linear-gradient(135deg, #FF3495, #6A1BFF)',
              }}
            >
              {recipient?.initial || 'М'}
            </div>
            <div>
              <p className="font-semibold text-[14px]">{recipient?.name || 'Маша'}</p>
              <p className="text-[12px] text-[#8E8E96]">
                {recipient?.phone || '+7 9•• •••-42-17'} · абонент t2
              </p>
            </div>
          </div>
          <div className="w-7 h-7 rounded-full bg-[#A7FC00] flex items-center justify-center">
            <Check className="w-4 h-4 text-black stroke-[3]" />
          </div>
        </div>

        {/* 3D-плашка GB / MIN */}
        <div className="flex items-center justify-center my-4">
          <div
            className="w-28 h-28 rounded-[26px] border-2 border-[#FF3495] flex items-center justify-center -rotate-6 shadow-2xl"
            style={{
              background: 'linear-gradient(145deg, #FAFAFC 0%, #9A9AA2 55%, #2A2A30 100%)',
              boxShadow: '0 0 40px rgba(255, 52, 149, 0.35)',
            }}
          >
            <span className="font-display font-black text-[34px] text-[#242428] tracking-tight">
              {tab === 'gb' ? 'GB' : 'MIN'}
            </span>
          </div>
        </div>

        {/* Переключатель Гигабайты / Минуты */}
        <div className="grid grid-cols-2 rounded-full bg-[#141416] border border-[#2A2A30] p-1 mb-4">
          <button
            type="button"
            onClick={() => setTab('gb')}
            className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
              tab === 'gb' ? 'bg-white text-black' : 'text-[#8E8E96]'
            }`}
          >
            Гигабайты
          </button>
          <button
            type="button"
            onClick={() => setTab('min')}
            className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
              tab === 'min' ? 'bg-white text-black' : 'text-[#8E8E96]'
            }`}
          >
            Минуты
          </button>
        </div>

        {/* 4 варианта пакетов */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {options.map((opt) => {
            const active = selectedAmount === opt.amount
            return (
              <button
                key={opt.amount}
                type="button"
                onClick={() =>
                  tab === 'gb' ? setSelectedGb(opt.amount) : setSelectedMin(opt.amount)
                }
                className={`rounded-2xl p-3.5 text-left transition-all cursor-pointer border ${
                  active
                    ? 'bg-white text-black border-white'
                    : 'bg-[#141416] text-white border-[#2A2A30] hover:border-white/30'
                }`}
              >
                <p className="font-display font-extrabold text-[18px]">{opt.label}</p>
                <p className={`text-[12px] mt-1 ${active ? 'text-black/65' : 'text-[#8E8E96]'}`}>
                  {opt.desc}
                </p>
              </button>
            )
          })}
        </div>

        {/* Остаток */}
        <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3.5 mb-5">
          <div className="flex items-center justify-between text-[13px] mb-2">
            <span className="text-[#8E8E96]">Ваш остаток</span>
            <span className="font-display font-bold text-white">{formattedCurrent}</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#2A2A30] overflow-hidden flex mb-2">
            <div
              className="h-full bg-[#A7FC00] transition-all"
              style={{
                width: `${Math.max(10, (nextBalance / Math.max(1, currentBalance)) * 80)}%`,
              }}
            />
            <div className="h-full bg-[#FF3495]" style={{ width: '12%' }} />
          </div>
          <p className="text-[12px] text-[#8E8E96]">После подарка останется {formattedNext}</p>
        </div>
      </div>

      {/* Кнопка подарить */}
      <button
        type="button"
        onClick={handleConfirm}
        disabled={sent}
        className={`w-full h-13 rounded-2xl font-semibold text-[15px] transition-all cursor-pointer ${
          sent
            ? 'bg-[#A7FC00] text-black'
            : 'bg-[#FF3495] text-white hover:bg-[#ff49a1] active:scale-[0.99]'
        }`}
      >
        {sent ? `Отправлено (${selectedLabel}) ✓` : `Подарить ${selectedLabel}`}
      </button>
    </div>
  )
}
