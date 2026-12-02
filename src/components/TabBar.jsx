import { Heart, Map, MessageSquare, User, Users } from 'lucide-react'

const ITEMS = [
  { id: 'afisha', label: 'Карта', icon: Map, clickable: true },
  { id: 'friends', label: 'Друзья', icon: Users, clickable: true },
  { id: 'dating', label: 'Знакомства', icon: Heart, clickable: true },
  { id: 'chats', label: 'Чаты', icon: MessageSquare, clickable: false },
  { id: 'profile', label: 'Профиль', icon: User, clickable: true },
]

export function TabBar({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="Основная навигация"
      className="w-full rounded-[30px] bg-[#141416]/95 backdrop-blur-xl border border-[#2A2A30] px-2 py-1.5 shadow-2xl"
    >
      <div className="grid grid-cols-5 items-center gap-0.5">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          if (!item.clickable) {
            return (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl text-[#5E5E66] cursor-default select-none"
              >
                <Icon className="w-[18px] h-[18px] mb-1 stroke-[1.8]" />
                <span className="text-[10px] font-medium leading-none">{item.label}</span>
              </div>
            )
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#25252B] text-white'
                  : 'text-[#8E8E96] hover:text-white active:scale-95'
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] mb-1 ${
                  isActive ? 'stroke-[2.3] text-white' : 'stroke-[1.8]'
                }`}
              />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
