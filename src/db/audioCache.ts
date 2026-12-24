/**
 * Per-lesson audio download. Called when a lesson opens: every audio URL of that lesson
 * is fetched once and stored in IndexedDB, so long-press "listen" works in airplane mode.
 */
import type { Lesson } from '../api/types'
import { db } from './dexie'

export function lessonAudioUrls(lesson: Lesson): string[] {
  const urls = new Set<string>()
  for (const p of lesson.paragraphs) for (const s of p.sentences) for (const u of Object.values(s.audio)) if (u) urls.add(u)
  return [...urls]
}

/** Download missing audio for a lesson. Safe to call repeatedly; silently skips failures. */
export async function cacheLessonAudio(lesson: Lesson): Promise<{ cached: number; total: number }> {
  const urls = lessonAudioUrls(lesson)
  if (urls.length === 0) return { cached: 0, total: 0 }
  const have = new Set((await db.audio.where('url').anyOf(urls).primaryKeys()) as string[])
  const missing = urls.filter((u) => !have.has(u))
  if (navigator.onLine) {
    await Promise.all(
      missing.map(async (url) => {
        try {
          const res = await fetch(url)
          if (!res.ok) return
          await db.audio.put({ url, blob: await res.blob(), lessonId: lesson.id, savedAt: Date.now() })
        } catch {
          /* offline or blocked — try again next time */
        }
      }),
    )
  }
  const cached = await db.audio.where('url').anyOf(urls).count()
  return { cached, total: urls.length }
}

const objectUrls = new Map<string, string>()

/** Local blob: URL for cached audio, or the original URL if not cached. */
export async function playableAudioUrl(url: string): Promise<string> {
  const hit = objectUrls.get(url)
  if (hit) return hit
  const row = await db.audio.get(url)
  if (!row) return url
  const local = URL.createObjectURL(row.blob)
  objectUrls.set(url, local)
  return local
}
