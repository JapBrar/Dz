import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import content from '../content.js'
import Photo from '../shared/Photo.jsx'
import { play, stopSounds } from '../shared/effects.js'
import Browse from './Browse.jsx'
import Episode from './Episode.jsx'
import Credits from './Credits.jsx'

const { flix } = content
let introSeen = false

export const Logo = ({ className = '' }) => (
  <span className={`font-poster leading-none tracking-wide text-flix ${className}`}>{flix.name}</span>
)

function Intro({ done }) {
  useEffect(() => {
    introSeen = true
    play('intro')
    const t = setTimeout(done, 2500)
    return () => clearTimeout(t)
  }, [])
  return (
    <button onClick={done} aria-label="Skip intro" className="flex h-full w-full items-center justify-center overflow-hidden bg-black">
      <Logo className="anim-intro text-7xl sm:text-9xl" />
    </button>
  )
}

function Profiles({ pick, go }) {
  const [refused, setRefused] = useState(null)
  useEffect(() => stopSounds, [])
  return (
    <div className="flex h-full flex-col items-center overflow-y-auto px-4 py-8">
      <button onClick={() => go('desktop')} aria-label="Back to desktop">
        <Logo className="text-4xl sm:text-5xl" />
      </button>
      <div className="my-auto py-8 text-center">
        <h1 className="font-serif text-4xl sm:text-6xl">{flix.who}</h1>
        <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-9">
          {flix.profiles.map((p, i) => (
            <button
              key={p.name}
              onClick={() => {
                if (p.ok) return pick()
                play(p.sound ?? 'no')
                setRefused({ i, n: (refused?.n ?? 0) + 1 })
              }}
              className="group w-24 sm:w-36"
            >
              <span
                key={refused?.i === i ? refused.n : 'still'}
                className={`block overflow-hidden rounded-lg ring-white group-hover:ring-4 ${refused?.i === i ? (p.sound === 'tung' ? 'anim-tung' : 'anim-shake') : ''}`}
              >
                {p.photo ? (
                  <Photo src={p.photo} alt="" className="aspect-square w-full" />
                ) : (
                  <span className="flex aspect-square w-full items-center justify-center text-5xl sm:text-6xl" style={{ background: p.color }}>
                    {p.emoji}
                  </span>
                )}
              </span>
              <span className="mt-3 block text-neutral-400 group-hover:text-white sm:text-xl">{p.name}</span>
            </button>
          ))}
        </div>
        <p className="mx-auto mt-8 min-h-14 max-w-sm text-neutral-200" aria-live="polite">
          {refused && flix.profiles[refused.i].refuse}
        </p>
      </div>
    </div>
  )
}

export default function Dizaflix({ go }) {
  const [screen, setScreen] = useState(introSeen ? 'profiles' : 'intro')
  // Any click, or switching to another tab, cuts off whatever is playing.
  useEffect(() => {
    const onHide = () => document.hidden && stopSounds()
    window.addEventListener('pointerdown', stopSounds, true)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('pointerdown', stopSounds, true)
      document.removeEventListener('visibilitychange', onHide)
      stopSounds()
    }
  }, [])
  const views = {
    intro: <Intro done={() => setScreen('profiles')} />,
    profiles: <Profiles pick={() => setScreen('browse')} go={go} />,
    browse: <Browse go={go} profiles={() => setScreen('profiles')} watch={() => setScreen('episode')} />,
    episode: <Episode back={() => setScreen('browse')} done={() => setScreen('credits')} />,
    credits: <Credits go={go} back={() => setScreen('browse')} />,
  }
  return (
    <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="h-full bg-ink">
      {views[screen]}
    </motion.div>
  )
}
