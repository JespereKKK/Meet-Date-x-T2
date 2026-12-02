import { useState } from 'react'
import { Check, ChevronRight, Eye, Gift, Ghost, Heart, Shuffle, Smartphone } from 'lucide-react'
import { TabBar } from '../components/TabBar'
import { T2Logo } from '../components/T2Logo'

const VISIBILITY_MODES = ['Только друзья', 'Друзья и участники событий', 'Никто']

// Экран 10 · Мой профиль (полностью интерактивный)
export default function Screen10Profile({
  balanceGb = 24.6,
  balanceMin = 340,
  isSubscriber = true,
  ghostMode = false,
  datingVisible = true,
  joinedCount = 0,
  onToggleGhostMode,
  onToggleDatingVisible,
  onShuffleSession,
  onShowToast,
  onSelectTab,
}) {
  const [audienceTab, setAudienceTab] = useState('friends')
  const [visibilityIdx, setVisibilityIdx] = useState(0)

  const formattedGb = balanceGb.toFixed(1).replace('.', ',')

  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white overflow-hidden">
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 no-scrollbar">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-display font-black text-[24px] uppercase tracking-tight">ПРОФИЛЬ</h1>
          <button
            type="button"
            onClick={() => {
              onShuffleSession?.()
              onShowToast?.('Локации и события на карте перемешаны')
            }}
            className="h-9 px-3 rounded-full bg-[#141416] border border-[#2A2A30] hover:border-white/30 flex items-center gap-1.5 text-[11px] font-semibold text-[#A7FC00] cursor-pointer active:scale-95"
            title="Перемешать события и друзей на карте"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Обновить карту
          </button>
        </div>

        <div className="flex items-center gap-3.5 mb-5">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center font-display font-black text-[22px] shrink-0"
            style={{ background: 'linear-gradient(135deg, #00BFFF 0%, #1B2BFF 100%)' }}
          >
            Т
          </div>
          <div>
            <p className="font-display font-extrabold text-[18px] uppercase leading-tight">
              ТИМУР, 21
            </p>
            <p className="text-[12px] text-[#8E8E96] mt-0.5">
              @timur · {ghostMode ? 'скрыт с карты' : 'видят 24 друга'} · событий: {joinedCount}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 rounded-full bg-[#141416] border border-[#2A2A30] p-1 mb-3">
          <button
            type="button"
            onClick={() => setAudienceTab('friends')}
            className={`py-2 rounded-full text-[12px] font-semibold text-center cursor-pointer transition-all ${
              audienceTab === 'friends' ? 'bg-white text-black' : 'text-[#8E8E96]'
            }`}
          >
            Для друзей
          </button>
          <button
            type="button"
            onClick={() => setAudienceTab('dating')}
            className={`py-2 rounded-full text-[12px] font-semibold text-center cursor-pointer transition-all ${
              audienceTab === 'dating' ? 'bg-white text-black' : 'text-[#8E8E96]'
            }`}
          >
            Для знакомств
          </button>
        </div>

        <p className="text-[12px] text-[#8E8E96] leading-snug mb-4">
          {audienceTab === 'friends'
            ? 'Друзья видят ник, статус, заряд батареи и геопозицию в сотах.'
            : 'В знакомствах видны только анкета, возраст и интересы — и только на общих событиях.'}
        </p>

        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="rounded-2xl bg-[#0B0B0D] border border-[#FF3495] p-3.5 flex flex-col justify-between min-h-[146px]">
            <T2Logo className="w-10 h-7" />
            <div>
              <p className="font-display font-extrabold text-[13px] uppercase mb-1.5">
                {isSubscriber ? 'АБОНЕНТ t2' : 'ГОСТЬ t2'}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-white/90">
                <span className="w-4 h-4 rounded-full bg-[#A7FC00] flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                </span>
                {isSubscriber ? 'Полный доступ' : 'Демо-доступ'}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 flex-1 flex flex-col justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-extrabold text-[22px] leading-none">
                  {formattedGb}
                </span>
                <span className="text-[12px] text-[#8E8E96]">ГБ</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#2A2A30] overflow-hidden mt-2">
                <div
                  className="h-full bg-[#A7FC00] rounded-full transition-all"
                  style={{ width: `${Math.min(100, (balanceGb / 30) * 100)}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] p-3 flex-1 flex flex-col justify-between">
              <div className="flex items-baseline gap-1.5">
                <span className="font-display font-extrabold text-[22px] leading-none">
                  {balanceMin}
                </span>
                <span className="text-[12px] text-[#8E8E96]">мин</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#2A2A30] overflow-hidden mt-2">
                <div
                  className="h-full bg-[#00BFFF] rounded-full transition-all"
                  style={{ width: `${Math.min(100, (balanceMin / 500) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Интерактивные настройки приватности */}
        <div className="rounded-2xl bg-[#141416] border border-[#2A2A30] divide-y divide-[#2A2A30] mb-4">
          <button
            type="button"
            onClick={onToggleGhostMode}
            className="w-full p-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Ghost className={`w-4 h-4 ${ghostMode ? 'text-[#FF3495]' : 'text-white/85'}`} />
              <div>
                <p className="text-[13px] font-semibold">Режим призрака</p>
                <p className="text-[11px] text-[#8E8E96]">
                  {ghostMode ? 'Вы скрыты с карты' : 'Скрыть меня с карты'}
                </p>
              </div>
            </div>
            <div
              className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-all ${
                ghostMode ? 'bg-[#FF3495] justify-end' : 'bg-[#2A2A30] justify-start'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-white" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = (visibilityIdx + 1) % VISIBILITY_MODES.length
              setVisibilityIdx(next)
              onShowToast?.(`Видимость: ${VISIBILITY_MODES[next]}`)
            }}
            className="w-full p-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Eye className="w-4 h-4 text-white/85" />
              <div>
                <p className="text-[13px] font-semibold">Кто видит меня</p>
                <p className="text-[11px] text-[#8E8E96]">{VISIBILITY_MODES[visibilityIdx]}</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8E8E96]" />
          </button>

          <button
            type="button"
            onClick={onToggleDatingVisible}
            className="w-full p-3.5 flex items-center justify-between text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Heart className={`w-4 h-4 ${datingVisible ? 'text-[#FF3495]' : 'text-white/85'}`} />
              <div>
                <p className="text-[13px] font-semibold">Знакомства</p>
                <p className="text-[11px] text-[#8E8E96]">
                  {datingVisible ? 'Только на событиях' : 'Отключены'}
                </p>
              </div>
            </div>
            <div
              className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-all ${
                datingVisible ? 'bg-[#FF3495] justify-end' : 'bg-[#2A2A30] justify-start'
              }`}
            >
              <div className="w-5 h-5 rounded-full bg-white" />
            </div>
          </button>
        </div>

        <p className="text-[11px] font-bold tracking-wider uppercase text-[#8E8E96] mb-2">
          ПРЕДЛОЖЕНИЯ t2
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onShowToast?.('Ссылка на 30-дневную eSIM за 0 ₽ скопирована ✓')}
            className="rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-white/30 p-3 flex items-center gap-2.5 text-left cursor-pointer active:scale-[0.98]"
          >
            <Smartphone className="w-4 h-4 text-white/80 shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold leading-tight truncate">eSIM для друга</p>
              <p className="text-[10px] text-[#8E8E96]">за 0 ₽</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onShowToast?.('Посещайте события на карте и получайте +5 ГБ к тарифу')
              onSelectTab('afisha')
            }}
            className="rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-[#A7FC00]/50 p-3 flex items-center gap-2.5 text-left cursor-pointer active:scale-[0.98]"
          >
            <Gift className="w-4 h-4 text-[#A7FC00] shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] font-semibold leading-tight truncate">+5 ГБ за событие</p>
              <p className="text-[10px] text-[#8E8E96]">каждый поход</p>
            </div>
          </button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-2 bg-gradient-to-t from-black via-black/90 to-transparent">
        <TabBar activeTab="profile" onSelectTab={onSelectTab} />
      </div>
    </div>
  )
}
