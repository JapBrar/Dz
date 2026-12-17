import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import LockScreen from './desktop/LockScreen.jsx'
import Desktop from './desktop/Desktop.jsx'
import Dizaflix from './dizaflix/Dizaflix.jsx'
import Vault from './vault/Vault.jsx'

const stages = { lock: LockScreen, desktop: Desktop, flix: Dizaflix, vault: Vault }

export default function App() {
  const [stage, setStage] = useState('lock')

  // The phone's back button moves between stages instead of leaving the site.
  useEffect(() => {
    history.replaceState({ stage: 'lock' }, '')
    const onPop = (e) => setStage(stages[e.state?.stage] ? e.state.stage : 'lock')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const go = useCallback((next) => {
    if (history.state?.stage === next) return
    history.pushState({ stage: next }, '')
    setStage(next)
  }, [])

  const Stage = stages[stage]
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={stage}
        className="h-dvh w-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Stage go={go} />
      </motion.main>
    </AnimatePresence>
  )
}
