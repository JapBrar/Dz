import { useState } from 'react'
import content from '../content.js'
import { Heart } from './icons.jsx'

const looks = [
  'linear-gradient(135deg,#5b2a6e,#c2476b)',
  'linear-gradient(135deg,#1f3b6e,#7a4fa3)',
  'linear-gradient(135deg,#7c2438,#e08a4f)',
  'linear-gradient(135deg,#14505c,#4a9c8c)',
  'linear-gradient(135deg,#3a2a6b,#b0629a)',
]

// Shows the photo, or a soft placeholder until the file exists.
// The file name is only printed during local preview, never on the live site.
export default function Photo({ src, alt = '', className = '', label = true }) {
  const [failed, setFailed] = useState(null)
  if (!src || failed === src) {
    const n = [...(src || '')].reduce((a, c) => a + c.charCodeAt(0), 0)
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-1 ${className}`}
        style={{ background: looks[n % looks.length] }}
      >
        {label && <Heart className="h-6 w-6 text-white/60" />}
        {label && import.meta.env.DEV && (
          <span className="text-[10px] text-white/70">{src?.split('/').pop()}</span>
        )}
      </div>
    )
  }
  return (
    <img src={src} alt={alt} style={{ objectPosition: content.focus[src] }} draggable={false} onError={() => setFailed(src)} className={`object-cover ${className}`} />
  )
}
