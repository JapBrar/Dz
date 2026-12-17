import { useEffect } from 'react'
import content from '../content.js'
import Photo from '../shared/Photo.jsx'
import { useClock } from '../shared/hooks.js'
import Wallpaper from './Wallpaper.jsx'

export default function LockScreen({ go }) {
  const now = useClock()
  useEffect(() => {
    const onKey = (e) => !['Tab', 'Shift', 'Control', 'Alt', 'Meta'].includes(e.key) && go('desktop')
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  return (
    <button onClick={() => go('desktop')} className="relative block h-full w-full text-center">
      <Wallpaper />
      <span className="relative flex h-full flex-col items-center justify-between py-[9vh] text-white">
        <span className="drop-shadow-lg">
          <span className="block text-lg font-semibold sm:text-xl">
            {now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
          <span className="block text-8xl font-bold tracking-tight tabular-nums sm:text-9xl">
            {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </span>
        <span className="flex flex-col items-center gap-3 drop-shadow-lg">
          <Photo
            src={content.herPhoto}
            alt={content.her}
            label={false}
            className="h-20 w-20 rounded-full ring-2 ring-white/60"
          />
          <span className="text-xl font-semibold">{content.her}</span>
          <span className="rounded-full bg-black/25 px-4 py-1.5 text-sm backdrop-blur">{content.lock.hint}</span>
        </span>
      </span>
    </button>
  )
}
