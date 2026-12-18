/**
 * Offline storage (IndexedDB via Dexie).
 * - chapters: last downloaded chapter JSON per language
 * - levels: last known sentence levels per student+chapter
 * - answerQueue: answers not yet sent to the server
 */
import Dexie, { type Table } from 'dexie'
import type { AnswerItem, Chapter, LevelsRes } from '../api/types'

export interface CachedChapter { key: string; chapter: Chapter; savedAt: number }
export interface CachedLevels { key: string; data: LevelsRes; savedAt: number }
export interface QueuedAnswer extends AnswerItem { student_id: string; queuedAt: number }

class SetuDB extends Dexie {
  chapters!: Table<CachedChapter, string>
  levels!: Table<CachedLevels, string>
  answerQueue!: Table<QueuedAnswer, string>

  constructor() {
    super('setu')
    this.version(1).stores({
      chapters: 'key',
      levels: 'key',
      answerQueue: 'client_id, student_id, queuedAt',
    })
  }
}

export const db = new SetuDB()
export const chapterKey = (chapterId: string, lang: string) => `${chapterId}:${lang}`
export const levelsKey = (studentId: string, chapterId: string) => `${studentId}:${chapterId}`
