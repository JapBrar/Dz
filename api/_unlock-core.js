import { UNLOCK_AT } from '../unlock-time.js'

// Shared by the Vercel function and the local dev server.
// Only the local dev server can pass a fake `now`.
export function handleUnlock({ method, body, now, env }) {
  const unlockAt = Date.parse(UNLOCK_AT)
  const pin = (env.BIRTHDAY_PIN || '').trim()
  const key = (env.VAULT_KEY || '').trim()

  if (method === 'GET') {
    return { status: 200, json: { now, unlockAt, pinLength: pin.length || 4 } }
  }
  if (method !== 'POST') return { status: 405, json: { error: 'method' } }

  // Time first, so nobody can test PIN guesses early.
  if (now < unlockAt) return { status: 423, json: { error: 'early', now, unlockAt } }
  if (!pin || !key) return { status: 500, json: { error: 'not-configured' } }

  let data = body
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data)
    } catch {
      data = null
    }
  }
  if (String(data?.pin ?? '') !== pin) return { status: 401, json: { error: 'wrong-pin' } }
  return { status: 200, json: { key } }
}
