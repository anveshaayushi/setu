/**
 * Writing dial — practise an exam answer.
 * Pick a question → write in any language mix → choose help (hints / rewrite / score) → see
 * the improved answer with highlighted changes and a one-line reason for each change.
 */
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { EXAM_QUESTIONS } from '../../api/fixtures/exam_questions'
import type { ExamQuestion } from '../../api/fixtures/exam_questions'
import type { HelpMode, WriteRes } from '../../api/types'
import { useWrite } from '../../api/queries'
import { BulbIcon, Button, Card, LoadingDots, Mascot, Screen } from '../../components'
import { useOnline } from '../../hooks/useOnline'
import { celebrate } from '../../lib/confetti'
import { feedback } from '../../lib/feedback'
import { t } from '../../lib/i18n'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'
import { HelpDial } from './HelpDial'
import { HighlightedText } from './HighlightedText'
import { ScoreRing } from './ScoreRing'

type Phase = 'pick' | 'write' | 'result'
const MIN_CHARS = 10

export function WriteScreen() {
  const navigate = useNavigate()
  const lang = useAppStore((s) => s.language)
  const studentId = useAppStore((s) => s.student?.id)
  const online = useOnline()
  const write = useWrite()

  const [phase, setPhase] = useState<Phase>('pick')
  const [question, setQuestion] = useState<ExamQuestion | null>(null)
  const [answer, setAnswer] = useState('')
  const [mode, setMode] = useState<HelpMode>('rewrite')
  const [result, setResult] = useState<WriteRes | null>(null)

  const submit = () => {
    if (!question || !studentId) return
    write.mutate(
      { student_id: studentId, question_id: question.id, answer: answer.trim(), help_mode: mode },
      {
        onSuccess: (res) => {
          setResult(res)
          setPhase('result')
          if (res.score >= 8) {
            feedback.correct()
            celebrate()
          } else feedback.xp()
        },
        onError: () => feedback.wrong(),
      },
    )
  }

  const back = () => {
    if (phase === 'result') return setPhase('write')
    if (phase === 'write') return setPhase('pick')
    navigate(ROUTES.home)
  }

  let action: ReactNode = null
  if (phase === 'write')
    action = (
      <Button
        fullWidth
        size="lg"
        loading={write.isPending}
        disabled={!online || answer.trim().length < MIN_CHARS}
        onClick={submit}
      >
        {online ? t('checkAnswer', lang) : t('needsInternet', lang)}
      </Button>
    )
  if (phase === 'result')
    action = (
      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={() => { setPhase('pick'); setAnswer(''); setResult(null) }}>
          New
        </Button>
        <Button
          className="flex-[2]"
          onClick={() => {
            if (mode === 'rewrite' && result) setAnswer(result.improved)
            setPhase('write')
          }}
        >
          {t('tryAgain', lang)}
        </Button>
      </div>
    )

  return (
    <Screen title={t('writeTitle', lang)} onBack={back} action={action}>
      <AnimatePresence mode="wait">
        {phase === 'pick' && (
          <motion.div key="pick" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex flex-col gap-3">
            <div className="mb-2 flex items-center gap-3">
              <Mascot pose="happy" size={72} />
              <p className="text-lg font-bold">{t('pickQuestion', lang)}</p>
            </div>
            {EXAM_QUESTIONS.map((q) => (
              <Card
                key={q.id}
                onClick={() => {
                  setQuestion(q)
                  setPhase('write')
                }}
              >
                <span className="mb-1 block text-sm font-bold text-info">{q.marks} marks</span>
                <span lang="en" className="block text-lg font-bold">{q.text}</span>
                <span className="mt-1 block text-base text-muted">{q.hint[lang]}</span>
              </Card>
            ))}
          </motion.div>
        )}

        {phase === 'write' && question && (
          <motion.div key="write" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex flex-col gap-5">
            <Card>
              <span className="mb-1 block text-sm font-bold text-info">{question.marks} marks</span>
              <p lang="en" className="text-lg font-bold">{question.text}</p>
              <p className="mt-1 text-base text-muted">{question.hint[lang]}</p>
            </Card>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={t('writePlaceholder', lang)}
              rows={6}
              className="w-full resize-none rounded-chunky border-2 border-line p-4 text-lg leading-relaxed outline-none focus:border-info"
            />
            <HelpDial value={mode} onChange={setMode} />
            {write.isPending && <LoadingDots />}
            {write.isError && <p className="text-center font-bold text-danger">Could not check. Try again.</p>}
          </motion.div>
        )}

        {phase === 'result' && result && question && (
          <motion.div key="result" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex flex-col gap-5">
            <div className="flex items-center justify-center gap-4">
              <ScoreRing score={result.score} />
              <Mascot pose={result.score >= 8 ? 'cheer' : result.score >= 5 ? 'happy' : 'thinking'} size={96} />
            </div>

            {mode === 'rewrite' && (
              <section>
                <h2 className="mb-2 text-lg font-extrabold">Better answer</h2>
                <Card state="correct">
                  <p className="text-lg leading-relaxed text-ink">
                    <HighlightedText text={result.improved} changes={result.changes} />
                  </p>
                </Card>
              </section>
            )}

            {mode !== 'score' && result.changes.length > 0 && (
              <section>
                <h2 className="mb-2 text-lg font-extrabold">{mode === 'hints' ? 'Hints' : 'What changed'}</h2>
                <ul className="flex flex-col gap-2">
                  {result.changes.map((c, i) => (
                    <li key={i} className="flex gap-3 rounded-xl border-2 border-line p-3">
                      <BulbIcon className="mt-0.5 size-5 shrink-0 text-xp-dark" />
                      <div className="text-base">
                        {mode === 'rewrite' && (c.from || c.to) && (
                          <p className="mb-0.5 font-bold">
                            {c.from && <span className="text-danger-dark line-through">{c.from}</span>}
                            {c.from && c.to && ' → '}
                            {c.to && <span className="text-primary-dark">{c.to}</span>}
                          </p>
                        )}
                        {mode === 'hints' && c.from && <p className="mb-0.5 font-bold text-danger-dark">“{c.from}”</p>}
                        <p className="text-muted">{c.reason}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {mode !== 'score' && result.changes.length === 0 && (
              <p className="text-center text-lg font-bold text-primary-dark">Perfect — nothing to change!</p>
            )}

            <section>
              <h2 className="mb-2 text-base font-extrabold text-muted">Your answer</h2>
              <p className="whitespace-pre-wrap rounded-xl bg-line/40 p-3 text-base">{answer}</p>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </Screen>
  )
}
