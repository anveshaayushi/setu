/**
 * QuestionCard — one multiple-choice question (subject in mother tongue, or English).
 * Presentational only: the reader owns selection, checking and the BottomSheet feedback.
 *
 * @example
 *   <QuestionCard question={q} uiLang="hi" selected={picked} result={result} onSelect={setPicked} />
 */
import { motion } from 'framer-motion'
import type { Lang, Question } from '../../api/types'
import { Card, Mascot } from '../../components'
import type { CardState } from '../../components'
import { cn } from '../../lib/cn'
import { t } from '../../lib/i18n'

export type QuestionResult = 'correct' | 'wrong' | null

interface Props {
  question: Question
  uiLang: Lang
  selected: number | null
  result: QuestionResult
  onSelect: (index: number) => void
}

function optionState(i: number, q: Question, selected: number | null, result: QuestionResult): CardState {
  if (result) {
    if (i === q.answer_index) return 'correct'
    if (i === selected) return 'wrong'
    return 'default'
  }
  return i === selected ? 'selected' : 'default'
}

export function QuestionCard({ question, uiLang, selected, result, onSelect }: Props) {
  const isSubject = question.type === 'subject'
  const textLang = question.lang === 'en' ? 'en' : question.lang

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className="flex flex-col gap-5"
    >
      <span
        className={cn(
          'self-start rounded-full px-3 py-1 font-display text-sm font-extrabold',
          isSubject ? 'bg-info-soft text-info-dark' : 'bg-xp-soft text-xp-dark',
        )}
      >
        {isSubject ? t('subjectQuestion', uiLang) : t('englishQuestion', uiLang)}
      </span>

      <div className="flex items-end gap-2">
        <Mascot pose={result === 'correct' ? 'happy' : result === 'wrong' ? 'sad' : 'thinking'} size={84} />
        <div className="relative mb-6 flex-1 rounded-2xl border-2 border-line bg-white px-4 py-3 shadow-[0_3px_0_var(--color-line)]">
          <span className="absolute -left-[9px] bottom-4 size-4 rotate-45 border-b-2 border-l-2 border-line bg-white" />
          <p lang={textLang} className="text-xl font-bold leading-snug">
            {question.text}
          </p>
        </div>
      </div>

      <p className="text-base text-muted">{t('chooseAnswer', uiLang)}</p>

      <div role="radiogroup" className="flex flex-col gap-3">
        {question.options.map((opt, i) => {
          const state = optionState(i, question, selected, result)
          return (
            <Card key={i} state={state} disabled={!!result} onClick={() => onSelect(i)} ariaLabel={opt}>
              <span className="flex items-center gap-3">
                <span
                  className={cn(
                    'grid size-8 shrink-0 place-items-center rounded-lg border-2 font-display text-base font-extrabold',
                    state === 'default' ? 'border-line text-muted' : 'border-current',
                  )}
                >
                  {i + 1}
                </span>
                <span lang={textLang} className="text-lg">
                  {opt}
                </span>
              </span>
            </Card>
          )
        })}
      </div>
    </motion.div>
  )
}
