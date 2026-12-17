import { useState } from 'react'
import { motion, useDragControls, useMotionValue } from 'motion/react'
import { Back } from '../shared/icons.jsx'

export default function Window({ title, size, index, z, phone, area, onClose, onFocus, children }) {
  const drag = useDragControls()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [big, setBig] = useState(false)
  const full = phone || big

  const zoom = () => {
    x.set(0)
    y.set(0)
    setBig(!big)
  }

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      drag={!full}
      dragControls={drag}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={area}
      dragElastic={0.05}
      onPointerDownCapture={onFocus}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
      style={{
        x,
        y,
        zIndex: z,
        ...(full
          ? { inset: 0 }
          : {
              width: `min(${size[0]}px, 92vw)`,
              height: `min(${size[1]}px, calc(100% - 100px))`,
              left: `calc(50% - min(${size[0]}px, 92vw) / 2 + ${(index % 4) * 34 - 50}px)`,
              top: 14 + (index % 4) * 26,
            }),
      }}
      className={`absolute flex flex-col overflow-hidden bg-[#fdfdfd] text-neutral-900 shadow-2xl shadow-black/50 ${full ? '' : 'rounded-xl ring-1 ring-black/20'}`}
    >
      <header
        onPointerDown={(e) => !full && drag.start(e)}
        onDoubleClick={() => !phone && zoom()}
        className="relative flex h-11 shrink-0 touch-none items-center justify-center border-b border-black/10 bg-[#ececee] select-none"
      >
        {phone ? (
          <button onClick={onClose} className="absolute left-1 flex h-11 items-center gap-0.5 px-2 text-blue-600">
            <Back /> Desktop
          </button>
        ) : (
          <div className="absolute left-3 flex gap-2" onPointerDown={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={onClose} className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
            <button aria-label="Minimise" onClick={onClose} className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" />
            <button aria-label="Zoom" onClick={zoom} className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
          </div>
        )}
        <h2 className="text-sm font-semibold text-neutral-700">{title}</h2>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
    </motion.section>
  )
}
