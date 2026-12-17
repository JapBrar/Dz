import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import text from '../content.js'
import { Back, Erase, Lock } from '../shared/icons.jsx'
import { syncClock, useCountdown } from '../shared/hooks.js'
import { play } from '../shared/effects.js'
import { reopenVault, unlockVault } from './open-vault.js'

const SecretOrder = lazy(() => import('../secret-order/SecretOrder.jsx'))
const t = text.vault

export default function Vault({ go }) {
  const { open, parts, pinLength } = useCountdown()
  const [vault, setVault] = useState(null)
  const [checking, setChecking] = useState(true)
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [bad, setBad] = useState(0)
  const tries = useRef(0)

  useEffect(() => {
    reopenVault()
      .then(setVault)
      .catch(() => {})
      .finally(() => setChecking(false))
  }, [])

  useEffect(() => {
    if (open) setMessage('')
  }, [open])

  async function press(key) {
    if (busy) return
    if (!open) {
      play('no')
      setMessage(t.early[tries.current++ % t.early.length])
      return
    }
    play('key')
    if (key === 'back') return setPin(pin.slice(0, -1))
    const next = pin + key
    setPin(next)
    setMessage('')
    if (next.length < pinLength) return
    setBusy(true)
    try {
      const v = await unlockVault(next)
      play('unlock')
      setVault(v)
    } catch (e) {
      play('no')
      setPin('')
      setBad((b) => b + 1)
      if (e.message === 'wrong-pin') setMessage(t.wrong[tries.current++ % t.wrong.length])
      else if (e.message === 'early') {
        syncClock(true)
        setMessage('One more second. Try again.')
      } else setMessage('Could not open it. Check your internet and try again.')
    } finally {
      setBusy(false)
    }
  }

  const latest = useRef(press)
  latest.current = press
  useEffect(() => {
    if (vault || checking) return
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (/^\d$/.test(e.key)) latest.current(e.key)
      if (e.key === 'Backspace') latest.current('back')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [vault, checking])

  if (checking) return <div className="h-full bg-[#1b0d2b]" />
  if (vault) {
    return (
      <Suspense fallback={<div className="h-full bg-night" />}>
        <SecretOrder vault={vault} go={go} />
      </Suspense>
    )
  }

  return (
    <div className="relative h-full overflow-y-auto bg-[radial-gradient(ellipse_at_top,#5c1745,#1b0d2b_65%)]">
      <button onClick={() => go('desktop')} className="absolute top-3 left-3 z-10 flex min-h-11 items-center gap-1 rounded-full px-3 text-white/85 hover:bg-white/10">
        <Back /> Desktop
      </button>
      <div className="mx-auto flex min-h-full max-w-5xl flex-col items-center justify-center gap-8 px-5 pt-16 pb-8 text-center md:flex-row md:gap-20 md:text-left">
        <div className="md:flex-1">
          <h1 className="font-poster text-6xl leading-[0.9] sm:text-8xl">{t.title}</h1>
          <p className="mt-3 max-w-md text-lg text-balance text-white/85">{open ? t.ready : t.waiting}</p>
          {!open && (
            <div role="timer" className="mt-7 grid grid-cols-4 gap-2 sm:gap-3">
              {parts.map(([label, value]) => (
                <div key={label} className="rounded-xl bg-white/10 px-1 py-3 text-center">
                  <div className="relative h-12 overflow-hidden font-poster text-5xl leading-none tabular-nums sm:h-16 sm:text-7xl">
                    <AnimatePresence initial={false}>
                      <motion.span key={value} initial={{ y: '-100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.3 }} className="absolute inset-0">
                        {value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="mt-1 text-xs text-white/75 sm:text-sm">{label}</div>
                </div>
              ))}
            </div>
          )}
          {open && <p className="mt-6 text-white/75">{t.hint}</p>}
        </div>

        <div className="w-64">
          <div key={bad} className={`flex h-8 items-center justify-center gap-3 ${bad ? 'anim-shake' : ''}`} aria-label={`${pin.length} of ${pinLength} digits entered`}>
            {open
              ? Array.from({ length: pinLength }, (_, i) => (
                  <span key={i} className={`h-4 w-4 rounded-full border-2 border-white transition-colors ${i < pin.length ? 'bg-white' : ''}`} />
                ))
              : <Lock className="h-7 w-7 text-white/75" />}
          </div>
          <p className="my-3 min-h-6 text-center text-[#ffb3cf]" aria-live="polite">{message}</p>
          <div className={`grid grid-cols-3 justify-items-center gap-3 transition-opacity ${open ? '' : 'opacity-50'}`}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, 'back'].map((k, i) =>
              k === null ? (
                <span key={i} />
              ) : (
                <button key={i} disabled={busy} aria-label={k === 'back' ? 'Delete' : String(k)} onClick={() => press(String(k))} className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-2xl font-medium hover:bg-white/25 active:bg-white/40">
                  {k === 'back' ? <Erase className="h-6 w-6" /> : k}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
