import { useEffect, useState } from 'react'
import { UNLOCK_AT } from '../../unlock-time.js'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

// Narrow screens, and phones held sideways.
export const useIsPhone = () => useMedia('(max-width: 767px), (max-height: 480px)')

export function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

// --- Countdown, synced to the server so the device clock doesn't matter ---
const sync = { base: Date.now(), at: performance.now(), unlockAt: Date.parse(UNLOCK_AT), pinLength: 4 }
let lastSync = -Infinity
const serverNow = () => sync.base + (performance.now() - sync.at)

export async function syncClock(force) {
  if (!force && performance.now() - lastSync < 30_000) return
  lastSync = performance.now()
  try {
    const started = performance.now()
    const res = await fetch('/api/unlock', { cache: 'no-store' })
    const data = await res.json()
    const ended = performance.now()
    Object.assign(sync, {
      base: data.now + (ended - started) / 2,
      at: ended,
      unlockAt: data.unlockAt,
      pinLength: data.pinLength,
    })
  } catch {
    lastSync = performance.now() - 25_000 // offline: try again in 5 seconds
  }
}

export function useCountdown() {
  const read = () => Math.max(0, sync.unlockAt - serverNow())
  const [left, setLeft] = useState(read)
  useEffect(() => {
    const tick = () => setLeft(read())
    const resync = () => document.visibilityState === 'visible' && syncClock(true).then(tick)
    syncClock().then(tick)
    const a = setInterval(tick, 250)
    const b = setInterval(() => syncClock(), 60_000)
    document.addEventListener('visibilitychange', resync)
    return () => {
      clearInterval(a)
      clearInterval(b)
      document.removeEventListener('visibilitychange', resync)
    }
  }, [])
  const s = Math.ceil(left / 1000)
  const pad = (n) => String(n).padStart(2, '0')
  const parts = [
    ['days', pad(Math.floor(s / 86400))],
    ['hours', pad(Math.floor(s / 3600) % 24)],
    ['minutes', pad(Math.floor(s / 60) % 60)],
    ['seconds', pad(s % 60)],
  ]
  return {
    open: left <= 0,
    parts,
    short: `${+parts[0][1]}d ${parts[1][1]}h ${parts[2][1]}m ${parts[3][1]}s`,
    pinLength: sync.pinLength,
  }
}
