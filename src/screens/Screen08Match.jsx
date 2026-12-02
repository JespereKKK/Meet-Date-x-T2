import { useState } from 'react'
import {
  Check,
  ChevronRight,
  Clock,
  Gift,
  Heart,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { T2Logo } from '../components/T2Logo'

const CONFETTI = [
  { left: '7%', top: '13%', size: 8, color: '#FF3495', rotate: 18 },
  { left: '18%', top: '8%', size: 6, color: '#A7FC00', rotate: -24 },
  { left: '31%', top: '16%', size: 7, color: '#00BFFF', rotate: 42 },
  { left: '84%', top: '11%', size: 9, color: '#FFD43D', rotate: -12 },
  { left: '91%', top: '21%', size: 6, color: '#FF3495', rotate: 30 },
  { left: '12%', top: '31%', size: 5, color: '#B5A8FF', rotate: -36 },
  { left: '88%', top: '34%', size: 7, color: '#A7FC00', rotate: 12 },
  { left: '5%', top: '48%', size: 6, color: '#FF8A3D', rotate: 55 },
  { left: '94%', top: '52%', size: 5, color: '#00BFFF', rotate: -18 },
  { left: '16%', top: '66%', size: 8, color: '#FF3495', rotate: 24 },
  { left: '82%', top: '69%', size: 6, color: '#FFD43D', rotate: -42 },
]

// Экран 08 · Мэтч (полностью интерактивный)
export default function Screen08Match({
  person,
  onExit,
  onOpenGift,
  onCallPerson,
  onChatPerson,
  onShowToast,
}) {
  const [meetingProposed, setMeetingProposed] = useState(false)

  if (!person) return null

  const handleGift = () => {
    onOpenGift({
      name: person.name,
      fullName: person.name,
      initial: person.initial,
      photo: person.photo,
      gradient: person.gradient,
      phone: person.phone,
      defaultAmount: 1,
    })
  }

  const matchScore = person.matchScore ?? 87
  const arrival = person.arrivalTime?.replace('будет к ', '') ?? ''

  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white px-4 pt-4 pb-6 overflow-y-auto no-scrollbar">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 26%, rgba(255, 52, 149, 0.28) 0%, rgba(106, 27, 255, 0.13) 38%, rgba(0, 0, 0, 0) 70%)',
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {CONFETTI.map((piece, idx) => (
          <span
            key={idx}
            className="absolute rounded-[2px] opacity-70"
            style={{
              left: piece.left,
              top: piece.top,
              width: piece.size,
              height: piece.size * 0.55,
              background: piece.color,
              transform: `rotate(${piece.rotate}deg)`,
            }}
          />
        ))}
      </div>

      {/* Шапка */}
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

      {/* Центр */}
      <div className="relative z-10 flex flex-col items-center text-center my-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141416] border border-[#2A2A30] text-[10px] font-semibold text-[#A7FC00] uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          {person.isJury ? 'Контакт установлен' : `${matchScore}% совпадение`}
        </div>

        <h1 className="font-display font-black text-[38px] leading-[0.92] uppercase mb-6">
          ЭТО
          <br />
          МЭТЧ
        </h1>

        <div className="relative flex items-center justify-center mb-5">
          <div className="absolute -inset-6 rounded-full bg-[#FF3495]/15 blur-2xl" />
          <div
            className="relative w-26 h-26 rounded-full border-4 border-white flex items-center justify-center font-display font-black text-[34px] -mr-3 shadow-xl"
            style={{ background: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)' }}
          >
            Т
          </div>
          <div
            className="relative w-26 h-26 rounded-full border-4 border-white flex items-center justify-center font-display font-black text-[34px] -ml-3 shadow-xl overflow-hidden"
            style={{ background: person.gradient }}
          >
            {person.photo ? (
              <img src={person.photo} alt={person.name} className="w-full h-full object-cover" />
            ) : (
              person.initial
            )}
          </div>
          <div className="absolute -bottom-2 w-10 h-10 rounded-full bg-[#FF3495] border-4 border-black flex items-center justify-center shadow-lg">
            <Heart className="w-4 h-4 text-white fill-white" />
          </div>
        </div>

        <p className="text-[14px] text-white/85 max-w-[280px] leading-snug">
          Вы и {person.name} на «{person.eventTitle}» · {person.eventTime}
        </p>
      </div>

      {/* Карточка события */}
      <div className="relative z-10 rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl relative overflow-hidden shrink-0"
            style={{ background: person.gradient }}
          >
            <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-black" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold text-[#A7FC00] uppercase tracking-wider">
              {person.eventTime}
            </p>
            <p className="font-semibold text-[13px] truncate">{person.eventFullTitle}</p>
            <p className="text-[11px] text-[#8E8E96] flex items-center gap-1 mt-0.5 truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              {person.eventPlace}
              {arrival ? ` · ${arrival}` : ''}
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#1E1E22] border border-[#2A2A30] flex items-center justify-center text-[#8E8E96] shrink-0">
            <Clock className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Все кнопки внизу интерактивны */}
      <div className="relative z-10 space-y-2.5">
        <button
          type="button"
          onClick={handleGift}
          className="w-full h-[50px] rounded-2xl bg-[#FF3495] text-white font-semibold text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-[#FF3495]/25 active:scale-[0.99] transition-all cursor-pointer"
        >
          <Gift className="w-[18px] h-[18px]" />
          Подарить 1 ГБ
        </button>

        <button
          type="button"
          onClick={() => {
            const next = !meetingProposed
            setMeetingProposed(next)
            onShowToast?.(
              next
                ? `Приглашение на встречу отправлено (${person.eventPlace})`
                : 'Предложение о встрече отменено',
            )
          }}
          className={`w-full rounded-2xl border p-3 flex items-center justify-between text-left cursor-pointer active:scale-[0.99] transition-all ${
            meetingProposed
              ? 'bg-[#A7FC00]/15 border-[#A7FC00]'
              : 'bg-[#141416] border-[#2A2A30] hover:border-white/30'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl relative overflow-hidden shrink-0 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FF3495, #6A1BFF)' }}
            >
              {meetingProposed ? (
                <Check className="w-5 h-5 text-white stroke-[3]" />
              ) : (
                <div className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-black" />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-[14px]">
                {meetingProposed ? 'Встреча предложена ✓' : 'Предложить встречу'}
              </p>
              <p className="text-[12px] text-[#8E8E96] truncate">
                {person.eventPlace}
                {arrival ? ` · ${arrival}` : ''}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#8E8E96] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => onCallPerson?.(person)}
          className="w-full h-12 rounded-2xl bg-white text-black font-semibold text-[14px] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] transition-transform"
        >
          <Phone className="w-4 h-4" />
          Позвонить
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onChatPerson?.(person)}
            className="h-12 rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-white/30 text-white font-semibold text-[14px] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <MessageSquare className="w-4 h-4" />
            Написать SMS
          </button>

          <button
            type="button"
            onClick={() => onChatPerson?.(person)}
            className="h-12 rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-[#FF3495] text-white font-semibold text-[14px] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <Heart className="w-4 h-4 text-[#FF3495]" />
            В чат
          </button>
        </div>

        <p className="text-[11px] text-[#8E8E96] text-center pt-1">
          Звонки и SMS внутри сети t2 — без расхода пакета
        </p>
      </div>
    </div>
  )
}
