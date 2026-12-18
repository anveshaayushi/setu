/**
 * XPToast — "+10 XP" pill that pops in at the top and disappears by itself.
 *
 * Props: show, amount, onDone (called after it hides — set show=false there), duration ms (default 1400).
 *
 * @example
 *   const [xp, setXp] = useState(0)
 *   <XPToast show={xp > 0} amount={xp} onDone={() => setXp(0)} />
 *   // later: setXp(10)
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { feedback } from '../lib/feedback'
import { StarIcon } from './icons'

export interface XPToastProps {
  show: boolean
  amount: number
  onDone: () => void
  duration?: number
}

export function XPToast({ show, amount, onDone, duration = 1400 }: XPToastProps) {
  useEffect(() => {
    if (!show) return
    feedback.xp()
    const id = window.setTimeout(onDone, duration)
    return () => window.clearTimeout(id)
  }, [show, duration, onDone])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center"
          initial={{ opacity: 0, y: -20, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -30, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        >
          <span className="flex items-center gap-1.5 rounded-full border-2 border-xp-dark bg-xp px-4 py-2 font-display text-xl font-extrabold text-white shadow-[0_4px_0_var(--color-xp-dark)]">
            <StarIcon className="size-6" />+{amount} XP
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
