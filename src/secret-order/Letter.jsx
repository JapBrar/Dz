import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { burst, play } from '../shared/effects.js'
import { Big } from './SecretOrder.jsx'

export default function Letter({ content, media, next }) {
  const t = content.letter
  const [photos, setPhotos] = useState([])
  const [kisses, setKisses] = useState(0)

  useEffect(() => {
    let live = true
    Promise.all((t.photos ?? []).map((name) => media(name).catch(() => null))).then(
      (urls) => live && setPhotos(urls.filter(Boolean)),
    )
    return () => {
      live = false
    }
  }, [])

  const kiss = () => {
    play('unlock')
    burst({ type: 'hearts', count: 150, rain: true })
    setKisses(kisses + 1)
  }
  const rule = <div className="my-5 border-t-2 border-dashed border-neutral-400" />

  return (
    <div className="flex min-h-full flex-col items-center px-4 pt-16 pb-12">
      <div className="relative z-10 h-5 w-full max-w-md rounded-full bg-[#061718] shadow-lg" aria-hidden="true" />
      <div className="-mt-2 w-[92%] max-w-[25rem] overflow-hidden">
        <motion.article
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          transition={{ duration: 4, ease: 'linear' }}
          className="bg-paper px-6 pt-9 pb-8 font-receipt text-[17px] leading-relaxed text-[#1d1d1d]"
        >
          <header className="text-center">
            <h1 className="text-2xl font-bold">{t.shop}</h1>
            {t.meta.map((m) => (
              <p key={m}>{m}</p>
            ))}
          </header>
          {rule}
          <ul className="flex flex-col gap-2">
            {t.items.map((i) => (
              <li key={i.name} className="flex justify-between gap-4">
                <span>
                  {i.name} <span className="whitespace-nowrap text-neutral-600">{i.qty}</span>
                </span>
                <span className="text-right">{i.price}</span>
              </li>
            ))}
          </ul>
          {rule}
          <p className="flex justify-between gap-4 text-xl font-bold">
            <span>{t.totalLabel}</span>
            <span className="text-right">{t.total}</span>
          </p>
          {rule}
          <div className="flex flex-col gap-4">
            {t.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-6 font-bold">{t.signoff}</p>
          {photos.length > 0 && (
            <div className="mt-6 flex flex-col gap-3">
              {photos.map((src) => (
                <img key={src} src={src} alt="Us" className="w-full" />
              ))}
            </div>
          )}
          {rule}
          <p className="text-center">{t.footer}</p>
          <div className="mx-auto mt-5 h-14 w-52 bg-[repeating-linear-gradient(90deg,#1d1d1d_0_3px,transparent_3px_5px,#1d1d1d_5px_6px,transparent_6px_10px,#1d1d1d_10px_14px,transparent_14px_17px)]" aria-hidden="true" />
        </motion.article>
      </div>
      <div className="mt-9 flex flex-col items-center gap-4">
        <Big onClick={kiss}>{t.button}</Big>
        {kisses > 0 && (
          <button onClick={next} className="min-h-11 px-4 underline underline-offset-4">
            Finish
          </button>
        )}
      </div>
    </div>
  )
}
