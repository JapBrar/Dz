import { reducedMotion } from './hooks.js'

// One-shot confetti or hearts on a temporary full-screen canvas.
export function burst({ type = 'confetti', count = 160, rain = false, x = 0.5, y = 0.5 } = {}) {
  if (reducedMotion()) return
  const c = document.createElement('canvas')
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const w = window.innerWidth
  const h = window.innerHeight
  c.width = w * dpr
  c.height = h * dpr
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999'
  document.body.append(c)
  const g = c.getContext('2d')
  g.scale(dpr, dpr)
  const colors =
    type === 'hearts'
      ? ['#ff5f9e', '#e2412e', '#ffa3c4', '#ff2d55']
      : ['#f7b92f', '#e2412e', '#ff5f9e', '#5fd0c5', '#fbf8f1']
  const rnd = (a, b) => a + Math.random() * (b - a)
  const bits = Array.from({ length: count }, () => {
    const angle = rnd(0, Math.PI * 2)
    const speed = rnd(3, 15)
    return {
      x: rain ? rnd(0, w) : x * w,
      y: rain ? rnd(-h * 1.1, -20) : y * h,
      vx: rain ? rnd(-0.6, 0.6) : Math.cos(angle) * speed,
      vy: rain ? rnd(2, 5) : Math.sin(angle) * speed - 5,
      size: type === 'hearts' ? rnd(12, 30) : rnd(6, 12),
      spin: rnd(-0.15, 0.15),
      r: rnd(-0.5, 0.5),
      color: colors[Math.floor(Math.random() * colors.length)],
    }
  })
  let last = performance.now()
  const end = last + 9000
  function frame(t) {
    const dt = Math.min(3, (t - last) / 16.7)
    last = t
    g.clearRect(0, 0, w, h)
    let alive = false
    for (const b of bits) {
      if (!rain) {
        b.vy += 0.22 * dt
        b.vx *= 0.985
      }
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.r += b.spin * dt * (type === 'hearts' ? 0.2 : 1)
      if (b.y > h + 40) continue
      alive = true
      g.save()
      g.translate(b.x, b.y)
      g.rotate(b.r)
      g.fillStyle = b.color
      if (type === 'hearts') {
        const s = b.size / 2
        g.beginPath()
        g.moveTo(0, s)
        g.bezierCurveTo(-s * 2, -s * 0.3, -s * 0.9, -s * 1.5, 0, -s * 0.5)
        g.bezierCurveTo(s * 0.9, -s * 1.5, s * 2, -s * 0.3, 0, s)
        g.fill()
      } else {
        g.fillRect(-b.size / 2, -b.size / 4, b.size, b.size / 2)
      }
      g.restore()
    }
    if (alive && t < end) requestAnimationFrame(frame)
    else c.remove()
  }
  requestAnimationFrame(frame)
}

// --- Small synthesised sounds. Only ever called after a tap. ---
let audio
const playing = new Set()
function track(o) {
  playing.add(o)
  o.onended = () => playing.delete(o)
}

function tone(freq, at, length, volume = 0.12, type = 'triangle') {
  const t = audio.currentTime + at
  const o = audio.createOscillator()
  const g = audio.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(volume, t + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  o.connect(g).connect(audio.destination)
  track(o)
  o.start(t)
  o.stop(t + length + 0.05)
}

// A pitch that slides through several notes: [[seconds, frequency], ...]
function slide(points, at, volume, type) {
  const t = audio.currentTime + at
  const length = points[points.length - 1][0]
  const o = audio.createOscillator()
  const g = audio.createGain()
  o.type = type
  o.frequency.setValueAtTime(points[0][1], t)
  for (const [s, f] of points.slice(1)) o.frequency.exponentialRampToValueAtTime(f, t + s)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(volume, t + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, t + length)
  o.connect(g).connect(audio.destination)
  track(o)
  o.start(t)
  o.stop(t + length + 0.05)
}

let tungUntil = 0

// The one recorded clip. Any other sound, or leaving the screen, stops it.
let clip
function stopClip() {
  clip?.pause()
  clip = null
}

// Silences everything at once, including notes that have not started yet.
export function stopSounds() {
  stopClip()
  for (const o of playing) o.stop()
  playing.clear()
  tungUntil = 0
}

export function play(name) {
  try {
    stopClip()
    audio ??= new (window.AudioContext || window.webkitAudioContext)()
    audio.resume()
    if (name === 'pop') tone(620, 0, 0.12, 0.08)
    if (name === 'key') tone(440, 0, 0.07, 0.05)
    if (name === 'no') {
      tone(180, 0, 0.18, 0.1, 'square')
      tone(140, 0.12, 0.25, 0.1, 'square')
    }
    if (name === 'tung' && audio.currentTime >= tungUntil) {
      tungUntil = audio.currentTime + 1.5
      // Three hollow wooden bonks, each a little higher, then a silly spring.
      ;[1, 1.12, 1.3].forEach((k, i) => {
        slide([[0, 560 * k], [0.05, 260 * k], [0.28, 190 * k]], i * 0.3, 0.4, 'sine')
        slide([[0, 1500 * k], [0.05, 700 * k]], i * 0.3, 0.1, 'triangle')
      })
      slide([[0, 180], [0.1, 520], [0.18, 260], [0.27, 600], [0.35, 320], [0.44, 720], [0.6, 900]], 0.95, 0.16, 'triangle')
    }
    if (name === 'polizia') {
      clip = new Audio('/art/polizia.mp3')
      clip.play().catch(() => {})
    }
    if (name === 'intro') {
      ;[98, 147, 196].forEach((f) => tone(f, 0.1, 1.6, 0.16))
      ;[131, 196, 262, 330].forEach((f) => tone(f, 0.55, 2, 0.1))
    }
    if (name === 'unlock') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.6))
    if (name === 'birthday') {
      const G = 392, A = 440, B = 494, C = 523, D = 587, E = 659, F = 698, G2 = 784
      const song = [
        [G, 0.75], [G, 0.25], [A, 1], [G, 1], [C, 1], [B, 2],
        [G, 0.75], [G, 0.25], [A, 1], [G, 1], [D, 1], [C, 2],
        [G, 0.75], [G, 0.25], [G2, 1], [E, 1], [C, 1], [B, 1], [A, 2],
        [F, 0.75], [F, 0.25], [E, 1], [C, 1], [D, 1], [C, 2],
      ]
      let t = 0.2
      for (const [f, beats] of song) {
        tone(f, t, beats * 0.5)
        tone(f * 2, t, beats * 0.35, 0.03, 'sine')
        t += beats * 0.46
      }
    }
  } catch {
    // Sound is a bonus. Never let it break anything.
  }
}
