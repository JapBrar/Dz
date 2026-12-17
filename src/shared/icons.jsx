const Svg = ({ children, className = 'h-5 w-5', ...p }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)

export const Heart = (p) => (
  <Svg {...p} fill="currentColor" stroke="none">
    <path d="M12 21C5 15 2 11.500 2 7.800 2 4.900 4.200 3 6.800 3 9 3 11 4.200 12 6c1-1.800 3-3 5.200-3C19.800 3 22 4.900 22 7.800 22 11.500 19 15 12 21z" />
  </Svg>
)
export const Lock = (p) => (
  <Svg {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
)
export const Play = (p) => (
  <Svg {...p} fill="currentColor" stroke="none">
    <path d="M7 4.500v15l12-7.500z" />
  </Svg>
)
export const Info = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </Svg>
)
export const Close = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)
export const Back = (p) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
)
export const Erase = (p) => (
  <Svg {...p}>
    <path d="M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4" />
  </Svg>
)
export const Wifi = (p) => (
  <Svg {...p}>
    <path d="M3 9.500a13 13 0 0 1 18 0M6.500 13a8 8 0 0 1 11 0M10 16.500a3 3 0 0 1 4 0" />
  </Svg>
)

// Dock and desktop app icons
const art = {
  messages: (
    <>
      <rect width="64" height="64" fill="#34c25b" />
      <path d="M32 15c-11 0-19 6.500-19 15 0 5 3 9 7.500 12-.3 3-1.500 5-3.500 7 4 0 7-1.500 9-3.500 2 .4 4 .5 6 .5 11 0 19-7 19-16s-8-15-19-15z" fill="#fff" />
    </>
  ),
  photos: (
    <>
      <rect width="64" height="64" fill="#f4f1ea" />
      <g transform="rotate(-9 32 32)">
        <rect x="15" y="12" width="32" height="38" rx="2" fill="#fff" stroke="#d8d2c5" />
        <rect x="19" y="16" width="24" height="23" fill="#7fb7e6" />
        <path d="M19 39l8-11 6 7 4-4 6 8z" fill="#3f8f6b" />
        <circle cx="37" cy="22" r="3" fill="#ffd25e" />
      </g>
    </>
  ),
  notes: (
    <>
      <rect width="64" height="64" fill="#fffdf4" />
      <rect width="64" height="18" fill="#ffcf3f" />
      <path d="M12 29h40M12 38h40M12 47h26" stroke="#c9c3b3" strokeWidth="2.500" />
    </>
  ),
  button: (
    <>
      <rect width="64" height="64" fill="#3a3d46" />
      <ellipse cx="32" cy="42" rx="21" ry="10" fill="#1f2127" />
      <path d="M16 34v5c0 5 7 8 16 8s16-3 16-8v-5z" fill="#a3131f" />
      <ellipse cx="32" cy="33" rx="16" ry="9" fill="#f0303f" />
      <ellipse cx="28" cy="30" rx="6" ry="2.500" fill="#ff8a92" />
    </>
  ),
  flix: (
    <>
      <rect width="64" height="64" fill="#0d0d0d" />
      <path d="M20 12h12c9 0 14 8 14 20s-5 20-14 20H20zM29 21v22h2c4 0 6-4 6-11s-2-11-6-11z" fill="#e0202b" fillRule="evenodd" />
    </>
  ),
  vault: (
    <>
      <rect width="64" height="64" fill="#5a2d82" />
      <rect x="13" y="27" width="38" height="25" rx="2" fill="#f7b92f" />
      <rect x="10" y="20" width="44" height="10" rx="2" fill="#ffd066" />
      <path d="M28 20h8v32h-8z" fill="#e0384f" />
      <path d="M32 20c-9-1-13-5-10-9s9 1 10 9c1-8 7-13 10-9s-1 8-10 9z" fill="#e0384f" />
      <circle cx="32" cy="40" r="8" fill="#2b1440" />
      <path d="M28.500 39h7v5h-7zM30 39v-1.500a2 2 0 0 1 4 0V39" fill="none" stroke="#fff" strokeWidth="1.500" />
    </>
  ),
}
export const AppIcon = ({ name, className = 'h-12 w-12' }) => (
  <svg viewBox="0 0 64 64" className={`rounded-[23%] shadow-lg shadow-black/30 ${className}`} aria-hidden="true">
    {art[name]}
  </svg>
)
