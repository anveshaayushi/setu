/**
 * LevelDot — coloured dot showing a sentence's level (1 = mother tongue … 6 = textbook English).
 * Pops when the level changes.
 *
 * Props: level 1–6, size 'sm' | 'md', showLabel (adds "L3"), className.
 *
 * @example <LevelDot level={3} />   <LevelDot level={5} showLabel />
 */
import { motion } from 'framer-motion'
import type { Level } from '../api/types'
import { cn } from '../lib/cn'
import { LEVEL_BG, LEVEL_INFO } from '../lib/levels'

export interface LevelDotProps {
  level: Level
  size?: 'sm' | 'md'
  showLabel?: boolean
  className?: string
}

export function LevelDot({ level, size = 'md', showLabel, className }: LevelDotProps) {
  return (
    <span
      className={cn('inline-flex shrink-0 items-center gap-1.5', className)}
      title={`${LEVEL_INFO[level].short} · ${LEVEL_INFO[level].name}`}
      aria-label={`Level ${level}: ${LEVEL_INFO[level].name}`}
    >
      <motion.span
        key={level}
        initial={{ scale: 0.4 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
        className={cn('block rounded-full ring-2 ring-white', LEVEL_BG[level], size === 'md' ? 'size-3.5' : 'size-2.5')}
      />
      {showLabel && <span className="font-display text-sm font-extrabold text-muted">{LEVEL_INFO[level].short}</span>}
    </span>
  )
}
