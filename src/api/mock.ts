/**
 * Mock API — same signatures as real.ts, runs entirely in the browser.
 * Follows the real learner-model rules so the demo behaves realistically.
 * State is kept in localStorage under "setu-mock".
 */
import chapterHi from './fixtures/chapter_hi.json'
import type { Api, Chapter, Lang, Level, Question, Sentence, TermScore, WriteChange } from './types'
import { emptyScore, needsExplain, sentenceTarget, stepToward, updateScore } from '../lib/learner'

const BASE_CHAPTER = chapterHi as Chapter

const wait = (min = 250, max = 600) => new Promise((r) => setTimeout(r, min + Math.random() * (max - min)))

/** Varied starting scores so the reader shows different levels on day one. */
const SEED: Record<string, Partial<TermScore>> = {
  force: { english_score: 0.7, subject_score: 0.7 },
  velocity: { english_score: 0.5, subject_score: 0.6 },
  inertia: { english_score: 0.2, subject_score: 0.25 },
  mass: { english_score: 0.45, subject_score: 0.6 },
  net_force: { english_score: 0.35, subject_score: 0.5 },
  momentum: { english_score: 0.15, subject_score: 0.3 },
  acceleration: { english_score: 0.65, subject_score: 0.6 },
  friction: { english_score: 0.9, subject_score: 0.8, english_attempts: 3 },
}

interface MockState {
  scores: Record<string, TermScore>
  levels: Record<string, Level>
  answered: number
}

const KEY = 'setu-mock'

function allSentences(): Sentence[] {
  return BASE_CHAPTER.lessons.flatMap((l) => l.paragraphs.flatMap((p) => p.sentences))
}
function allQuestions(): Question[] {
  return BASE_CHAPTER.lessons.flatMap((l) => l.paragraphs.flatMap((p) => p.questions))
}

function freshState(): MockState {
  const scores: Record<string, TermScore> = {}
  for (const g of BASE_CHAPTER.glossary) scores[g.id] = { ...emptyScore(), ...SEED[g.id] }
  const levels: Record<string, Level> = {}
  for (const s of allSentences()) levels[s.id] = sentenceTarget(s, scores)
  return { scores, levels, answered: 0 }
}

function load(): MockState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as MockState
  } catch {
    /* ignore */
  }
  return freshState()
}
function save(s: MockState) {
  localStorage.setItem(KEY, JSON.stringify(s))
}

function explainList(state: MockState): string[] {
  return allSentences().filter((s) => needsExplain(s, state.scores)).map((s) => s.id)
}

function randomCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}

export function resetMock() {
  localStorage.removeItem(KEY)
}

export const mockApi: Api = {
  async createStudent() {
    await wait()
    return { student_id: `stu_${randomCode().toLowerCase()}`, code: randomCode() }
  },

  async submitPlacement({ answers }) {
    await wait()
    const state = freshState()
    for (const a of answers) {
      state.scores[a.term_id] = updateScore(state.scores[a.term_id] ?? emptyScore(), a.type, a.correct)
    }
    for (const s of allSentences()) state.levels[s.id] = sentenceTarget(s, state.scores)
    save(state)
    return { scores: state.scores }
  },

  async getChapter(chapterId, lang: Lang) {
    await wait()
    if (chapterId !== BASE_CHAPTER.chapter_id) throw new Error(`Mock has no chapter ${chapterId}`)
    // Only Hindi text exists in the mock; titles are localised for mr/as.
    return { ...BASE_CHAPTER, language: lang }
  },

  async getLevels() {
    await wait()
    const state = load()
    return { levels: state.levels, explain: explainList(state) }
  },

  async postAnswers({ answers }) {
    await wait()
    const state = load()
    const byId = new Map(allQuestions().map((q) => [q.id, q]))
    for (const a of answers) {
      const q = byId.get(a.question_id)
      if (!q) continue
      for (const term of q.terms) {
        state.scores[term] = updateScore(state.scores[term] ?? emptyScore(), q.type, a.correct)
      }
      state.answered += 1
    }
    for (const s of allSentences()) {
      state.levels[s.id] = stepToward(state.levels[s.id] ?? 3, sentenceTarget(s, state.scores))
    }
    save(state)
    return { scores: state.scores, levels: state.levels, explain: explainList(state) }
  },

  async explain({ sentence_id }) {
    await wait(500, 900)
    const s = allSentences().find((x) => x.id === sentence_id)
    if (!s) return { explanation: 'यह वाक्य नहीं मिला।' }
    const terms = s.terms
      .map((id) => BASE_CHAPTER.glossary.find((g) => g.id === id))
      .filter(Boolean)
      .map((g) => `• ${g!.hi} = ${g!.en}`)
      .join('\n')
    return { explanation: `सरल शब्दों में: ${s.levels['1']}\n\nमुख्य शब्द:\n${terms}` }
  },

  async write({ answer, help_mode }) {
    await wait(700, 1200)
    const changes: WriteChange[] = []
    let improved = answer.trim()
    // Longest terms first, so संवेग is replaced before वेग (which it contains).
    const terms = [...BASE_CHAPTER.glossary].sort((a, b) => b.hi.length - a.hi.length)
    for (const g of terms) {
      if (g.hi && improved.includes(g.hi)) {
        improved = improved.split(g.hi).join(g.en)
        changes.push({ from: g.hi, to: g.en, reason: `Use the English term "${g.en}" in the exam.` })
      }
    }
    if (improved && improved[0] !== improved[0].toUpperCase()) {
      changes.push({ from: improved[0], to: improved[0].toUpperCase(), reason: 'Start a sentence with a capital letter.' })
      improved = improved[0].toUpperCase() + improved.slice(1)
    }
    if (improved && !/[.!?।]$/.test(improved)) {
      changes.push({ from: '', to: '.', reason: 'End the sentence with a full stop.' })
      improved += '.'
    }
    const score = Math.max(2, 10 - changes.length * 2)
    if (help_mode === 'hints') return { improved: answer, changes: changes.map((c) => ({ ...c, to: '' })), score }
    return { improved, changes, score }
  },

  async scan() {
    await wait(1200, 1800)
    return { sentences: BASE_CHAPTER.lessons[0].paragraphs[0].sentences }
  },

  async getProgress() {
    await wait()
    const state = load()
    const terms = Object.entries(state.scores).map(([term_id, s]) => ({
      term_id,
      subject_score: s.subject_score,
      english_score: s.english_score,
    }))
    const avg = terms.reduce((a, t) => a + t.english_score, 0) / Math.max(1, terms.length)
    return { independence_pct: Math.round(avg * 100), xp: state.answered * 10, streak: 1, terms }
  },

  async getDashboard() {
    await wait()
    const mk = (id: string, name: string, language: Lang, pct: number) => ({
      id,
      name,
      language,
      independence_pct: pct,
      terms: BASE_CHAPTER.glossary.map((g, i) => ({
        term_id: g.id,
        subject_score: Math.min(1, ((pct + i * 7) % 100) / 100 + 0.1),
        english_score: Math.min(1, ((pct + i * 11) % 100) / 100),
      })),
    })
    return {
      students: [
        mk('stu_a1', 'Aarti', 'hi', 34),
        mk('stu_a2', 'Rohan', 'mr', 58),
        mk('stu_a3', 'Priyanka', 'as', 21),
        mk('stu_a4', 'Sameer', 'hi', 77),
      ],
    }
  },
}
