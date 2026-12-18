/**
 * ProgressBar — rounded animated bar.
 *
 * Props: value 0–1, color 'primary' | 'xp' | 'streak' | 'info' (default primary),
 *        size 'sm' | 'md', label (for screen readers), className.
 *
 * @example <ProgressBar value={answered / total} />
 */
import { motion } from 'framer-motion'
import { cn } from '../lib/cn'

export interface ProgressBarProps {
  value: number
  color?: 'primary' | 'xp' | 'streak' | 'info'
  size?: 'sm' | 'md'
  label?: string
  className?: string
}

const FILL = { primary: 'bg-primary', xp: 'bg-xp', streak: 'bg-streak', info: 'bg-info' }

export function ProgressBar({ value, color = 'primary', size = 'md', label = 'Progress', className }: ProgressBarProps) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cn('w-full overflow-hidden rounded-full bg-line', size === 'md' ? 'h-4' : 'h-2.5', className)}
    >
      <motion.div
        className={cn('relative h-full rounded-full', FILL[color])}
        initial={false}
        animate={{ width: `${Math.max(pct, pct > 0 ? 6 : 0)}%` }}
        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
      >
        {size === 'md' && <span className="absolute inset-x-2 top-1 h-1 rounded-full bg-white/35" />}
      </motion.div>
    </div>
  )
}
