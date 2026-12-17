import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion } from 'motion/react'
import { play } from '../shared/effects.js'
import { Bread, BREAD, Filling, FOLD, FoldingBread, Plush } from './art.jsx'
import { Big } from './SecretOrder.jsx'

// 1. The shutter rolls up on a shop with one customer.
export function Shop({ content, next }) {
  const t = content.shop
  const [up, setUp] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setUp(true), 1100)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className="flex min-h-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <div className="rounded-t-2xl bg-chilli px-4 py-5 text-center shadow-lg">
          <h1 className="font-shop text-4xl text-paper sm:text-6xl">{t.sign}</h1>
        </div>
        <div className="relative z-10 flex h-12" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`h-full flex-1 rounded-b-full shadow-md ${i % 2 ? 'bg-paper' : 'bg-turnip'}`} />
          ))}
        </div>
        <div className="relative -mt-5 overflow-hidden rounded-b-2xl bg-tile">
          <div className="flex min-h-[25rem] flex-col items-center justify-center gap-5 px-5 pt-12 pb-8 text-center">
            <p className="text-lg">{t.tagline}</p>
            <div className="-rotate-2 bg-paper px-8 py-6 font-receipt text-[#222] shadow-xl">
              <p className="mb-2 text-3xl font-bold">{t.ticket}</p>
              {t.ticketLines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <Big onClick={() => (play('pop'), next())}>{t.button}</Big>
          </div>
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[repeating-linear-gradient(#8d979b_0_18px,#6c767a_18px_22px)]"
            initial={{ y: 0 }}
            animate={{ y: up ? '-100%' : 0 }}
            transition={{ duration: 2, ease: [0.5, 0, 0.3, 1] }}
          />
        </div>
      </div>
    </div>
  )
}

const MOST = 45

// 2. Drag (or tap) fillings onto the bread, as many as she likes.
export function Build({ content, next, pieces, setPieces }) {
  const t = content.build
  const bread = useRef(null)
  const [note, setNote] = useState(null)
  const [drops, setDrops] = useState(0)
  const dragged = useRef(false) // letting go of a drag must not count as a tap
  const used = new Set(pieces.map((p) => p.art))

  useEffect(() => setPieces([]), [])

  const add = (item, x, y) => {
    play('pop')
    setNote(item)
    // Keep every filling on the bread, however close to the edge it lands.
    const dx = (x - BREAD.cx) / 165
    const dy = (y - BREAD.cy) / 92
    const far = Math.max(1, Math.hypot(dx, dy))
    const piece = {
      id: crypto.randomUUID(),
      art: item.art,
      x: BREAD.cx + (dx / far) * 165,
      y: BREAD.cy + (dy / far) * 92,
      r: Math.random() * 70 - 35,
    }
    setPieces((all) => [...all, piece].slice(-MOST))
  }
  const tap = (item) => add(item, BREAD.cx + Math.random() * 220 - 110, BREAD.cy + Math.random() * 110 - 55)
  const drop = (item, { point }) => {
    const r = bread.current.getBoundingClientRect()
    if (point.x < r.left || point.x > r.right || point.y < r.top || point.y > r.bottom) return
    add(item, ((point.x - r.left) / r.width) * BREAD.w, ((point.y - r.top) / r.height) * BREAD.h)
    setDrops((n) => n + 1)
  }

  return (
    <div className="mx-auto flex min-h-full max-w-5xl flex-col items-center justify-center gap-1 p-3 pt-12 text-center select-none sm:gap-4 sm:p-4 sm:pt-14">
      <h1 className="font-shop text-2xl text-mustard sm:text-5xl">{t.title}</h1>
      <div ref={bread} className="w-full max-w-60 sm:max-w-md">
        <motion.div key={pieces.length} initial={{ scale: pieces.length ? 1.04 : 1 }} animate={{ scale: 1 }}>
          <Bread pieces={pieces} className="w-full" />
        </motion.div>
      </div>
      <div className="flex min-h-24 w-full max-w-lg items-center justify-center" aria-live="polite">
        <AnimatePresence mode="wait">
          {note ? (
            <motion.p key={note.art} initial={{ opacity: 0, y: 10, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: -1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="bg-paper px-5 py-3 text-lg leading-snug text-[#2b2118] shadow-lg">
              <b className="text-[#b3261a]">{note.name}.</b> {note.note}
            </motion.p>
          ) : (
            <p className="text-lg">{t.help}</p>
          )}
        </AnimatePresence>
      </div>
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {t.ingredients.map((item) => (
          <motion.button
            key={item.art}
            onPointerDownCapture={() => (dragged.current = false)}
            onTap={() => !dragged.current && tap(item)}
            className={`relative flex w-[4.8rem] touch-none flex-col items-center rounded-xl bg-tile p-2 text-sm ring-1 sm:w-26 ${used.has(item.art) ? 'ring-mustard' : 'ring-white/15'}`}
          >
            {/* Only the food moves. Its tile stays where it is. */}
            <motion.span
              key={drops}
              drag
              dragSnapToOrigin
              onDragStart={() => (dragged.current = true)}
              whileDrag={{ scale: 1.35, zIndex: 30 }}
              onDragEnd={(_, info) => drop(item, info)}
              className="relative block w-full cursor-grab touch-none active:cursor-grabbing"
            >
              <Filling name={item.art} className="pointer-events-none h-12 w-full sm:h-16" />
            </motion.span>
            {item.name}
          </motion.button>
        ))}
      </div>
      {pieces.length > 0 && (
        <div className="sticky bottom-3 z-20 mt-2">
          <Big onClick={() => (play('pop'), next())}>{t.button}</Big>
        </div>
      )}
    </div>
  )
}

// She pulls the left side in, the right side in, then rolls it up.
function Folding({ t, pieces, finish }) {
  const svg = useRef(null)
  const grab = useRef(null)
  const now = useRef({ left: 0, right: 0, roll: 0 })
  const running = useRef([])
  const [fold, setFold] = useState(now.current)
  const [auto, setAuto] = useState(false)
  const [rolled, setRolled] = useState(false)
  const sides = fold.left === 1 && fold.right === 1

  const put = (part, v) => {
    now.current = { ...now.current, [part]: v }
    setFold(now.current)
  }
  // Past halfway it completes itself. Before that it falls open again.
  const settle = (part, to) => {
    const a = animate(now.current[part], to, {
      duration: 0.35,
      ease: 'easeOut',
      onUpdate: (v) => put(part, v),
      onComplete: () => {
        put(part, to)
        if (to === 0) return
        play('pop')
        if (part === 'roll') setRolled(true)
      },
    })
    running.current.push(a)
    return a
  }
  useEffect(() => () => running.current.forEach((a) => a.stop()), [])
  useEffect(() => {
    if (!rolled) return
    const timer = setTimeout(finish, 950)
    return () => clearTimeout(timer)
  }, [rolled])

  const at = (e) => {
    const r = svg.current.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * BREAD.w, y: ((e.clientY - r.top) / r.height) * BREAD.h }
  }
  const down = (e) => {
    if (auto || rolled || grab.current) return
    const p = at(e)
    const part = sides ? 'roll' : p.x < BREAD.cx ? 'left' : 'right'
    if (now.current[part] !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = { part, id: e.pointerId, ...p }
  }
  const move = (e) => {
    const g = grab.current
    if (!g || g.id !== e.pointerId) return
    const p = at(e)
    if (g.part === 'roll') {
      put('roll', Math.min(1, Math.max(0, (g.y - p.y) / (FOLD.bottom - FOLD.top))))
    } else {
      // The edge of the bread follows her finger across the fold.
      const pulled = g.part === 'left' ? p.x - g.x : g.x - p.x
      const c = Math.min(1, Math.max(-1, (FOLD.reach - pulled) / FOLD.reach))
      put(g.part, Math.acos(c) / Math.PI)
    }
  }
  const up = (e) => {
    const g = grab.current
    if (!g || g.id !== e.pointerId) return
    grab.current = null
    settle(g.part, now.current[g.part] > (g.part === 'roll' ? 0.45 : 0.4) ? 1 : 0)
  }
  const doItForMe = async () => {
    setAuto(true)
    for (const part of ['left', 'right', 'roll']) if (now.current[part] < 1) await settle(part, 1)
  }

  const hint = (part, x, y, move, rotate) =>
    fold[part] === 0 && !auto && (
      <g transform={`translate(${x} ${y})`} pointerEvents="none">
        <motion.g animate={move} transition={{ duration: 1.1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}>
          <circle r="24" fill="#e2412e" stroke="#fbf8f1" strokeWidth="4" />
          <path d="M-9 0h17M2-8l8 8-8 8" transform={`rotate(${rotate})`} fill="none" stroke="#fbf8f1" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.g>
      </g>
    )

  return (
    <>
      <p className="min-h-8 font-shop text-2xl text-mustard sm:text-3xl" aria-live="polite">
        {rolled ? '' : sides ? t.roll : t.fold}
      </p>
      <motion.div className="w-full max-w-xl" animate={rolled ? { rotate: -90, scale: 0.85 } : {}} transition={{ duration: 0.8, ease: 'easeInOut' }}>
        <svg
          ref={svg}
          viewBox="0 0 470 310"
          role="img"
          aria-label={sides ? t.roll : t.fold}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          className="w-full cursor-grab touch-none overflow-visible select-none active:cursor-grabbing"
        >
          <rect width="470" height="310" fill="transparent" />
          <FoldingBread pieces={pieces} {...fold} />
          {hint('left', 42, 154, { x: 34 }, 0)}
          {hint('right', 428, 154, { x: -34 }, 180)}
          {sides && hint('roll', 235, 272, { y: -34 }, -90)}
        </svg>
      </motion.div>
      <div className="min-h-16">
        {!auto && !rolled && (
          <button onClick={doItForMe} className="min-h-11 px-4 underline underline-offset-4">{t.auto}</button>
        )}
      </div>
    </>
  )
}

// 3. Once wrapped, it falls asleep, then wakes up when poked.
export function Wrap({ content, next, pieces }) {
  const t = content.wrap
  const [phase, setPhase] = useState('fold')
  const [line, setLine] = useState(0)
  const awake = phase === 'awake'

  useEffect(() => {
    if (!awake || line >= t.awake.length - 1) return
    const timer = setTimeout(() => (play('pop'), setLine(line + 1)), 2300)
    return () => clearTimeout(timer)
  }, [awake, line])

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 p-5 text-center">
      {phase === 'fold' ? (
        <Folding t={t} pieces={pieces} finish={() => setPhase('asleep')} />
      ) : (
        <>
          <div className="flex min-h-20 items-end" aria-live="polite">
            <motion.p key={awake ? line : 'z'} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className={awake ? 'rounded-3xl bg-paper px-6 py-4 text-xl font-semibold text-[#2b2118]' : 'text-xl'}>
              {awake ? t.awake[line] : t.asleep}
            </motion.p>
          </div>
          <motion.div
            key={phase}
            initial={awake ? { y: 0 } : { scale: 0.6 }}
            animate={awake ? { y: [0, -50, 0, -18, 0], rotate: [0, -6, 6, 0, 0] } : { scale: 1 }}
            transition={awake ? { duration: 0.9 } : { type: 'spring', bounce: 0.5 }}
          >
            <Plush awake={awake} className="anim-breathe h-80" />
          </motion.div>
          <div className="min-h-16">
            {!awake && <Big onClick={() => (play('unlock'), setPhase('awake'))}>{t.poke}</Big>}
            {awake && line === t.awake.length - 1 && <Big onClick={next}>{t.button}</Big>}
          </div>
        </>
      )}
    </div>
  )
}