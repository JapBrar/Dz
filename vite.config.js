import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { handleUnlock } from './api/_unlock-core.js'
import { readKeys } from './tools/keys.mjs'

// Runs the same unlock code as Vercel during local preview.
// FAKE_NOW exists only here; the deployed function never reads it.
function localUnlock() {
  const offset = process.env.FAKE_NOW ? Number(process.env.FAKE_NOW) - Date.now() : 0
  return {
    name: 'local-unlock',
    configureServer(server) {
      server.middlewares.use('/api/unlock', async (req, res) => {
        let body = ''
        for await (const chunk of req) body += chunk
        const { status, json } = handleUnlock({
          method: req.method,
          body,
          now: Date.now() + offset,
          env: readKeys(),
        })
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Cache-Control', 'no-store')
        res.end(JSON.stringify(json))
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localUnlock()],
  server: { watch: { ignored: ['**/secret/**'] }, fs: { deny: ['**/secret/**', '.env*'] } },
  build: {
    rollupOptions: {
      // Plain hashed names, so file names give nothing away.
      output: { chunkFileNames: 'assets/[hash].js', entryFileNames: 'assets/[hash].js', assetFileNames: 'assets/[hash][extname]' },
    },
  },
})
