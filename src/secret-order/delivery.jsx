import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { play } from '../shared/effects.js'
import { Plush } from './art.jsx'
import { Big } from './SecretOrder.jsx'

// 4. A delivery tracker that ends in the room she is sitting in.
export function Delivery({ content, next }) {
  const t = content.delivery
  const [n, setN] = useState(0)
  const arrived = n > t.steps.length
  useEffect(() => {
    if (arrived) return
    const timer = setTimeout(() => {
      setN(n + 1)
      play(n === t.steps.length ? 'unlock' : 'pop')
    }, n === 0 ? 900 : 2600)
    return () => clearTimeout(timer)
  }, [n])

  if (arrived) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 bg-turnip p-6 text-center text-[#2b0a18]">
        <motion.h1 initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', bounce: 0.5 }} className="font-shop text-7xl sm:text-9xl">
          {t.arrived}
        </motion.h1>
        <p className="text-2xl font-semibold">{t.arrivedDetail}</p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }} className="mt-8">
          <Big onClick={next}>{t.button}</Big>
        </motion.div>
      </div>
    )
  }
  return (
    <div className="mx-auto flex min-h-full max-w-lg flex-col justify-center gap-10 p-6">
      <h1 className="font-shop text-4xl text-mustard sm:text-5xl">{t.title}</h1>
      <div className="relative h-24 border-b-4 border-dashed border-white/40" aria-hidden="true">
        <motion.div className="absolute bottom-0" animate={{ left: `${(Math.min(n, 3) / 3) * 76}%` }} transition={{ duration: 2.2, ease: 'easeInOut' }}>
          <Plush awake className="anim-breathe h-24" />
        </motion.div>
      </div>
      <ol className="flex flex-col gap-7" aria-live="polite">
        {t.steps.map((s, i) => (
          <li key={s.title} className={`flex gap-4 transition-opacity duration-500 ${i < n ? '' : 'opacity-35'}`}>
            <span className={`mt-1 h-6 w-6 shrink-0 rounded-full border-4 transition-colors duration-500 ${i < n ? 'border-mustard bg-mustard' : 'border-white/60'}`} />
            <span>
              <b className="block text-xl">{s.title}</b>
              {i < n && s.detail}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
