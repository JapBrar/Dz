import { useState } from 'react'
import content from '../content.js'

export default function Wallpaper({ blur }) {
  const [photo, setPhoto] = useState(false)
  return (
    <div className={`absolute inset-0 overflow-hidden ${blur ? 'scale-105 blur-md' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d1440" />
            <stop offset=".45" stopColor="#7b3a7d" />
            <stop offset=".7" stopColor="#ee7f72" />
            <stop offset="1" stopColor="#ffc48a" />
          </linearGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a54a78" />
            <stop offset="1" stopColor="#6b2c66" />
          </linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6d2d6c" />
            <stop offset="1" stopColor="#331a52" />
          </linearGradient>
          <linearGradient id="h3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a1c55" />
            <stop offset="1" stopColor="#150c2c" />
          </linearGradient>
        </defs>
        <rect width="1600" height="1000" fill="url(#sky)" />
        <circle cx="1080" cy="520" r="120" fill="#ffe0b0" />
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={(i * 397) % 1600} cy={(i * 137) % 360} r={(i % 3) * 0.6 + 0.8} fill="#fff" opacity=".6" />
        ))}
        <path d="M0 640C240 520 420 560 640 640s460 60 640-40 240-70 320-50v450H0z" fill="url(#h1)" />
        <path d="M0 760c200-110 420-90 640 0s520 70 960-110v350H0z" fill="url(#h2)" />
        <path d="M0 830c300 60 480-70 800-20s480 110 800-10v200H0z" fill="url(#h3)" />
      </svg>
      <img
        src={content.wallpaper}
        alt=""
        onLoad={() => setPhoto(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${photo ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
