import type { Level } from '../api/types'

/** Human names for the 6 levels (shown in LevelDot labels and the progress screen). */
export const LEVEL_INFO: Record<Level, { short: string; name: string }> = {
  1: { short: 'L1', name: 'Mother tongue' },
  2: { short: 'L2', name: 'Mother tongue + English terms' },
  3: { short: 'L3', name: 'Mixed' },
  4: { short: 'L4', name: 'English + glosses' },
  5: { short: 'L5', name: 'Simple English' },
  6: { short: 'L6', name: 'Textbook English' },
}

/** Static class names so Tailwind can see them. */
export const LEVEL_BG: Record<Level, string> = {
  1: 'bg-level-1',
  2: 'bg-level-2',
  3: 'bg-level-3',
  4: 'bg-level-4',
  5: 'bg-level-5',
  6: 'bg-level-6',
}

export function clampLevel(n: number): Level {
  return Math.min(6, Math.max(1, Math.round(n))) as Level
}

/** Levels 1–3 are mainly mother tongue (speak in Indian language), 4–6 mainly English. */
export function isMotherTongueLevel(level: Level): boolean {
  return level <= 3
}
