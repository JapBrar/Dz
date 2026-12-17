import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import content from '../content.js'
import Photo from '../shared/Photo.jsx'
import { Back } from '../shared/icons.jsx'
import { burst, play } from '../shared/effects.js'

const { scenes, finale, label } = content.flix.episode

export default function Episode({ back, done }) {
  const [n, setN] = useState(0)
  const [dodges, setDodges] = useState(0)
  const [spot, setSpot] = useState({ x: 0, y: 0 })
  const [yes, setYes] = useState(false)
  const noButton = useRef(null)
  const scene = scenes[n]
  const photo = (scene ?? finale).photo
  const beaten = dodges >= finale.noReplies.length - 1

  const accept = () => {
    if (yes) return
    setYes(true)
    play('unlock')
    burst({ type: 'hearts', count: 130 })
    setTimeout(done, 2400)
  }
  // The No button hops around its starting point, always inside the screen.
  const dodge = () => {
    if (beaten) return accept()
    play('no')
    const el = noButton.current
    const home = el.offsetLeft + el.offsetWidth / 2
    const reach = Math.min(300, window.innerWidth / 2 - 115)
    const target = window.innerWidth / 2 + [-1, 0.9, -0.3, 1, -0.8][dodges % 5] * reach
    setSpot({
      x: target - home,
      y: 70 + ((dodges * 47) % 60),
    })
    setDodges(dodges + 1)
  }

  const choice = 'min-h-14 w-full rounded-lg border-2 border-white/50 bg-black/60 px-6 text-lg font-bold hover:border-white hover:bg-white hover:text-black sm:w-auto sm:min-w-56'

  return (
    <div className="relative h-full overflow-hidden bg-black">
      <AnimatePresence>
        <motion.div key={photo} initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.4 }} className="absolute inset-0">
          <Photo src={photo} alt="" label={false} className="h-full w-full" />
          <div className="absolute inset-0 bg-black/65" />
        </motion.div>
      </AnimatePresence>
      <button onClick={back} aria-label="Back to browse" className="absolute top-4 left-4 z-10 rounded-full bg-black/50 p-3">
        <Back className="h-6 w-6" />
      </button>

      <motion.div key={n} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="relative flex h-full flex-col items-center justify-center px-5 text-center">
        <p className="font-semibold text-[#ff5560]">{scene ? label : finale.label}</p>
        {scene ? (
          <>
            <h1 className="mt-5 max-w-2xl text-2xl leading-snug font-bold text-balance sm:text-4xl">{scene.text}</h1>
            <div className="mt-9 flex w-full max-w-xl flex-col justify-center gap-4 sm:flex-row">
              {scene.options.map((o) => (
                <button key={o} className={choice} onClick={() => (play('pop'), setN(n + 1))}>
                  {o}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h1 className="mt-3 max-w-3xl font-poster text-7xl leading-[0.9] sm:text-9xl">{finale.title}</h1>
            <p className="mt-5 text-lg sm:text-2xl">{finale.text}</p>
            <div className="mt-9 flex items-center gap-4 pb-24">
              <motion.button animate={{ scale: 1 + dodges * 0.07 }} onClick={accept} className="min-h-14 rounded bg-flix px-11 text-2xl font-bold hover:brightness-110">
                {finale.yes}
              </motion.button>
              <motion.button ref={noButton} animate={spot} transition={{ type: 'spring', stiffness: 350, damping: 22 }} onPointerEnter={(e) => e.pointerType === 'mouse' && !beaten && dodge()} onClick={dodge} className="min-h-12 rounded border border-white/30 bg-neutral-800 px-6 text-lg font-bold whitespace-nowrap">
                {finale.noReplies[dodges]}
              </motion.button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
