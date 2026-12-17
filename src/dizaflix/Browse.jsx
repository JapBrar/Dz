import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import content from '../content.js'
import Photo from '../shared/Photo.jsx'
import { Close, Heart, Info, Lock, Play } from '../shared/icons.jsx'
import { useCountdown } from '../shared/hooks.js'
import { Logo } from './Dizaflix.jsx'

const { flix, vault } = content

function Row({ title, children, refEl }) {
  return (
    <section ref={refEl} className="scroll-mt-20 pt-9">
      <h2 className="px-5 font-serif text-2xl font-bold sm:px-12">{title}</h2>
      <div className="no-bar flex gap-3 overflow-x-auto px-5 py-3 sm:px-12">{children}</div>
    </section>
  )
}

function Tile({ item, onOpen }) {
  return (
    <button onClick={() => onOpen(item)} className="w-44 shrink-0 text-left transition-transform duration-200 hover:scale-105 sm:w-64">
      <span className="relative block overflow-hidden rounded-md">
        <Photo src={item.photo} alt="" className="aspect-video w-full" />
        {item.progress && (
          <span className="absolute inset-x-2 bottom-2 h-1 bg-white/40">
            <span className="block h-full bg-flix" style={{ width: `${item.progress}%` }} />
          </span>
        )}
      </span>
      <span className="mt-2 block text-neutral-200">{item.title}</span>
    </button>
  )
}

function Details({ item, close, watch }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 sm:items-center sm:p-8">
      <motion.div
        role="dialog"
        aria-label={item.title}
        initial={{ y: 60 }}
        animate={{ y: 0 }}
        exit={{ y: 60 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92%] w-full max-w-2xl overflow-y-auto rounded-t-xl bg-[#1d1d1d] sm:rounded-xl"
      >
        <Photo src={item.photo} alt={item.title} className="aspect-[4/3] max-h-[60vh] w-full bg-black object-contain!" />
        <button ref={ref} aria-label="Close" onClick={close} className="absolute top-3 right-3 rounded-full bg-black/70 p-2.5">
          <Close />
        </button>
        <div className="p-6">
          <h3 className="font-poster text-5xl leading-none">{item.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-neutral-200">{item.text}</p>
          {item.canPlay && (
            <button onClick={watch} className="mt-5 flex items-center gap-2 rounded bg-white px-6 py-2.5 text-lg font-bold text-black">
              <Play /> Play
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Browse({ go, profiles, watch }) {
  const count = useCountdown()
  const [item, setItem] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const page = useRef(null)
  const us = useRef(null)
  const list = useRef(null)
  const { hero } = flix
  const link = 'min-h-11 px-2 text-neutral-200 hover:text-white sm:px-3'

  return (
    <div ref={page} onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)} className="h-full overflow-x-hidden overflow-y-auto scroll-smooth pb-16">
      <header className={`fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between px-5 transition-colors sm:px-12 ${scrolled ? 'bg-ink' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
        <button onClick={() => go('desktop')} aria-label="Back to desktop">
          <Logo className="text-3xl sm:text-4xl" />
        </button>
        <nav className="flex text-sm sm:text-base">
          <button className={`${link} hidden sm:block`} onClick={() => page.current.scrollTo({ top: 0 })}>Home</button>
          <button className={link} onClick={() => us.current.scrollIntoView()}>Us</button>
          <button className={link} onClick={() => list.current.scrollIntoView()}>My List</button>
        </nav>
        <button onClick={profiles} aria-label="Switch profile">
          <Photo src={content.herPhoto} alt="" label={false} className="h-9 w-9 rounded" />
        </button>
      </header>

      <div className="relative flex min-h-[82dvh] items-end">
        <div className="hero-fade absolute top-0 right-0 h-[62%] w-full lg:h-full lg:w-[85%]">
          <Photo src={hero.photo} alt="" label={false} className="h-full w-full" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink to-transparent lg:h-1/3" />
        </div>
        <div className="relative max-w-2xl px-5 pt-24 pb-6 sm:px-12">
          <p className="flex items-center gap-2 text-sm font-semibold sm:text-base">
            <span className="font-poster text-2xl text-flix">D</span> {hero.tag}
          </p>
          <h1 className="mt-2 font-poster text-7xl leading-[0.9] sm:text-9xl">{hero.title}</h1>
          <p className="mt-4 flex items-center gap-3 text-sm sm:text-base">
            <span className="font-bold text-green-400">{hero.match}</span>
            <span className="border border-white/50 px-1.5 text-sm">{hero.age}</span>
            <span className="rounded border border-white/50 px-1.5 text-xs">HD</span>
          </p>
          <p className="mt-4 text-base leading-relaxed sm:text-lg">{hero.description}</p>
          <div className="mt-6 flex gap-3 text-lg font-bold">
            <button onClick={watch} className="flex min-h-12 items-center gap-2 rounded bg-white px-6 text-black hover:bg-white/80">
              <Play className="h-6 w-6" /> Play
            </button>
            <button onClick={() => setItem({ photo: hero.photo, title: hero.title, text: hero.info, canPlay: true })} className="flex min-h-12 items-center gap-2 rounded bg-neutral-600/80 px-5 hover:bg-neutral-600">
              <Info className="h-6 w-6" /> More Info
            </button>
          </div>
        </div>
      </div>

      {flix.rows.map((row, i) => (
        <Row key={row.title} title={row.title} refEl={i === 0 ? us : null}>
          {row.items.map((it) => (
            <Tile key={it.title} item={it} onOpen={setItem} />
          ))}
        </Row>
      ))}

      <Row title={flix.reasonsTitle}>
        {flix.reasons.map((r, i) => (
          <div key={r} className="flex shrink-0 items-end">
            <span className="outline-number font-poster text-[8.500rem] leading-[0.8]">{i + 1}</span>
            <div className="-ml-2 flex h-28 min-w-44 flex-col justify-center gap-2 rounded-lg bg-[#1f1f1f] pr-6 pl-6">
              <Heart className="h-4 w-4 text-flix" />
              <p className="text-lg font-semibold whitespace-nowrap">{r}</p>
            </div>
          </div>
        ))}
      </Row>

      <Row title={flix.trending.title} refEl={list}>
        {flix.trending.items.map((it) => (
          <Tile key={it.title} item={it} onOpen={setItem} />
        ))}
      </Row>

      <section className="px-5 pt-9 sm:px-12">
        <h2 className="font-serif text-2xl font-bold">{flix.soonTitle}</h2>
        <button onClick={() => go('vault')} className="mt-3 flex w-full max-w-4xl flex-col gap-6 rounded-lg bg-gradient-to-br from-[#4b1238] to-[#1b0d2b] p-6 text-left transition hover:brightness-125 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <span>
            <span className="block font-poster text-5xl leading-none sm:text-6xl">{flix.soon.title}</span>
            <span className="mt-2 block text-neutral-300">{flix.soon.text}</span>
          </span>
          <span className="flex items-center gap-3 text-xl font-bold tabular-nums sm:text-2xl">
            {count.open ? 'Now streaming' : <><Lock className="h-6 w-6" /> {count.short}</>}
          </span>
        </button>
      </section>

      <AnimatePresence>
        {item && <Details item={item} close={() => setItem(null)} watch={watch} />}
      </AnimatePresence>
    </div>
  )
}
