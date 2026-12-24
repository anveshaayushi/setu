/** The "writing dial": a knob with three help modes. Tap a label (or the knob) to turn it. */
import { motion } from 'framer-motion'
import type { HelpMode } from '../../api/types'
import { cn } from '../../lib/cn'
import { feedback } from '../../lib/feedback'

const MODES: { mode: HelpMode; label: string; sub: string; angle: number }[] = [
  { mode: 'hints', label: 'Hints', sub: 'I fix it myself', angle: -60 },
  { mode: 'rewrite', label: 'Rewrite', sub: 'Show better answer', angle: 0 },
  { mode: 'score', label: 'Score', sub: 'Only marks', angle: 60 },
]

export function HelpDial({ value, onChange }: { value: HelpMode; onChange: (m: HelpMode) => void }) {
  const current = MODES.find((m) => m.mode === value) ?? MODES[1]
  const turn = () => {
    const i = MODES.indexOf(current)
    onChange(MODES[(i + 1) % MODES.length].mode)
    feedback.tap()
  }
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={turn}
        aria-label={`Help mode: ${current.label}. Tap to change.`}
        className="relative grid size-24 place-items-center rounded-full border-4 border-line bg-white shadow-[0_5px_0_var(--color-line)] active:translate-y-1 active:shadow-none"
      >
        <motion.span
          className="absolute inset-2 rounded-full bg-info-soft"
          animate={{ rotate: current.angle }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <span className="absolute left-1/2 top-1 h-6 w-2 -translate-x-1/2 rounded-full bg-info" />
        </motion.span>
        <span className="relative font-display text-sm font-extrabold text-info-dark">{current.label}</span>
      </button>
      <div role="radiogroup" aria-label="Help mode" className="grid w-full grid-cols-3 gap-2">
        {MODES.map((m) => (
          <button
            key={m.mode}
            type="button"
            role="radio"
            aria-checked={m.mode === value}
            onClick={() => {
              onChange(m.mode)
              feedback.tap()
            }}
            className={cn(
              'flex min-h-12 flex-col items-center justify-center rounded-xl border-2 px-1 py-1.5 text-center transition-transform active:translate-y-0.5',
              m.mode === value ? 'border-info bg-info-soft text-info-dark' : 'border-line text-muted',
            )}
          >
            <span className="font-display text-base font-extrabold">{m.label}</span>
            <span className="text-xs leading-tight">{m.sub}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
