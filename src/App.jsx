import { useRef, useState } from 'react'
import { PhoneOff, Wifi } from 'lucide-react'
import { generateSessionData } from './data/mockData'
import Screen01Login from './screens/Screen01Login'
import MapWorkspace from './screens/MapWorkspace'
import Screen03Event from './screens/Screen03Event'
import Screen05Friend from './screens/Screen05Friend'
import Screen07DatingCard from './screens/Screen07DatingCard'
import Screen08Match from './screens/Screen08Match'
import Screen09Gift from './screens/Screen09Gift'
import Screen10Profile from './screens/Screen10Profile'
import Screen11Chats from './screens/Screen11Chats'

function buildInitialChats(session) {
  const hack = session.events.find((e) => e.isHackathon) || session.events[0]
  const firstFriend = session.friends[0]
  const secondFriend = session.friends[1]
  const jury = session.datingProfiles.find((p) => p.isJury)

  return [
    {
      id: 'chat-hackathon',
      isEventChat: true,
      name: hack ? hack.shortTitle : 'Кейс-хакатон Т2',
      subtitle: 'Томск · ул. Белинского, 51',
      initial: 'Т2',
      gradient: 'linear-gradient(135deg, #FF3495, #6A1BFF)',
      messages: [
        { fromMe: false, text: 'Команды, защита 2-го этапа начинается в 14:00 в ТПУ!', time: '13:45' },
        { fromMe: true, text: 'Мы уже на площадке, проверяем прототип на телефоне.', time: '13:52' },
      ],
    },
    ...(jury
      ? [
          {
            id: `chat-${jury.id}`,
            name: jury.name,
            subtitle: jury.role,
            initial: jury.initial,
            photo: jury.photo,
            gradient: jury.gradient,
            messages: [
              { fromMe: false, text: 'Отличная карта с сотами! Покажете демо на защите.', time: '14:10' },
            ],
          },
        ]
      : []),
    ...(firstFriend
      ? [
          {
            id: `chat-${firstFriend.id}`,
            name: firstFriend.name,
            subtitle: firstFriend.locationText,
            initial: firstFriend.initial,
            gradient: firstFriend.gradient,
            messages: [
              { fromMe: false, text: 'Ты сегодня идёшь на вечерние события?', time: '16:20' },
            ],
          },
        ]
      : []),
    ...(secondFriend
      ? [
          {
            id: `chat-${secondFriend.id}`,
            name: secondFriend.name,
            subtitle: secondFriend.locationText,
            initial: secondFriend.initial,
            gradient: secondFriend.gradient,
            messages: [
              { fromMe: false, text: 'Вижу тебя на карте в сотах, я рядом!', time: '17:05' },
            ],
          },
        ]
      : []),
  ]
}

