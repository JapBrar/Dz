import { useEffect, useRef } from 'react'
import content from '../content.js'
import { Back, Lock } from '../shared/icons.jsx'
import { reducedMotion, useCountdown } from '../shared/hooks.js'

const { credits, hero, soon } = content.flix

export default function Credits({ go, back }) {
  const box = useRef(null)
  const count = useCountdown()

  // Rolls by itself until she scrolls or touches it.
  useEffect(() => {
    if (reducedMotion()) return
    const el = box.current
    let id
    let pos = 0
    let last = performance.now()
    const step = (t) => {
      pos += ((t - last) / 1000) * 75
      last = t
      el.scrollTop = pos
      if (pos < el.scrollHeight - el.clientHeight) id = requestAnimationFrame(step)
    }
    const stop = () => cancelAnimationFrame(id)
    const start = setTimeout(() => {
      last = performance.now()
      id = requestAnimationFrame(step)
    }, 1500)
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown']
    const halt = () => (clearTimeout(start), stop())
    events.forEach((e) => el.addEventListener(e, halt, { passive: true }))
    return () => {
      halt()
      events.forEach((e) => el.removeEventListener(e, halt))
    }
  }, [])

  return (
    <div className="relative h-full bg-black">
      <button onClick={back} aria-label="Back to browse" className="absolute top-4 left-4 z-10 rounded-full bg-white/15 p-3">
        <Back className="h-6 w-6" />
      </button>
      <div ref={box} tabIndex={0} aria-label="Credits" className="no-bar h-full overflow-y-auto px-5 text-center">
        <div className="flex min-h-[85dvh] flex-col items-center justify-center">
          <p className="font-semibold text-[#ff5560]">{credits.renewed}</p>
          <h1 className="mt-3 max-w-3xl font-poster text-8xl leading-[0.9] sm:text-[10rem]">{hero.title}</h1>
        </div>
        <dl className="flex flex-col gap-14 pb-32">
          {credits.list.map(([role, name]) => (
            <div key={role}>
              <dt className="text-sm text-neutral-400">{role}</dt>
              <dd className="mt-1 font-poster text-4xl sm:text-5xl">{name}</dd>
            </div>
          ))}
        </dl>
        <div className="flex min-h-dvh flex-col items-center justify-center gap-6 pb-10">
          <p className="text-lg text-neutral-300">{credits.end}</p>
          <h2 className="font-poster text-7xl leading-[0.9] sm:text-9xl">{soon.title}</h2>
          <button onClick={() => go('vault')} className="flex min-h-14 items-center gap-3 rounded bg-flix px-8 text-xl font-bold tabular-nums hover:brightness-110">
            {count.open ? 'Watch now' : <><Lock className="h-6 w-6" /> {count.short}</>}
          </button>
        </div>
      </div>
    </div>
  )
}
