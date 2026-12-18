/**
 * SHARED CONTRACT as TypeScript types.
 * Do not change without telling the whole team (backend uses the same shapes).
 */

export type Lang = 'hi' | 'mr' | 'as'
export type Level = 1 | 2 | 3 | 4 | 5 | 6
export type LevelKey = '1' | '2' | '3' | '4' | '5' | '6'
export const LEVELS: Level[] = [1, 2, 3, 4, 5, 6]

export interface GlossaryTerm {
  id: string
  en: string
  hi: string
  mr: string
  as: string
}

/** Text in English plus any mother tongues. Use `localized()` from lib/i18n to read it. */
export type LocalizedText = { en: string } & Partial<Record<Lang, string>>

export interface Sentence {
  id: string
  terms: string[]
  levels: Record<LevelKey, string>
  glosses: Record<string, string>
  /** Not every level has audio — fall back to speech synthesis. */
  audio: Partial<Record<LevelKey, string>>
}

export interface Question {
  id: string
  type: 'subject' | 'english'
  lang: Lang | 'en'
  text: string
  options: string[]
  answer_index: number
  terms: string[]
  explanation: string
}

export interface Paragraph {
  id: string
  sentences: Sentence[]
  questions: Question[]
}

export interface Lesson {
  id: string
  title: LocalizedText
  paragraphs: Paragraph[]
}

export interface Chapter {
  chapter_id: string
  language: Lang
  glossary: GlossaryTerm[]
  lessons: Lesson[]
}

/* ---------- Learner model ---------- */

export interface TermScore {
  subject_score: number
  english_score: number
  subject_attempts: number
  english_attempts: number
}

/* ---------- Requests / responses ---------- */

export interface CreateStudentReq { name: string; language: Lang; class: number }
export interface CreateStudentRes { student_id: string; code: string }

/** Answer shape for the placement quiz (contract only says answers[] — agreed shape below). */
export interface PlacementAnswer { question_id: string; term_id: string; type: 'subject' | 'english'; correct: boolean }
export interface PlacementReq { student_id: string; answers: PlacementAnswer[] }
export interface PlacementRes { scores: Record<string, TermScore> }

export interface LevelsRes {
  levels: Record<string, Level>
  /** sentence ids whose Explain button should glow */
  explain: string[]
}

export interface AnswerItem { client_id: string; question_id: string; correct: boolean; time_ms: number }
export interface AnswersReq { student_id: string; answers: AnswerItem[] }
export interface AnswersRes { scores: Record<string, TermScore>; levels: Record<string, Level>; explain?: string[] }

export interface ExplainReq { student_id: string; sentence_id: string; lang: Lang }
export interface ExplainRes { explanation: string }

export type HelpMode = 'rewrite' | 'hints' | 'score'
export interface WriteReq { student_id: string; question_id: string; answer: string; help_mode: HelpMode }
export interface WriteChange { from: string; to: string; reason: string }
export interface WriteRes { improved: string; changes: WriteChange[]; score: number }

export interface ScanRes { sentences: Sentence[] }

export interface TermProgress { term_id: string; subject_score: number; english_score: number }
export interface ProgressRes { independence_pct: number; xp: number; streak: number; terms: TermProgress[] }

export interface DashboardStudent { id: string; name: string; language: Lang; independence_pct: number; terms: TermProgress[] }
export interface DashboardRes { students: DashboardStudent[] }

/** Every API call. mock.ts and real.ts both implement this. */
export interface Api {
  createStudent(req: CreateStudentReq): Promise<CreateStudentRes>
  submitPlacement(req: PlacementReq): Promise<PlacementRes>
  getChapter(chapterId: string, lang: Lang): Promise<Chapter>
  getLevels(studentId: string, chapterId: string): Promise<LevelsRes>
  postAnswers(req: AnswersReq): Promise<AnswersRes>
  explain(req: ExplainReq): Promise<ExplainRes>
  write(req: WriteReq): Promise<WriteRes>
  scan(image: Blob, studentId: string, lang: Lang): Promise<ScanRes>
  getProgress(studentId: string): Promise<ProgressRes>
  getDashboard(): Promise<DashboardRes>
}
