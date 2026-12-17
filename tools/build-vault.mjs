// Encrypts everything in secret/ into public/vault/.
// Run with: npm run vault   (after every change inside secret/)
import fs from 'node:fs'
import path from 'node:path'
import { createCipheriv, randomBytes } from 'node:crypto'
import { root, keysFile, readKeys } from './keys.mjs'

const secret = path.join(root, 'secret')
const out = path.join(root, 'public', 'vault')
const stop = (msg) => {
  console.error(`\n  STOPPED: ${msg}\n`)
  process.exit(1)
}

const keys = readKeys()
if (!/^\d{4,8}$/.test(keys.BIRTHDAY_PIN || '')) {
  stop('Choose a PIN first. Open secret/keys.env and set BIRTHDAY_PIN to 4-8 digits.')
}
if (!keys.VAULT_KEY) {
  keys.VAULT_KEY = randomBytes(32).toString('base64')
  const text = fs.readFileSync(keysFile, 'utf8')
  fs.writeFileSync(keysFile, text.replace(/^VAULT_KEY=.*$/m, `VAULT_KEY=${keys.VAULT_KEY}`))
  console.log('  Created a new vault key in secret/keys.env')
}
const key = Buffer.from(keys.VAULT_KEY, 'base64')
if (key.length !== 32) stop('VAULT_KEY is damaged. Empty it in secret/keys.env and run this again.')

let content
try {
  content = JSON.parse(fs.readFileSync(path.join(secret, 'content.json'), 'utf8').replace(/^﻿/, ''))
} catch (e) {
  stop(`secret/content.json has a typing mistake (often a missing comma or quote).\n  ${e.message}`)
}

fs.mkdirSync(out, { recursive: true })
for (const f of fs.readdirSync(out)) if (f.endsWith('.bin')) fs.unlinkSync(path.join(out, f))

// File layout: 12-byte IV, ciphertext, 16-byte tag (what the browser's AES-GCM expects).
function seal(data, name = `${randomBytes(8).toString('hex')}.bin`) {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', key, iv)
  fs.writeFileSync(path.join(out, name), Buffer.concat([iv, c.update(data), c.final(), c.getAuthTag()]))
  return name
}

const types = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' }
const files = {}
for (const f of fs.readdirSync(path.join(secret, 'photos'))) {
  const type = types[path.extname(f).toLowerCase()]
  if (!type) {
    if (!f.endsWith('.txt')) console.warn(`  Skipped ${f}: use .jpg, .png or .webp`)
    continue
  }
  files[f] = { file: seal(fs.readFileSync(path.join(secret, 'photos', f))), type }
}
for (const name of content.letter?.photos ?? []) {
  if (!files[name]) console.warn(`  Note: secret/photos/${name} isn't there yet, so the letter will skip it.`)
}

seal(Buffer.from(JSON.stringify({ content, files })), 'index.bin')
console.log(`  Vault ready: ${Object.keys(files).length + 1} encrypted file(s) in public/vault/\n`)
