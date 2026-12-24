/**
 * StatPill — small icon + number for the top bar (streak, XP, hearts).
 * Props: icon, value, tone 'streak' | 'xp' | 'info', label (screen readers).
 * @example <StatPill tone="streak" icon={<FlameIcon className="size-6" />} value={3} label="Day streak" />
 */
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

const TONES = { streak: 'text-streak-dark', xp: 'text-xp-dark', info: 'text-info' }

export function StatPill({ icon, value, tone, label }: { icon: ReactNode; value: ReactNode; tone: keyof typeof TONES; label: string }) {
  return (
    <span className={cn('flex min-h-12 items-center gap-1 font-display text-lg font-extrabold', TONES[tone])} aria-label={`${label}: ${value}`}>
      {icon}
      {value}
    </span>
  )
}
