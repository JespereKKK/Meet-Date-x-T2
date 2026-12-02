import { useState } from 'react'
import { Wifi } from 'lucide-react'
import { generateSessionData } from './data/mockData'
import Screen01Login from './screens/Screen01Login'
import MapWorkspace from './screens/MapWorkspace'
import Screen03Event from './screens/Screen03Event'
import Screen05Friend from './screens/Screen05Friend'
import Screen07DatingCard from './screens/Screen07DatingCard'
import Screen08Match from './screens/Screen08Match'
import Screen09Gift from './screens/Screen09Gift'
import Screen10Profile from './screens/Screen10Profile'

export default function App() {
  // Генерируем свежий случайный набор событий, друзей и анкет при загрузке страницы
  const [session] = useState(() => generateSessionData())
  const [layoutSeed] = useState(() => Math.floor(Math.random() * 1000))

  // 'login' | 'map' | 'event' | 'friend' | 'datingCard' | 'match' | 'gift' | 'profile'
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

  const handleSelectTab = (tabId) => {
    if (tabId === 'profile') {
      setScreen('profile')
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

  const handleSendGift = (type, amount) => {
    if (type === 'gb') {
      setBalanceGb((prev) => Math.max(0, +(prev - amount).toFixed(1)))
    } else {
      setBalanceMin((prev) => Math.max(0, prev - amount))
    }
  }

  const renderScreen = () => {
    switch (screen) {
      case 'login':
        return (
          <Screen01Login
            onEnterMap={() => {
              setMapTab('afisha')
              setScreen('map')
            }}
          />
        )

      case 'event':
        return (
          <Screen03Event
            event={selectedEvent}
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
            onBack={() => {
              setMapTab('friends')
              setScreen('map')
            }}
            onOpenGift={(recipient) => handleOpenGift(recipient, 'friend')}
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

      case 'profile':
        return (
          <Screen10Profile
            balanceGb={balanceGb}
            balanceMin={balanceMin}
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
            onClearDatingFilter={() => setActiveDatingEventId(null)}
          />
        )
    }
  }

  return (
    <div className="min-h-[100dvh] w-full bg-[#050507] flex items-center justify-center sm:p-4">
      {/* Адаптивный контейнер: на телефоне full-screen, на ПК — телефонная рамка */}
      <div className="relative w-full h-[100dvh] sm:w-[396px] sm:h-[min(852px,calc(100dvh-32px))] sm:rounded-[42px] sm:border-[5px] sm:border-[#1E1E24] bg-[#000000] overflow-hidden flex flex-col sm:shadow-[0_0_90px_rgba(255,52,149,0.16)]">
        {/* Статус-бар на десктопе (как в макете) */}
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
      </div>
    </div>
  )
}
