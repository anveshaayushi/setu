/**
 * Learner model — pure functions, same rules as the backend contract.
 * Used by the mock API and for optimistic UI updates.
 */
import type { Level, Sentence, TermScore } from '../api/types'
import { clampLevel } from './levels'

export const CORRECT_DELTA = 0.15
export const WRONG_DELTA = -0.2
export const MIN_ATTEMPTS_STRONG = 3
export const WEAK_SUBJECT = 0.4

export const emptyScore = (): TermScore => ({
  subject_score: 0.3,
  english_score: 0.3,
  subject_attempts: 0,
  english_attempts: 0,
})

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))

export function updateScore(s: TermScore, type: 'subject' | 'english', correct: boolean): TermScore {
  const delta = correct ? CORRECT_DELTA : WRONG_DELTA
  if (type === 'subject') {
    return { ...s, subject_score: clamp01(s.subject_score + delta), subject_attempts: s.subject_attempts + 1 }
  }
  return { ...s, english_score: clamp01(s.english_score + delta), english_attempts: s.english_attempts + 1 }
}

export function isStrong(score: number, attempts: number): boolean {
  return attempts >= MIN_ATTEMPTS_STRONG && score > 0.6
}

/**
 * Target level from an english_score.
 * Contract: <0.3 → L1–2, 0.3–0.6 → L3–4, >0.6 → L5, >0.85 with ≥3 attempts → L6.
 * Inside a band we pick the higher level (L2 / L4); a wrong answer then steps down.
 */
export function targetLevel(englishScore: number, attempts: number): Level {
  if (englishScore > 0.85 && attempts >= MIN_ATTEMPTS_STRONG) return 6
  if (englishScore > 0.6) return 5
  if (englishScore >= 0.3) return 4
  return 2
}

/** Weakest term decides the sentence level. */
export function sentenceTarget(sentence: Sentence, scores: Record<string, TermScore>): Level {
  if (sentence.terms.length === 0) return 4
  let weakest: TermScore | null = null
  for (const id of sentence.terms) {
    const s = scores[id] ?? emptyScore()
    if (!weakest || s.english_score < weakest.english_score) weakest = s
  }
  return targetLevel(weakest!.english_score, weakest!.english_attempts)
}

/** Move at most one step toward the target. */
export function stepToward(current: Level, target: Level): Level {
  if (target > current) return clampLevel(current + 1)
  if (target < current) return clampLevel(current - 1)
  return current
}

export function needsExplain(sentence: Sentence, scores: Record<string, TermScore>): boolean {
  return sentence.terms.some((id) => {
    const s = scores[id]
    return !!s && s.subject_score < WEAK_SUBJECT
  })
}
