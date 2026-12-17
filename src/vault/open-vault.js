// Fetches and decrypts Part 2. The key only ever comes from /api/unlock.
const STORE = 'vault-key'
export const storage = {
  get: (k) => {
    try { return localStorage.getItem(k) } catch { return null }
  },
  set: (k, v) => {
    try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch { /* private mode */ }
  },
}

async function decryptFile(key, file) {
  const res = await fetch(`/vault/${file}`, { cache: file === 'index.bin' ? 'no-store' : 'default' })
  if (!res.ok) throw new Error('missing-vault')
  const buf = await res.arrayBuffer()
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, new Uint8Array(buf, 12))
}

async function openWith(rawKey) {
  const bytes = Uint8Array.from(atob(rawKey), (c) => c.charCodeAt(0))
  const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt'])
  const { content, files } = JSON.parse(new TextDecoder().decode(await decryptFile(key, 'index.bin')))
  const cache = {}
  // Returns a blob URL, or null if that photo or video hasn't been added.
  const media = (name) =>
    files[name]
      ? (cache[name] ??= decryptFile(key, files[name].file)
          .then((data) => URL.createObjectURL(new Blob([data], { type: files[name].type })))
          .catch((e) => {
            delete cache[name] // allow a retry
            throw e
          }))
      : Promise.resolve(null)
  return { content, media }
}

// After the first unlock she can come back without the PIN.
export async function reopenVault() {
  const key = storage.get(STORE)
  return key ? openWith(key) : null
}

export async function unlockVault(pin) {
  const res = await fetch('/api/unlock', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error)
  const vault = await openWith(data.key)
  storage.set(STORE, data.key)
  return vault
}
