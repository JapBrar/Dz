import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import content from '../content.js'
import { AppIcon, Heart, Wifi } from '../shared/icons.jsx'
import { useClock, useCountdown, useIsPhone } from '../shared/hooks.js'
import Wallpaper from './Wallpaper.jsx'
import Window from './Window.jsx'
import { DoNotPress, Messages, Notes, Photos } from './apps.jsx'

const apps = {
  messages: { title: 'Messages', View: Messages, size: [440, 600] },
  photos: { title: 'Photos', View: Photos, size: [720, 560] },
  notes: { title: 'Notes', View: Notes, size: [560, 560] },
  button: { title: 'Do Not Press', View: DoNotPress, size: [400, 440] },
}
const dock = [
  ['messages', 'Messages'],
  ['photos', 'Photos'],
  ['notes', 'Notes'],
  ['button', 'Do Not Press'],
  ['flix', 'Dizaflix'],
  ['vault', 'Locked'],
]

export default function Desktop({ go }) {
  const phone = useIsPhone()
  const now = useClock()
  const count = useCountdown()
  const area = useRef(null)
  const [open, setOpen] = useState([]) // last one is in front
  const [unread, setUnread] = useState(true)
  const { widgets } = content

  const launch = (id) => {
    if (id === 'flix' || id === 'vault') return go(id)
    if (id === 'messages') setUnread(false)
    setOpen((o) => [...o.filter((x) => x !== id), id])
  }
  const close = (id) => setOpen((o) => o.filter((x) => x !== id))

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen((o) => o.slice(0, -1))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const days = Math.max(0, Math.floor((now - new Date(`${content.togetherSince}T00:00`)) / 86400000))
  const top = open.at(-1)
  const card = 'rounded-3xl bg-[#1a1030]/55 p-4 text-left text-white ring-1 ring-white/15 backdrop-blur-xl'

  return (
    <div className="relative flex h-full flex-col">
      <Wallpaper />

      <div className="relative z-10 flex h-8 shrink-0 items-center justify-between bg-black/25 px-4 text-[13px] font-medium backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Heart className="h-4 w-4" />
          <span className="font-bold">{top ? apps[top].title : `${content.her}'s MacBook`}</span>
        </div>
        <div className="flex items-center gap-3 tabular-nums">
          <Wifi className="h-4 w-4" />
          {!phone && <span>{now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</span>}
          <span>{now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>

      <div ref={area} className="relative min-h-0 flex-1">
        <div className="no-bar absolute inset-0 flex flex-col justify-between overflow-y-auto p-4 pb-28 sm:p-6 sm:pb-28 md:flex-row">
          <div className="grid grid-cols-2 content-start gap-3 md:w-80">
            <div className={card}>
              <p className="text-5xl font-bold tabular-nums">{days}</p>
              <p className="mt-1 text-sm text-white/80">{widgets.daysLabel}</p>
            </div>
            <div className={card}>
              <p className="text-sm text-white/80">{widgets.forecastTitle}</p>
              <p className="mt-1 text-[15px] leading-snug font-semibold">{widgets.forecast}</p>
            </div>
            <button onClick={() => go('vault')} className={`${card} col-span-2 hover:bg-[#1a1030]/70`}>
              <p className="text-sm text-white/80">{content.vault.title}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums">{count.open ? "It's open" : count.short}</p>
            </button>
          </div>
          <div className="mt-6 flex justify-end gap-5 self-end md:mt-0 md:flex-col md:self-start">
            {[
              ['flix', 'Dizaflix'],
              ['vault', count.open ? 'OPEN ME' : 'Not yet, Diza'],
            ].map(([id, label]) => (
              <button key={id} onClick={() => launch(id)} className="flex w-24 flex-col items-center gap-1.5 rounded-lg p-2 hover:bg-white/10">
                <AppIcon name={id} className="h-14 w-14" />
                <span className="text-xs font-medium [text-shadow:0_1px_4px_#000]">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {Object.keys(apps).map((id, i) => {
            if (!open.includes(id)) return null
            const { title, View, size } = apps[id]
            return (
              <Window key={id} title={title} size={size} index={i} z={20 + open.indexOf(id)} phone={phone} area={area} onClose={() => close(id)} onFocus={() => top !== id && launch(id)}>
                <View go={go} />
              </Window>
            )
          })}
        </AnimatePresence>
      </div>

      {!(phone && top) && (
        <nav aria-label="Dock" className="absolute bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-end gap-1.5 rounded-3xl bg-white/20 p-2 ring-1 ring-white/25 backdrop-blur-2xl sm:gap-2.5">
          {dock.map(([id, label]) => (
            <button key={id} aria-label={label} onClick={() => launch(id)} className="group relative origin-bottom transition-transform duration-150 hover:-translate-y-2 hover:scale-115">
              <AppIcon name={id} className="h-12 w-12 sm:h-14 sm:w-14" />
              {id === 'messages' && unread && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold">1</span>
              )}
              <span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded-md bg-black/75 px-2 py-1 text-xs whitespace-nowrap group-hover:md:block">{label}</span>
              <span className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white ${open.includes(id) ? '' : 'opacity-0'}`} />
            </button>
          ))}
        </nav>
      )}
    </div>
  )
}
