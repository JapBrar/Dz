import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const keysFile = path.join(root, 'secret', 'keys.env')

// Reads secret/keys.env. Real environment variables win over the file.
export function readKeys() {
  const out = {}
  if (fs.existsSync(keysFile)) {
    for (const line of fs.readFileSync(keysFile, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)
      if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  for (const name of ['BIRTHDAY_PIN', 'VAULT_KEY']) {
    if (process.env[name]) out[name] = process.env[name]
  }
  return out
}
