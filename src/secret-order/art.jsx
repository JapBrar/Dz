// Hand-drawn art for Part 2. Each filling is drawn around (0, 0).
export const fillings = {
  paneer: (
    <g>
      {[[-28, -6, -12], [2, -14, 10], [30, -2, -6], [-10, 14, 18], [20, 18, -20]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x="-13" y="-9" width="26" height="22" rx="4" fill="#dcb877" />
          <rect x="-13" y="-12" width="26" height="20" rx="4" fill="#fff6df" />
          <path d="M-8-9l12 14M-1-10l11 13" stroke="#b9772f" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </g>
  ),
  falafel: (
    <g>
      {[[-25, -4], [4, -13], [29, 4], [-3, 16]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 70})`}>
          <circle r="16" fill="#6f4219" />
          <circle cx="-1" cy="-2" r="13.500" fill="#95602a" />
          <g fill="#c08a45">
            <circle cx="-6" cy="-5" r="2.500" />
            <circle cx="4" cy="-7" r="2" />
            <circle cx="6" cy="3" r="2.500" />
            <circle cx="-4" cy="5" r="2" />
          </g>
          <circle cx="0" cy="-1" r="1.800" fill="#7fae3f" />
        </g>
      ))}
    </g>
  ),
  garlic: (
    <path d="M-40 6c8-22 16-22 20-4s12 16 18-6 14-18 18 2 14 14 24-6" fill="none" stroke="#fffdf2" strokeWidth="13" strokeLinecap="round" />
  ),
  fries: (
    <g fill="#f8c840" stroke="#d99a1c" strokeWidth="1.500">
      {[[-28, 0, 35], [-12, -8, -18], [4, 6, 60], [16, -10, 8], [30, 6, -40], [-4, 16, 88]].map(([x, y, r], i) => (
        <rect key={i} x="-5" y="-24" width="10" height="48" rx="2" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </g>
  ),
  pickle: (
    <g>
      {[[-26, -4], [6, -14], [28, 8], [-4, 16]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="14" fill="#5f8f2f" />
          <circle r="11" fill="#b3cf62" />
          <g fill="#e6efb4">
            <ellipse cy="-5" rx="1.800" ry="3" />
            <ellipse cx="5" cy="3" rx="1.800" ry="3" />
            <ellipse cx="-5" cy="3" rx="1.800" ry="3" />
          </g>
        </g>
      ))}
    </g>
  ),
  turnip: (
    <g fill="#ff5f9e" stroke="#d93a7c" strokeWidth="1.500">
      {[[-26, 4, 20], [-8, -10, -35], [10, 8, 70], [26, -6, 10]].map(([x, y, r], i) => (
        <rect key={i} x="-7" y="-19" width="14" height="38" rx="4" transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </g>
  ),
  tomato: (
    <g>
      {[[-22, 2], [10, -10], [26, 14]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="17" fill="#d4301f" />
          <circle r="13" fill="#f0604a" />
          {[0, 90, 180, 270].map((r) => (
            <ellipse key={r} cy="-7" rx="3.500" ry="4.500" fill="#ffc07a" transform={`rotate(${r})`} />
          ))}
        </g>
      ))}
    </g>
  ),
  chilli: (
    <g>
      {[[-18, -6, -25], [18, 4, 30], [-2, 14, 5]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-20-5c14-4 30-2 42 10-16 4-34 4-42-2z" fill="#e2281c" />
          <path d="M-20-3l-9-5" stroke="#3f8a3a" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </g>
  ),
}

export const Filling = ({ name, className }) => (
  <svg viewBox="-55 -38 110 76" className={className} aria-hidden="true">
    {fillings[name]}
  </svg>
)

// The bread lives in a 470 x 310 space. Fillings are stored in those units.
export const BREAD = { w: 470, h: 310, cx: 235, cy: 154 }

function Flatbread({ pieces }) {
  return (
    <>
      <path d="M235 18c130-6 218 58 216 136s-88 138-216 138S18 236 18 154 110 24 235 18z" fill="#e9bd78" />
      <path d="M235 30c120-5 202 54 200 124S354 278 235 278 34 224 34 154 120 35 235 30z" fill="#f6d79c" />
      <g fill="#c98a45" opacity=".55">
        {[[90, 110, 16, 9], [140, 62, 12, 7], [330, 66, 18, 8], [396, 130, 12, 8], [380, 210, 17, 9], [110, 220, 18, 8], [230, 252, 15, 6], [235, 52, 9, 5], [62, 165, 8, 6]].map(([x, y, a, b], i) => (
          <ellipse key={i} cx={x} cy={y} rx={a} ry={b} />
        ))}
      </g>
      {pieces.map((p) => (
        <g key={p.id} transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(.85)`}>
          {fillings[p.art]}
        </g>
      ))}
    </>
  )
}

export const Bread = ({ pieces, className }) => (
  <svg viewBox="0 0 470 310" className={className} aria-hidden="true">
    <ellipse cx="235" cy="165" rx="222" ry="138" fill="#000" opacity=".25" />
    <Flatbread pieces={pieces} />
  </svg>
)

// The underside you see once a side has been folded over.
const Underside = () => (
  <>
    <path d="M235 18c130-6 218 58 216 136s-88 138-216 138S18 236 18 154 110 24 235 18z" fill="#eec583" stroke="#cf9a50" strokeWidth="4" />
    <g fill="#b97a38" opacity=".5">
      {[[80, 120, 15, 8], [105, 190, 13, 8], [60, 160, 8, 6], [390, 115, 15, 8], [365, 195, 13, 8], [415, 165, 8, 6]].map(([x, y, a, b], i) => (
        <ellipse key={i} cx={x} cy={y} rx={a} ry={b} />
      ))}
    </g>
  </>
)

