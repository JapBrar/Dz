import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import '@fontsource/lilita-one'
import '@fontsource/courier-prime'
import '@fontsource/courier-prime/700.css'
import { Back } from '../shared/icons.jsx'
import { storage } from '../vault/open-vault.js'
import { Plush } from './art.jsx'
import { Build, Shop, Wrap } from './making.jsx'
import { Delivery } from './delivery.jsx'
import Candles from './Candles.jsx'
import Letter from './Letter.jsx'

const order = ['shop', 'build', 'wrap', 'delivery', 'candles', 'letter']
const views = { shop: Shop, build: Build, wrap: Wrap, delivery: Delivery, candles: Candles, letter: Letter }
const DONE = 'order-done'

export const Big = ({ children, className = '', ...p }) => (
  <button {...p} className={`min-h-14 rounded-full bg-mustard px-9 font-shop text-xl text-[#3a2300] shadow-[0_5px_0_#b57a08] transition hover:brightness-105 active:translate-y-1 active:shadow-[0_1px_0_#b57a08] ${className}`}>
    {children}
  </button>
)

function Again({ text, pick }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-4 p-6 text-center">
      <Plush awake className="anim-breathe h-56" />
      <h1 className="font-shop text-5xl text-mustard">{text.title}</h1>
      <p className="mb-4 text-lg">{text.detail}</p>
      <Big onClick={() => pick('letter')}>{text.letter}</Big>
      <button onClick={() => pick('shop')} className="min-h-11 px-4 underline underline-offset-4">{text.restart}</button>
    </div>
  )
}

export default function SecretOrder({ vault, go }) {
  const { content, media } = vault
  const [pieces, setPieces] = useState([]) // what she put on the bread
  const [finished, setFinished] = useState(() => storage.get(DONE) === 'yes')
  const [step, setStep] = useState(finished ? 'again' : 'shop')

  const next = () => {
    if (step === 'letter') {
      storage.set(DONE, 'yes')
      setFinished(true)
      return setStep('again')
    }
    setStep(order[order.indexOf(step) + 1])
  }

  const View = views[step]
  return (
    <div className="relative h-full bg-night bg-[linear-gradient(#ffffff0a_2px,transparent_2px),linear-gradient(90deg,#ffffff0a_2px,transparent_2px)] bg-size-[56px_56px] text-paper">
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="h-full overflow-x-hidden overflow-y-auto">
          {View ? <View content={content} media={media} next={next} pieces={pieces} setPieces={setPieces} /> : <Again text={content.again} pick={setStep} />}
        </motion.div>
      </AnimatePresence>
      {finished && (
        <button onClick={() => (step === 'again' ? go('desktop') : setStep('again'))} className="absolute top-3 left-3 z-40 flex min-h-11 items-center gap-1 rounded-full bg-black/40 px-4">
          <Back /> {step === 'again' ? 'Desktop' : 'Back'}
        </button>
      )}
    </div>
  )
}
