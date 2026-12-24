/**
 * Offline storage (IndexedDB via Dexie).
 * - chapters: last downloaded chapter JSON per language
 * - levels: last known sentence levels per student+chapter
 * - answerQueue: answers not yet sent to the server
 * - audio: sentence audio downloaded per lesson (for airplane mode)
 */
import Dexie, { type Table } from 'dexie'
import type { AnswerItem, Chapter, LevelsRes } from '../api/types'

export interface CachedChapter { key: string; chapter: Chapter; savedAt: number }
export interface CachedLevels { key: string; data: LevelsRes; savedAt: number }
export interface QueuedAnswer extends AnswerItem { student_id: string; queuedAt: number }
/** Downloaded sentence audio, keyed by URL. */
export interface CachedAudio { url: string; blob: Blob; lessonId: string; savedAt: number }

class SetuDB extends Dexie {
  chapters!: Table<CachedChapter, string>
  levels!: Table<CachedLevels, string>
  answerQueue!: Table<QueuedAnswer, string>
  audio!: Table<CachedAudio, string>

  constructor() {
    super('setu')
    this.version(1).stores({
      chapters: 'key',
      levels: 'key',
      answerQueue: 'client_id, student_id, queuedAt',
    })
    this.version(2).stores({ audio: 'url, lessonId' })
  }
}

export const db = new SetuDB()
export const chapterKey = (chapterId: string, lang: string) => `${chapterId}:${lang}`
export const levelsKey = (studentId: string, chapterId: string) => `${studentId}:${chapterId}`