export const FOLD = { left: 140, right: 330, reach: 122, bottom: 292, top: 56 }

// left, right and roll each go from 0 (flat) to 1 (finished).
export function FoldingBread({ pieces, left, right, roll }) {
  const { left: L, right: R, bottom, top } = FOLD
  const edge = bottom - roll * (bottom - top)
  const thick = 14 + roll * 62
  const flap = (x, p, clip) => {
    const s = Math.cos(Math.PI * p)
    return (
      <g transform={`translate(${x} 0) scale(${Math.abs(s) < 0.01 ? 0.01 : s} 1) translate(${-x} 0)`}>
        <g clipPath={`url(#${clip})`}>{s > 0 ? <Flatbread pieces={pieces} /> : <Underside />}</g>
      </g>
    )
  }
  return (
    <>
      <defs>
        <clipPath id="fold-mid"><rect x={L - 0.5} y="0" width={R - L + 1} height="310" /></clipPath>
        <clipPath id="fold-left"><rect x="0" y="0" width={L} height="310" /></clipPath>
        <clipPath id="fold-right"><rect x={R} y="0" width={470 - R} height="310" /></clipPath>
        <clipPath id="fold-above"><rect x="-40" y="0" width="550" height={roll ? edge : 310} /></clipPath>
        <linearGradient id="fold-roll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9dfae" />
          <stop offset=".55" stopColor="#eabf7b" />
          <stop offset="1" stopColor="#b97d3a" />
        </linearGradient>
      </defs>
      <g clipPath="url(#fold-above)">
        <g clipPath="url(#fold-mid)"><Flatbread pieces={pieces} /></g>
        {flap(L, left, 'fold-left')}
        {flap(R, right, 'fold-right')}
      </g>
      {roll > 0 && (
        <g>
          <rect x={L - 5} y={edge - thick / 2 + 7} width={R - L + 10} height={thick} rx={thick / 2} fill="#000" opacity=".25" />
          <rect x={L - 5} y={edge - thick / 2} width={R - L + 10} height={thick} rx={Math.min(26, thick / 2)} fill="url(#fold-roll)" />
          <g fill="#b97a38" opacity=".5">
            <ellipse cx="180" cy={edge - thick * 0.1} rx="15" ry={thick * 0.1} />
            <ellipse cx="248" cy={edge + thick * 0.15} rx="12" ry={thick * 0.08} />
            <ellipse cx="298" cy={edge - thick * 0.15} rx="14" ry={thick * 0.09} />
          </g>
        </g>
      )}
    </>
  )
}
// The plushie: felt bread, paper wrap, visible stitches.
export function Plush({ awake, className }) {
  return (
    <svg viewBox="0 0 260 340" className={className} aria-hidden="true">
      <ellipse cx="130" cy="325" rx="78" ry="11" fill="#000" opacity=".3" />
      <path d="M52 190c-26 4-34 24-26 36 9 9 24 2 32-10zM208 190c26 4 34 24 26 36-9 9-24 2-32-10z" fill="#eac086" />
      <g transform="translate(130 62)">
        <path d="M-74 22c-12-28 10-48 30-40 4-26 38-28 46-10 16-16 48-6 44 18 24-2 34 18 26 34z" fill="#78b543" />
        <path d="M-74 22c-12-28 10-48 30-40" fill="none" stroke="#cfe8a8" strokeWidth="3" strokeDasharray="6 6" />
        <g transform="translate(-34 2) scale(.7)">{fillings.fries}</g>
        <circle cx="10" cy="-2" r="19" fill="#d4301f" />
        <circle cx="10" cy="-2" r="14" fill="#f0604a" />
        <g transform="translate(46 4) scale(.65)">{fillings.turnip}</g>
      </g>
      <path d="M50 92c0-22 160-22 160 0l-10 196c-2 34-138 34-140 0z" fill="#f3cf94" />
      <path d="M50 92c0-22 160-22 160 0s-160 22-160 0z" fill="#dfae68" />
      <path d="M60 110l8 170" stroke="#c48c48" strokeWidth="3" strokeDasharray="8 7" strokeLinecap="round" />
      <path d="M56 212c40 16 108 16 148 0l-4 78c-3 34-137 34-140 0z" fill="#fbf8f1" />
      <path d="M57 228c40 16 106 16 146 0l-1 16c-40 16-104 16-144 0zM59 262c40 16 102 16 142 0l-1 16c-40 16-100 16-140 0z" fill="#ff5f9e" />
      <path d="M56 212c40 16 108 16 148 0" fill="none" stroke="#d9d2c0" strokeWidth="3" strokeDasharray="7 6" />
      <ellipse cx="84" cy="176" rx="13" ry="8" fill="#ff8f8f" opacity=".75" />
      <ellipse cx="176" cy="176" rx="13" ry="8" fill="#ff8f8f" opacity=".75" />
      {awake ? (
        <>
          <g fill="#2d1b12">
            <circle cx="100" cy="154" r="12" />
            <circle cx="160" cy="154" r="12" />
          </g>
          <g fill="#fff">
            <circle cx="104" cy="149" r="4" />
            <circle cx="164" cy="149" r="4" />
          </g>
          <path d="M116 172c4 14 24 14 28 0z" fill="#8a2a2a" stroke="#2d1b12" strokeWidth="3" strokeLinejoin="round" />
        </>
      ) : (
        <g fill="none" stroke="#2d1b12" strokeWidth="4" strokeLinecap="round">
          <path d="M88 154c6 7 18 7 24 0M148 154c6 7 18 7 24 0M122 176c4 4 12 4 16 0" />
        </g>
      )}
    </svg>
  )
}
