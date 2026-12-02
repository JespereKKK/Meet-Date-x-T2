import { useState } from 'react'
import { ArrowLeft, Check, Gift, Sparkles, Wallet } from 'lucide-react'

const GB_OPTIONS = [
  { amount: 1, label: '1 ГБ', desc: '3 часа музыки', popular: false },
  { amount: 3, label: '3 ГБ', desc: '2 часа видео', popular: true },
  { amount: 5, label: '5 ГБ', desc: 'вечер сторис', popular: false },
  { amount: 10, label: '10 ГБ', desc: 'целые выходные', popular: false },
]

const MIN_OPTIONS = [
  { amount: 30, label: '30 МИН', desc: 'долгий созвон', popular: false },
  { amount: 60, label: '60 МИН', desc: 'час разговоров', popular: true },
  { amount: 120, label: '120 МИН', desc: 'на пару дней', popular: false },
  { amount: 300, label: '300 МИН', desc: 'на весь месяц', popular: false },
]

const NOTES = ['С тебя кофе', 'Увидимся на событии', 'Просто так']

// Экран 09 · Подарок ГБ и минут
export default function Screen09Gift({
  recipient,
  balanceGb = 24.6,
  balanceMin = 340,
  onBack,
  onSendGift,
}) {
  const [tab, setTab] = useState('gb')
  const [selectedGb, setSelectedGb] = useState(recipient?.defaultAmount || 3)
  const [selectedMin, setSelectedMin] = useState(60)
  const [note, setNote] = useState('Просто так')
  const [sent, setSent] = useState(false)

  const options = tab === 'gb' ? GB_OPTIONS : MIN_OPTIONS
  const selectedAmount = tab === 'gb' ? selectedGb : selectedMin
  const currentBalance = tab === 'gb' ? balanceGb : balanceMin
  const nextBalance = Math.max(0, currentBalance - selectedAmount)
  const insufficient = selectedAmount > currentBalance

  const formattedCurrent =
    tab === 'gb' ? `${currentBalance.toFixed(1).replace('.', ',')} ГБ` : `${currentBalance} мин`
  const formattedNext =
    tab === 'gb' ? `${nextBalance.toFixed(1).replace('.', ',')} ГБ` : `${nextBalance} мин`
  const selectedLabel = tab === 'gb' ? `${selectedAmount} ГБ` : `${selectedAmount} мин`

  const handleConfirm = () => {
    if (sent || insufficient) return
    setSent(true)
    if (onSendGift) {
      onSendGift(tab, selectedAmount, note)
    }
    setTimeout(() => {
      onBack()
    }, 1200)
  }

  return (
    <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center text-white active:scale-95 transition-transform cursor-pointer"
              aria-label="Назад"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h1 className="font-display font-black text-[18px] uppercase tracking-wide leading-none">
                ПОДАРОК
              </h1>
              <p className="text-[10px] text-[#8E8E96] mt-1">ГБ или минуты</p>
            </div>
            <div className="w-10" />
          </div>

          <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-[16px] overflow-hidden shrink-0"
                style={{
                  background: recipient?.gradient || 'linear-gradient(135deg, #FF3495, #6A1BFF)',
                }}
              >
                {recipient?.photo ? (
                  <img
                    src={recipient.photo}
                    alt={recipient.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  recipient?.initial || 'М'
                )}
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

          <div className="flex items-center justify-center my-4">
            <div
              className="w-28 h-28 rounded-[26px] border-2 border-[#FF3495] flex flex-col items-center justify-center -rotate-6 shadow-2xl"
              style={{
                background: 'linear-gradient(145deg, #FAFAFC 0%, #9A9AA2 55%, #2A2A30 100%)',
                boxShadow: '0 0 40px rgba(255, 52, 149, 0.35)',
              }}
            >
              <Sparkles className="w-4 h-4 text-[#242428]/60 mb-1" />
              <span className="font-display font-black text-[32px] text-[#242428] tracking-tight leading-none">
                {tab === 'gb' ? 'GB' : 'MIN'}
              </span>
              <span className="font-display font-bold text-[9px] text-[#242428]/60 tracking-[0.2em] mt-1">
                T2 GIFT
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 rounded-full bg-[#141416] border border-[#2A2A30] p-1 mb-4">
            <button
              type="button"
              onClick={() => setTab('gb')}
              className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                tab === 'gb' ? 'bg-white text-black shadow-md' : 'text-[#8E8E96]'
              }`}
            >
              Гигабайты
            </button>
            <button
              type="button"
              onClick={() => setTab('min')}
              className={`py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                tab === 'min' ? 'bg-white text-black shadow-md' : 'text-[#8E8E96]'
              }`}
            >
              Минуты
            </button>
          </div>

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
                  className={`relative rounded-2xl p-3.5 text-left transition-all cursor-pointer border ${
                    active
                      ? 'bg-white text-black border-white'
                      : 'bg-[#141416] text-white border-[#2A2A30] hover:border-white/30'
                  }`}
                >
                  {opt.popular && (
                    <span
                      className={`absolute -top-2 right-3 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                        active ? 'bg-[#FF3495] text-white' : 'bg-[#A7FC00] text-black'
                      }`}
                    >
                      Хит
                    </span>
                  )}
                  <p className="font-display font-extrabold text-[18px]">{opt.label}</p>
                  <p className={`text-[12px] mt-1 ${active ? 'text-black/65' : 'text-[#8E8E96]'}`}>
                    {opt.desc}
                  </p>
                </button>
              )
            })}
          </div>

          <p className="text-[10px] font-bold tracking-wider uppercase text-[#8E8E96] mb-2">
            Записка к подарку
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {NOTES.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setNote(preset)}
                className={`px-3 py-1.5 rounded-full text-[12px] border transition-all cursor-pointer ${
                  note === preset
                    ? 'bg-[#FF3495] border-[#FF3495] text-white font-semibold'
                    : 'bg-[#141416] border-[#2A2A30] text-[#8E8E96] hover:text-white'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3.5 mb-5">
            <div className="flex items-center justify-between text-[13px] mb-2">
              <span className="text-[#8E8E96] flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" />
                Ваш остаток
              </span>
              <span className="font-display font-bold text-white">{formattedCurrent}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#2A2A30] overflow-hidden flex mb-2">
              <div
                className="h-full bg-[#A7FC00] transition-all"
                style={{
                  width: `${Math.max(4, Math.min(100, (nextBalance / Math.max(1, currentBalance)) * 88))}%`,
                }}
              />
              <div className="h-full bg-[#FF3495] transition-all" style={{ width: '12%' }} />
            </div>
            <p className={`text-[12px] ${insufficient ? 'text-[#FF5A5A]' : 'text-[#8E8E96]'}`}>
              {insufficient
                ? `Недостаточно ${tab === 'gb' ? 'гигабайт' : 'минут'} для подарка`
                : `После подарка останется ${formattedNext}`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={sent || insufficient}
          className={`w-full h-[52px] rounded-2xl font-semibold text-[15px] transition-all flex items-center justify-center gap-2 ${
            sent
              ? 'bg-[#A7FC00] text-black'
              : insufficient
                ? 'bg-[#2A2A30] text-[#5E5E66] cursor-not-allowed'
                : 'bg-[#FF3495] text-white hover:bg-[#ff49a1] active:scale-[0.99] cursor-pointer'
          }`}
        >
          <Gift className="w-4 h-4" />
          {sent ? `Отправлено (${selectedLabel}) ✓` : `Подарить ${selectedLabel}`}
        </button>
      </div>

      {sent && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-6">
          <div className="w-full rounded-[28px] bg-[#141416] border border-[#2A2A30] p-6 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#A7FC00] mx-auto flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-black stroke-[3]" />
            </div>
            <h2 className="font-display font-black text-[22px] uppercase mb-2">Отправлено</h2>
            <p className="text-[13px] text-[#8E8E96] mb-1">
              {selectedLabel} · получатель: {recipient?.name || 'друг'}
            </p>
            <p className="text-[12px] text-white/80 mb-4">«{note}»</p>
            <p className="text-[10px] text-[#5E5E66]">Возвращаемся назад…</p>
          </div>
        </div>
      )}
    </div>
  )
}
