import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import content from '../content.js'
import Photo from '../shared/Photo.jsx'
import { Close, Heart } from '../shared/icons.jsx'
import { burst, play } from '../shared/effects.js'

// Kept outside the component so the chat survives closing the window.
let savedChat = { step: 0, log: [] }

export function Messages({ go }) {
  const { contact, photo, script, button } = content.messages
  const [chat, setChat] = useState(savedChat)
  const end = useRef(null)
  const next = script[chat.step]

  const add = (from, text) =>
    setChat((c) => (savedChat = { step: c.step + 1, log: [...c.log, { from, text }] }))

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
    if (next?.from !== 'me') return
    const t = setTimeout(() => add('me', next.text), 700 + next.text.length * 28)
    return () => clearTimeout(t)
  }, [chat.step])

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex flex-col items-center gap-1 border-b border-black/5 py-3">
        <Photo src={photo} alt={contact} label={false} className="h-12 w-12 rounded-full" />
        <span className="text-xs font-medium text-neutral-600">{contact}</span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4" aria-live="polite">
        <div className="flex flex-col gap-1.5 text-[15px]">
          {chat.log.map((m, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`max-w-[78%] rounded-2xl px-3.5 py-2 ${m.from === 'me' ? 'self-start rounded-bl-md bg-[#e9e9eb]' : 'self-end rounded-br-md bg-[#0a7aff] text-white'}`}
            >
              {m.text}
            </motion.p>
          ))}
          {next?.from === 'me' && (
            <div className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-[#e9e9eb] px-4 py-3.5" aria-label="typing">
              {[0, 1, 2].map((i) => (
                <span key={i} className="anim-typing h-2 w-2 rounded-full bg-neutral-500" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}
          <div ref={end} />
        </div>
      </div>
      <div className="flex min-h-16 flex-wrap items-center justify-end gap-2 border-t border-black/5 p-3">
        {next?.from === 'her' &&
          next.options.map((o) => (
            <button key={o} onClick={() => (play('pop'), add('her', o))} className="min-h-10 rounded-full border border-[#0a7aff] px-4 text-[15px] text-[#0a66d6] hover:bg-blue-50">
              {o}
            </button>
          ))}
        {!next && (
          <button onClick={() => go('flix')} className="min-h-10 rounded-full bg-flix px-5 font-semibold text-white hover:brightness-110">
            {button}
          </button>
        )}
      </div>
    </div>
  )
}

function StorageFull() {
  const { title, text, legend, buttons } = content.storage
  const [reply, setReply] = useState(null)
  return (
    <section className="mb-5 rounded-xl bg-neutral-100 p-4 text-neutral-900">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9 shrink-0 fill-sky-500">
          <path d="M7 19a5 5 0 0 1-.6-9.96A6 6 0 0 1 17.9 10.1 4.5 4.5 0 0 1 17.5 19Z" />
        </svg>
        <div>
          <h2 className="font-semibold">{title}</h2>
          <p className="text-sm text-neutral-600">{text}</p>
        </div>
      </div>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-neutral-300">
        <span className="w-[97%] bg-pink-500" />
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 text-xs text-neutral-600">
        {legend.map((l, i) => (
          <span key={l} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${i ? 'bg-neutral-300' : 'bg-pink-500'}`} /> {l}
          </span>
        ))}
      </p>
      <div className="mt-3 flex gap-2">
        {buttons.map((b) => (
          <button key={b.label} onClick={() => setReply(b.reply)} className="min-h-10 flex-1 rounded-lg bg-white text-sm font-semibold text-sky-700 hover:bg-sky-50">
            {b.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={reply ? 'mt-3 text-center text-sm' : ''}>{reply}</p>
    </section>
  )
}

export function Photos() {
  const [open, setOpen] = useState(null)
  const list = content.photos
  return (
    <div className="relative min-h-full p-3 sm:p-5">
      <StorageFull />
      <div className="columns-2 gap-3 sm:columns-3">
        {list.map((p, i) => (
          <button key={p.src} onClick={() => setOpen(i)} className="mb-4 block w-full break-inside-avoid text-left">
            <Photo src={p.src} alt={p.caption} className="min-h-32 w-full rounded-lg" />
            <span className="mt-1 block text-xs text-neutral-600">{p.caption}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen((open + 1) % list.length)}
            className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-4 bg-black/90 p-6"
          >
            <Photo src={list[open].src} alt={list[open].caption} className="max-h-[75%] min-h-60 max-w-full min-w-48 rounded-lg object-contain!" />
            <p className="text-center text-white">{list[open].caption}</p>
            <button
              aria-label="Close photo"
              onClick={(e) => (e.stopPropagation(), setOpen(null))}
              className="absolute top-3 right-3 rounded-full bg-white/15 p-2.5 text-white"
            >
              <Close />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Notes() {
  const { title, intro, reasons, outro, button } = content.notes
  const [shown, setShown] = useState(1)
  const end = useRef(null)
  useEffect(() => {
    if (shown > 1) end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [shown])
  return (
    <div className="min-h-full bg-[#fffdf3] px-6 py-6 sm:px-10">
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="mt-1 text-neutral-500">{intro}</p>
      <ol className="mt-6 flex flex-col gap-4">
        {reasons.slice(0, shown).map((r, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="flex gap-3 text-[17px] leading-snug">
            <span className="w-6 shrink-0 font-bold text-[#c98a00] tabular-nums">{i + 1}.</span>
            {r}
          </motion.li>
        ))}
      </ol>
      <div className="pt-7 pb-4">
        {shown < reasons.length ? (
          <button onClick={() => (play('pop'), setShown(shown + 1))} className="min-h-11 rounded-full bg-[#ffcf3f] px-6 font-semibold hover:brightness-95">
            {button}
          </button>
        ) : (
          <p className="font-serif text-lg italic">{outro}</p>
        )}
      </div>
      <div ref={end} />
    </div>
  )
}

export function DoNotPress() {
  const { label, replies } = content.doNotPress
  const [n, setN] = useState(0)
  const press = () => {
    const now = Math.min(n + 1, replies.length)
    setN(now)
    play(now === replies.length ? 'unlock' : 'no')
    if (now === replies.length) burst({ type: 'hearts', count: 70 })
  }
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-8 bg-[#2c2f37] p-6 text-center text-white">
      <p className="min-h-14 max-w-72 text-lg" aria-live="polite">
        {n ? replies[n - 1] : ''}
      </p>
      <div className="rounded-full bg-[#1b1d22] p-5">
        <motion.button
          whileTap={{ y: 8 }}
          onClick={press}
          className="flex h-44 w-44 items-center justify-center rounded-full bg-[#ee2f3f] px-6 text-xl leading-tight font-extrabold shadow-[0_12px_0_#97101c] active:shadow-[0_4px_0_#97101c]"
        >
          {n === replies.length ? <Heart className="h-16 w-16" /> : label}
        </motion.button>
      </div>
    </div>
  )
}
