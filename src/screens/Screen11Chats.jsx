import { useState } from 'react'
import { ArrowLeft, Send, Trophy } from 'lucide-react'
import { TabBar } from '../components/TabBar'

export default function Screen11Chats({
  chats,
  activeChatId,
  onSelectChat,
  onSendMessage,
  onSelectTab,
}) {
  const [draft, setDraft] = useState('')
  const activeChat = chats.find((c) => c.id === activeChatId) || null

  const handleSend = (e) => {
    e.preventDefault()
    if (!draft.trim() || !activeChat) return
    onSendMessage(activeChat.id, draft.trim())
    setDraft('')
  }

  if (activeChat) {
    return (
      <div className="relative flex flex-col w-full h-full bg-[#000000] text-white overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#2A2A30] bg-[#0B0B0D]">
          <button
            type="button"
            onClick={() => onSelectChat(null)}
            className="w-9 h-9 rounded-full bg-[#141416] border border-[#2A2A30] flex items-center justify-center cursor-pointer active:scale-95"
            aria-label="К списку чатов"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-[15px] overflow-hidden shrink-0"
            style={{ background: activeChat.gradient }}
          >
            {activeChat.photo ? (
              <img src={activeChat.photo} alt={activeChat.name} className="w-full h-full object-cover" />
            ) : (
              activeChat.initial
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[14px] truncate">{activeChat.name}</p>
            <p className="text-[11px] text-[#A7FC00] truncate">{activeChat.subtitle}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2.5 no-scrollbar">
          {activeChat.messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                  msg.fromMe
                    ? 'bg-[#FF3495] text-white rounded-br-sm'
                    : 'bg-[#141416] border border-[#2A2A30] text-white/95 rounded-bl-sm'
                }`}
              >
                <p>{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 text-right ${
                    msg.fromMe ? 'text-white/75' : 'text-[#8E8E96]'
                  }`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Быстрые ответы + форма отправки */}
        <div className="px-4 pb-4 pt-2 border-t border-[#2A2A30] bg-[#0B0B0D]">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-2.5">
            {['Уже иду на площадку!', 'Встретимся у входа?', 'Скинул 1 ГБ 😉'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => onSendMessage(activeChat.id, quick)}
                className="px-3 py-1 rounded-full bg-[#141416] border border-[#2A2A30] text-[11px] text-white/90 shrink-0 cursor-pointer hover:border-[#FF3495]"
              >
                {quick}
              </button>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Написать сообщение…"
              className="flex-1 h-11 rounded-full bg-[#141416] border border-[#2A2A30] px-4 text-[13px] text-white placeholder:text-[#8E8E96] focus:outline-none focus:border-[#FF3495]"
            />
            <button
              type="submit"
              className="w-11 h-11 rounded-full bg-[#FF3495] flex items-center justify-center text-white cursor-pointer active:scale-95 shrink-0"
              aria-label="Отправить"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex flex-col justify-between w-full h-full bg-[#000000] text-white overflow-hidden">
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 no-scrollbar">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-display font-black text-[24px] uppercase tracking-tight">ЧАТЫ</h1>
          <span className="px-3 py-1 rounded-full bg-[#141416] border border-[#2A2A30] text-[11px] text-[#A7FC00] font-semibold">
            Внутри t2 бесплатно
          </span>
        </div>

        <div className="space-y-2.5">
          {chats.map((chat) => {
            const last = chat.messages[chat.messages.length - 1]
            return (
              <button
                key={chat.id}
                type="button"
                onClick={() => onSelectChat(chat.id)}
                className="w-full rounded-2xl bg-[#141416] border border-[#2A2A30] hover:border-white/25 p-3 flex items-center gap-3 text-left cursor-pointer active:scale-[0.99] transition-all"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-[17px] overflow-hidden shrink-0"
                  style={{ background: chat.gradient }}
                >
                  {chat.photo ? (
                    <img src={chat.photo} alt={chat.name} className="w-full h-full object-cover" />
                  ) : chat.isEventChat ? (
                    <Trophy className="w-5 h-5 text-white" />
                  ) : (
                    chat.initial
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[14px] truncate">{chat.name}</p>
                    <span className="text-[11px] text-[#8E8E96] shrink-0">{last?.time}</span>
                  </div>
                  <p className="text-[12px] text-[#8E8E96] truncate mt-0.5">
                    {last?.fromMe ? `Вы: ${last.text}` : last?.text}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-2 bg-gradient-to-t from-black via-black/90 to-transparent">
        <TabBar activeTab="chats" onSelectTab={onSelectTab} />
      </div>
    </div>
  )
}
