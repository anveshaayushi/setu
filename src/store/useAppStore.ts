/**
 * Global app state (Zustand, saved to localStorage).
 * @example
 *   const xp = useAppStore((s) => s.xp)
 *   const addXP = useAppStore((s) => s.addXP)
 *   addXP(10)
 * Always select single fields like above — selecting the whole store re-renders on every change.
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lang } from '../api/types'

export interface Student { id: string; code: string; name: string }

interface AppState {
  student: Student | null
  language: Lang
  xp: number
  streak: number
  lastActiveDay: string | null
  completedLessons: string[]
  soundOn: boolean
  placementDone: boolean
  /** Name typed on Welcome, used when the student is created after Placement. */
  draftName: string

  setStudent: (s: Student | null) => void
  setLanguage: (l: Lang) => void
  addXP: (n: number) => void
  completeLesson: (lessonId: string) => void
  setPlacementDone: (done: boolean) => void
  setDraftName: (name: string) => void
  toggleSound: () => void
  reset: () => void
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

const initial = {
  student: null,
  language: 'hi' as Lang,
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  completedLessons: [] as string[],
  soundOn: true,
  placementDone: false,
  draftName: '',
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initial,
      setStudent: (student) => set({ student }),
      setLanguage: (language) => set({ language }),
      addXP: (n) =>
        set((s) => {
          const today = dayKey(new Date())
          if (s.lastActiveDay === today) return { xp: s.xp + n }
          const y = new Date()
          y.setDate(y.getDate() - 1)
          const streak = s.lastActiveDay === dayKey(y) ? s.streak + 1 : 1
          return { xp: s.xp + n, streak, lastActiveDay: today }
        }),
      completeLesson: (id) =>
        set((s) => (s.completedLessons.includes(id) ? s : { completedLessons: [...s.completedLessons, id] })),
      setPlacementDone: (placementDone) => set({ placementDone }),
      setDraftName: (draftName) => set({ draftName }),
      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),
      reset: () => set(initial),
    }),
    { name: 'setu-app', version: 1 },
  ),
)
