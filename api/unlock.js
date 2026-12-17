import { handleUnlock } from './_unlock-core.js'

export default function handler(req, res) {
  const { status, json } = handleUnlock({
    method: req.method,
    body: req.body,
    now: Date.now(),
    env: process.env,
  })
  res.setHeader('Cache-Control', 'no-store')
  res.status(status).json(json)
}
