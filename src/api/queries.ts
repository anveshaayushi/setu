/**
 * React hooks for every API call (TanStack Query). Use these inside components.
 * Chapter + levels are cached in IndexedDB so they work in airplane mode.
 *
 * @example
 *   const { data: chapter, isLoading } = useChapter()
 *   const progress = useProgress()
 *   const create = useCreateStudent(); create.mutate({ name, language, class: 11 })
 */
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { CHAPTER_ID } from '../config'
import { chapterKey, db, levelsKey } from '../db/dexie'
import { flushQueue, newClientId, queueAnswers } from '../db/sync'
import { useAppStore } from '../store/useAppStore'
import { api } from './client'
import type {
  Chapter,
  CreateStudentReq,
  ExplainReq,
  Lang,
  LevelsRes,
  PlacementReq,
  WriteReq,
} from './types'

export const qk = {
  chapter: (id: string, lang: Lang) => ['chapter', id, lang] as const,
  levels: (studentId: string, chapterId: string) => ['levels', studentId, chapterId] as const,
  progress: (studentId: string) => ['progress', studentId] as const,
  dashboard: ['dashboard'] as const,
}

/** Network first, IndexedDB fallback. */
async function fetchChapter(chapterId: string, lang: Lang): Promise<Chapter> {
  const key = chapterKey(chapterId, lang)
  try {
    const chapter = await api.getChapter(chapterId, lang)
    await db.chapters.put({ key, chapter, savedAt: Date.now() })
    return chapter
  } catch (err) {
    const cached = await db.chapters.get(key)
    if (cached) return cached.chapter
    throw err
  }
}

async function fetchLevels(studentId: string, chapterId: string): Promise<LevelsRes> {
  const key = levelsKey(studentId, chapterId)
  try {
    const data = await api.getLevels(studentId, chapterId)
    await db.levels.put({ key, data, savedAt: Date.now() })
    return data
  } catch (err) {
    const cached = await db.levels.get(key)
    if (cached) return cached.data
    throw err
  }
}

export function useChapter(chapterId: string = CHAPTER_ID) {
  const lang = useAppStore((s) => s.language)
  return useQuery({
    queryKey: qk.chapter(chapterId, lang),
    queryFn: () => fetchChapter(chapterId, lang),
    staleTime: Infinity,
  })
}

export function useLevels(chapterId: string = CHAPTER_ID) {
  const studentId = useAppStore((s) => s.student?.id)
  return useQuery({
    queryKey: qk.levels(studentId ?? '', chapterId),
    queryFn: () => fetchLevels(studentId!, chapterId),
    enabled: !!studentId,
  })
}

export function useProgress() {
  const studentId = useAppStore((s) => s.student?.id)
  return useQuery({
    queryKey: qk.progress(studentId ?? ''),
    queryFn: () => api.getProgress(studentId!),
    enabled: !!studentId,
  })
}

export function useDashboard() {
  return useQuery({ queryKey: qk.dashboard, queryFn: () => api.getDashboard(), refetchInterval: 15_000 })
}

export function useCreateStudent() {
  const setStudent = useAppStore((s) => s.setStudent)
  return useMutation({
    mutationFn: (req: CreateStudentReq) => api.createStudent(req),
    onSuccess: (res, req) => setStudent({ id: res.student_id, code: res.code, name: req.name }),
  })
}

export function usePlacement() {
  const qc = useQueryClient()
  const setPlacementDone = useAppStore((s) => s.setPlacementDone)
  return useMutation({
    mutationFn: (req: PlacementReq) => api.submitPlacement(req),
    onSuccess: () => {
      setPlacementDone(true)
      void qc.invalidateQueries({ queryKey: ['levels'] })
    },
  })
}

/**
 * Submit answers: saved offline first, then synced. Levels refresh when the server replies.
 * @example submit.mutate([{ question_id: 'l1p1q1', correct: true, time_ms: 4200 }])
 */
export function useSubmitAnswers(chapterId: string = CHAPTER_ID) {
  const qc = useQueryClient()
  const studentId = useAppStore((s) => s.student?.id)
  return useMutation({
    networkMode: 'always',
    mutationFn: async (answers: Array<{ question_id: string; correct: boolean; time_ms: number }>) => {
      if (!studentId) throw new Error('No student')
      await queueAnswers(studentId, answers.map((a) => ({ ...a, client_id: newClientId() })))
      return flushQueue()
    },
    onSuccess: (res) => {
      if (!res || !studentId) return
      qc.setQueryData<LevelsRes>(qk.levels(studentId, chapterId), (old) => ({
        levels: res.levels,
        explain: res.explain ?? old?.explain ?? [],
      }))
      void qc.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useExplain() {
  return useMutation({ mutationFn: (req: ExplainReq) => api.explain(req) })
}

export function useWrite() {
  return useMutation({ mutationFn: (req: WriteReq) => api.write(req) })
}

export function useScan() {
  return useMutation({
    mutationFn: ({ image, studentId, lang }: { image: Blob; studentId: string; lang: Lang }) =>
      api.scan(image, studentId, lang),
  })
}
