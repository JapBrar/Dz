import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { burst, play } from '../shared/effects.js'
import { Big } from './SecretOrder.jsx'

const TOTAL = 19
const colors = ['#f7b92f', '#ff5f9e', '#5fd0c5', '#fbf8f1']

function Candle({ lit, color, onOut, n }) {
  return (
    <button onClick={onOut} disabled={!lit} aria-label={`Candle ${n}${lit ? '' : ', out'}`} className="relative flex h-24 min-w-0 flex-1 flex-col items-center justify-end">
      {lit ? (
        <span className="anim-flicker mb-0.5 block h-7 w-4 rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-[radial-gradient(circle_at_50%_75%,#fff6c9_15%,#ffc63d_45%,#ff7a1a_80%)] shadow-[0_0_18px_4px_#ffb13b80]" style={{ animationDelay: `${n * -0.13}s` }} />
      ) : (
        <motion.span initial={{ opacity: 0.8, y: 0 }} animate={{ opacity: 0, y: -28 }} transition={{ duration: 1.3 }} className="mb-1 h-5 w-1.5 rounded-full bg-white/70" />
      )}
      <span className="h-2 w-0.5 bg-neutral-800" />
      <span className="h-13 w-2.5 rounded-t-sm" style={{ background: `repeating-linear-gradient(-35deg, ${color} 0 6px, #ffffff 6px 9px)` }} />
    </button>
  )
}

export default function Candles({ content, next }) {
  const t = content.candles
  const [lit, setLit] = useState(() => Array(TOTAL).fill(true))
  const [mic, setMic] = useState('idle')
  const stopMic = useRef(() => {})
  const left = lit.filter(Boolean).length
  const done = left === 0

  const out = (i) => setLit((l) => l.map((v, j) => (j === i ? false : v)))

  useEffect(() => () => stopMic.current(), [])
  useEffect(() => {
    if (!done) return
    stopMic.current()
    play('birthday')
    burst({ count: 220, y: 0.6 })
    const timer = setTimeout(() => burst({ count: 160, rain: true }), 1200)
    return () => clearTimeout(timer)
  }, [done])

  async function listen() {
    let stream
    let ctx
    let timer
    let gone = false
    const stop = () => {
      gone = true
      clearInterval(timer)
      stream?.getTracks().forEach((track) => track.stop())
      if (ctx && ctx.state !== 'closed') ctx.close()
    }
    stopMic.current = stop
    try {
      setMic('asking')
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      })
      if (gone) return stop()
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      await ctx.resume()
      const node = ctx.createAnalyser()
      node.fftSize = 1024
      ctx.createMediaStreamSource(stream).connect(node)
      const data = new Float32Array(node.fftSize)
      let loud = 0
      setMic('on')
      // Blowing is loud and steady, so it must last a moment to count.
      timer = setInterval(() => {
        node.getFloatTimeDomainData(data)
        const level = Math.sqrt(data.reduce((s, v) => s + v * v, 0) / data.length)
        loud = level > 0.07 ? loud + 1 : 0
        if (loud < 3) return
        setLit((l) => {
          const on = l.flatMap((v, i) => (v ? [i] : []))
          const pick = on[Math.floor(Math.random() * on.length)]
          return l.map((v, i) => (i === pick ? false : v))
        })
      }, 80)
    } catch {
      stop()
      setMic('denied')
    }
  }

  const row = (from, to) => (
    <div className="flex">
      {lit.slice(from, to).map((v, i) => (
        <Candle key={from + i} n={from + i + 1} lit={v} color={colors[(from + i) % colors.length]} onOut={() => (play('pop'), out(from + i))} />
      ))}
    </div>
  )

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 p-4 pt-14 text-center transition-colors duration-1000" style={{ background: done ? '#14494a' : '#071a1b' }}>
      <div className="min-h-28">
        <h1 className="font-shop text-4xl text-mustard sm:text-6xl">{done ? t.done : t.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-lg" aria-live="polite">
          {done ? t.doneDetail : mic === 'on' ? t.blowing : mic === 'denied' ? t.denied : t.help}
        </p>
      </div>
      <div className="w-full max-w-lg">
        <div className="relative z-0 px-9 sm:px-14">{row(0, 9)}</div>
        <div className="relative z-10 -mt-12 px-3 sm:px-6">{row(9, 19)}</div>
        <div className="relative h-36 overflow-hidden rounded-t-2xl rounded-b-xl bg-turnip" aria-hidden="true">
          <div className="flex">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="flex-1 rounded-b-full bg-paper" style={{ height: 30 + ((i * 17) % 28) }} />
            ))}
          </div>
          <p className="absolute inset-x-0 bottom-4 font-shop text-5xl text-paper">19</p>
        </div>
        <div className="mx-auto h-4 w-[106%] -translate-x-[3%] rounded-full bg-paper" />
      </div>
      <div className="min-h-16">
        {done ? (
          <Big onClick={next}>{t.button}</Big>
        ) : (
          mic !== 'on' && mic !== 'denied' && (
            <Big onClick={listen} disabled={mic === 'asking'}>{t.blow}</Big>
          )
        )}
      </div>
    </div>
  )
}
