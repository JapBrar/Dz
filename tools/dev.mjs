// Local preview.
//   npm run dev            real time
//   npm run dev:almost     pretends it is 20 seconds before the unlock
//   npm run dev:unlocked   pretends the unlock time has passed
//   npm run dev:phone      same as unlocked, but reachable from a phone on the same Wi-Fi
import { createServer } from 'vite'
import { UNLOCK_AT } from '../unlock-time.js'

const args = process.argv.slice(2)
const shift = { almost: -20_000, unlocked: 60_000 }[args[0]]
if (shift !== undefined) process.env.FAKE_NOW = String(Date.parse(UNLOCK_AT) + shift)

// Phones only allow decryption and the mic over HTTPS, so phone mode uses a self-signed certificate.
let options = {}
if (args.includes('phone')) {
  // Without the certificate package it falls back to HTTP, where Part 2 can't open.
  const ssl = await import('@vitejs/plugin-basic-ssl').catch(() => null)
  if (!ssl) console.log('\n  No HTTPS: only Part 1 will work on a phone.')
  options = { plugins: ssl ? [ssl.default()] : [], server: { host: true, port: 5174, strictPort: true } }
}

const server = await createServer(options)
await server.listen()
if (shift !== undefined) console.log(`\n  TEST MODE: pretending it is ${new Date(+process.env.FAKE_NOW).toString()}`)
server.printUrls()