export default function App() {
  const [session, setSession] = useState(() => generateSessionData())
  const [layoutSeed, setLayoutSeed] = useState(() => Math.floor(Math.random() * 1000))
  const [isSubscriber, setIsSubscriber] = useState(true)

  // 'login' | 'map' | 'event' | 'friend' | 'datingCard' | 'match' | 'gift' | 'chats' | 'profile'
  const [screen, setScreen] = useState('login')
  // 'afisha' | 'friends' | 'dating'
  const [mapTab, setMapTab] = useState('afisha')

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [selectedPerson, setSelectedPerson] = useState(null)
  const [activeDatingEventId, setActiveDatingEventId] = useState(null)

  const [giftRecipient, setGiftRecipient] = useState(null)
  const [giftReturnScreen, setGiftReturnScreen] = useState('friend')

  const [balanceGb, setBalanceGb] = useState(24.6)
  const [balanceMin, setBalanceMin] = useState(340)

  // Интерактивные состояния кнопок по всему приложению
  const [joinedEventIds, setJoinedEventIds] = useState([])
  const [favoriteEventIds, setFavoriteEventIds] = useState([])
  const [remindedEventIds, setRemindedEventIds] = useState([])
  const [ghostMode, setGhostMode] = useState(false)
  const [datingVisible, setDatingVisible] = useState(true)

  const [chats, setChats] = useState(() => buildInitialChats(session))
  const [activeChatId, setActiveChatId] = useState(null)
  const [callTarget, setCallTarget] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  const showToast = (msg) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), 2300)
  }

  const handleShuffleSession = () => {
    const next = generateSessionData()
    setSession(next)
    setLayoutSeed((s) => s + 17)
    setSelectedEvent(null)
    setSelectedFriend(null)
    setSelectedPerson(null)
  }

  const handleSelectTab = (tabId) => {
    if (tabId === 'profile') {
      setScreen('profile')
      return
    }
    if (tabId === 'chats') {
      setActiveChatId(null)
      setScreen('chats')
      return
    }
    if (tabId === 'afisha' || tabId === 'friends' || tabId === 'dating') {
      if (tabId === 'dating' && mapTab !== 'dating') {
        setActiveDatingEventId(null)
      }
      setMapTab(tabId)
      setScreen('map')
    }
  }

  const handleOpenGift = (recipient, returnTo) => {
    setGiftRecipient(recipient)
    setGiftReturnScreen(returnTo)
    setScreen('gift')
  }

  const handleSendGift = (type, amount, note) => {
    if (type === 'gb') {
      setBalanceGb((prev) => Math.max(0, +(prev - amount).toFixed(1)))
    } else {
      setBalanceMin((prev) => Math.max(0, prev - amount))
    }
    showToast(
      `Подарок ${amount} ${type === 'gb' ? 'ГБ' : 'мин'} отправлен (${note}) ✓`,
    )
  }

  const openOrCreateChat = (target, subtitle) => {
    const chatId = `chat-${target.id || target.name}`
    setChats((prev) => {
      if (prev.some((c) => c.id === chatId)) return prev
      return [
        {
          id: chatId,
          name: target.name,
          subtitle: subtitle || target.locationText || target.role || 'Абонент t2',
          initial: target.initial || target.name[0],
          photo: target.photo || null,
          gradient: target.gradient,
          messages: [
            {
              fromMe: false,
              text: target.isJury
                ? 'Привет! Будем рады обсудить ваш проект на защите.'
                : 'Привет! Увидел тебя на карте t2 👋',
              time: 'сейчас',
            },
          ],
        },
        ...prev,
      ]
    })
    setActiveChatId(chatId)
    setScreen('chats')
  }

  const handleSendChatMessage = (chatId, text) => {
    const now = new Date()
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? { ...c, messages: [...c.messages, { fromMe: true, text, time }] }
          : c,
      ),
    )
  }

  const handleToggleJoin = (eventId) => {
    const exists = joinedEventIds.includes(eventId)
    setJoinedEventIds((prev) =>
      exists ? prev.filter((id) => id !== eventId) : [...prev, eventId],
    )
    showToast(exists ? 'Вы убрали отметку «Пойду»' : 'Отметили, что вы идёте ✓')
  }

  const handleToggleFavorite = (eventId) => {
    const exists = favoriteEventIds.includes(eventId)
    setFavoriteEventIds((prev) =>
      exists ? prev.filter((id) => id !== eventId) : [...prev, eventId],
    )
    showToast(exists ? 'Убрано из избранного' : 'Добавлено в избранное ♥')
  }

  const handleToggleReminder = (ev) => {
    const exists = remindedEventIds.includes(ev.id)
    setRemindedEventIds((prev) =>
      exists ? prev.filter((id) => id !== ev.id) : [...prev, ev.id],
    )
    showToast(exists ? 'Напоминание отключено' : `Напоминание включено: ${ev.time}`)
  }

  const renderScreen = () => {
    switch (screen) {
      case 'login':
        return (
          <Screen01Login
            onEnterMap={(tab = 'afisha', subscriber = true) => {
              setIsSubscriber(subscriber)
              setMapTab(tab)
              setScreen('map')
            }}
          />
        )

      case 'event':
        return (
          <Screen03Event
            event={selectedEvent}
            isJoined={joinedEventIds.includes(selectedEvent?.id)}
            isFavorite={favoriteEventIds.includes(selectedEvent?.id)}
            isReminded={remindedEventIds.includes(selectedEvent?.id)}
            onToggleJoin={handleToggleJoin}
            onToggleFavorite={handleToggleFavorite}
            onToggleReminder={handleToggleReminder}
            onShare={(ev) => showToast(`Ссылка на «${ev.shortTitle}» скопирована ✓`)}
            onSelectParticipant={(member) => {
              setSelectedPerson(member)
              setScreen('datingCard')
            }}
            onBack={() => setScreen('map')}
            onOpenDating={(eventId) => {
              setActiveDatingEventId(eventId)
              setMapTab('dating')
              setScreen('map')
            }}
          />
        )

      case 'friend':
        return (
          <Screen05Friend
            friend={selectedFriend}
            events={session.events}
            onBack={() => {
              setMapTab('friends')
              setScreen('map')
            }}
            onOpenGift={(recipient) => handleOpenGift(recipient, 'friend')}
            onCallFriend={(fr) => setCallTarget(fr)}
            onChatFriend={(fr) => openOrCreateChat(fr, fr.locationText)}
            onInviteFriend={(fr, ev) =>
              showToast(`Приглашение для ${fr.shortName} на «${ev.shortTitle}» отправлено ✓`)
            }
            onOpenEventById={(eventId) => {
              const found = session.events.find((e) => e.id === eventId)
              if (found) {
                setSelectedEvent(found)
                setScreen('event')
              }
            }}
          />
        )

      case 'datingCard':
        return (
          <Screen07DatingCard
            person={selectedPerson}
            onBack={() => {
              setMapTab('dating')
              setScreen('map')
            }}
            onLike={(person) => {
              setSelectedPerson(person)
              setScreen('match')
            }}
            onOpenGift={(recipient) => handleOpenGift(recipient, 'datingCard')}
            onShare={(p) => showToast(`Анкета ${p.name} скопирована ✓`)}
          />
        )

      case 'match':
        return (
          <Screen08Match
            person={selectedPerson}
            onExit={() => {
              setMapTab('dating')
              setScreen('map')
            }}
            onOpenGift={(recipient) => handleOpenGift(recipient, 'match')}
            onCallPerson={(p) => setCallTarget(p)}
            onChatPerson={(p) => openOrCreateChat(p, `${p.eventTitle} · ${p.eventTime}`)}
            onShowToast={showToast}
          />
        )

      case 'gift':
        return (
          <Screen09Gift
            recipient={giftRecipient}
            balanceGb={balanceGb}
            balanceMin={balanceMin}
            onBack={() => setScreen(giftReturnScreen)}
            onSendGift={handleSendGift}
          />
        )

      case 'chats':
        return (
          <Screen11Chats
            chats={chats}
            activeChatId={activeChatId}
            onSelectChat={setActiveChatId}
            onSendMessage={handleSendChatMessage}
            onSelectTab={handleSelectTab}
          />
        )

      case 'profile':
        return (
          <Screen10Profile
            balanceGb={balanceGb}
            balanceMin={balanceMin}
            isSubscriber={isSubscriber}
            ghostMode={ghostMode}
            datingVisible={datingVisible}
            joinedCount={joinedEventIds.length}
            onToggleGhostMode={() => {
              const next = !ghostMode
              setGhostMode(next)
              showToast(next ? 'Режим призрака включён' : 'Режим призрака выключен')
            }}
            onToggleDatingVisible={() => {
              const next = !datingVisible
              setDatingVisible(next)
              showToast(next ? 'Вы открыты для знакомств на событиях' : 'Знакомства скрыты')
            }}
            onShuffleSession={handleShuffleSession}
            onShowToast={showToast}
            onSelectTab={handleSelectTab}
          />
        )

      case 'map':
      default:
        return (
          <MapWorkspace
            mode={mapTab}
            events={session.events}
            friends={session.friends}
            datingProfiles={session.datingProfiles}
            activeDatingEventId={activeDatingEventId}
            layoutSeed={layoutSeed}
            joinedEventIds={joinedEventIds}
            ghostMode={ghostMode}
            onToggleGhostMode={() => {
              const next = !ghostMode
              setGhostMode(next)
              showToast(next ? 'Режим призрака включён — вас не видно' : 'Вы снова видны друзьям')
            }}
            onShuffleSession={handleShuffleSession}
            onSelectTab={handleSelectTab}
            onSelectEvent={(ev) => {
              setSelectedEvent(ev)
              setScreen('event')
            }}
            onSelectFriend={(fr) => {
              setSelectedFriend(fr)
              setScreen('friend')
            }}
            onSelectPerson={(person) => {
              setSelectedPerson(person)
              setScreen('datingCard')
            }}
            onQuickLikePerson={(person) => {
              setSelectedPerson(person)
              setScreen('match')
            }}
            onQuickGiftPerson={(person) =>
              handleOpenGift(
                {
                  name: person.name,
                  fullName: person.name,
                  initial: person.initial,
                  photo: person.photo,
                  gradient: person.gradient,
                  phone: person.phone,
                },
                'map',
              )
            }
            onCallFriend={(fr) => setCallTarget(fr)}
            onChatFriend={(fr) => openOrCreateChat(fr, fr.locationText)}
            onClearDatingFilter={() => setActiveDatingEventId(null)}
            onShowToast={showToast}
          />
        )
    }
  }

  return (
    <div className="min-h-[100dvh] w-full bg-[#050507] flex items-center justify-center sm:p-4">
      <div className="relative w-full h-[100dvh] sm:w-[396px] sm:h-[min(852px,calc(100dvh-32px))] sm:rounded-[42px] sm:border-[5px] sm:border-[#1E1E24] bg-[#000000] overflow-hidden flex flex-col sm:shadow-[0_0_90px_rgba(255,52,149,0.16)]">
        {/* Статус-бар на десктопе */}
        <div className="hidden sm:flex items-center justify-between px-6 pt-2.5 pb-1 text-[12px] font-semibold text-white bg-transparent shrink-0 z-40">
          <span>9:41</span>
          <div className="w-20 h-5 rounded-full bg-[#111114] border border-white/5" />
          <div className="flex items-center gap-1.5">
            <div className="flex items-end gap-[2px] h-2.5">
              <span className="w-[2.5px] h-1 bg-white rounded-full" />
              <span className="w-[2.5px] h-1.5 bg-white rounded-full" />
              <span className="w-[2.5px] h-2 bg-white rounded-full" />
              <span className="w-[2.5px] h-2.5 bg-white rounded-full" />
            </div>
            <Wifi className="w-3.5 h-3.5" />
            <div className="w-5 h-2.5 rounded-[3px] border border-white/80 p-[1px] flex items-center">
              <div className="w-full h-full bg-white rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Основная область экранов */}
        <div className="relative flex-1 min-h-0 w-full">{renderScreen()}</div>

        {/* Тост-уведомление: на ПК в зоне Dynamic Island, на телефоне в свободной зоне под верхними фильтрами */}
        {toast && (
          <div className="pointer-events-none absolute top-[120px] sm:top-1.5 inset-x-4 z-50 flex justify-center">
            <div className="px-3.5 py-1.5 rounded-full bg-[#141416]/95 backdrop-blur-md border border-[#FF3495]/70 text-[11px] font-medium text-white shadow-2xl text-center">
              {toast}
            </div>
          </div>
        )}

        {/* Симулятор звонка внутри сети t2 */}
        {callTarget && (
          <div className="absolute inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-between py-14 px-6">
            <div className="text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A7FC00] mb-2">
                Звонок внутри сети t2 · 0 ₽/мин
              </p>
              <h2 className="font-display font-black text-[22px] uppercase">
                {callTarget.name}
              </h2>
              <p className="text-[13px] text-[#8E8E96] mt-1">Соединение…</p>
            </div>

            <div className="relative">
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-60 scale-125 animate-pulse"
                style={{ background: callTarget.gradient }}
              />
              <div
                className="relative w-32 h-32 rounded-full border-4 border-white flex items-center justify-center font-display font-black text-[42px] overflow-hidden"
                style={{ background: callTarget.gradient }}
              >
                {callTarget.photo ? (
                  <img
                    src={callTarget.photo}
                    alt={callTarget.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  callTarget.initial
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCallTarget(null)}
              className="w-16 h-16 rounded-full bg-[#FF3456] flex items-center justify-center text-white shadow-xl cursor-pointer active:scale-95 transition-transform"
              aria-label="Завершить звонок"
            >
              <PhoneOff className="w-7 h-7" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
