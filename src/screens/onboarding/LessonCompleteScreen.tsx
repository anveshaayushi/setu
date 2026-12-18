/**
 * PLACEHOLDER — Member 4 builds this screen. Route: ROUTES.lessonComplete(id).
 * The reader navigates here with state: LessonCompleteState { lessonId, xpEarned, correct, total }.
 * Spec: celebrateBig() on mount, Mascot "cheer", stat cards (XP with useCountUp, accuracy %),
 * "Continue" → ROUTES.home.
 */
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Button, Mascot, Screen } from '../../components'
import { useCountUp } from '../../hooks/useCountUp'
import { celebrateBig } from '../../lib/confetti'
import { ROUTES } from '../../routes'
import type { LessonCompleteState } from '../../routes'

export function LessonCompleteScreen() {
  const navigate = useNavigate()
  const state = (useLocation().state ?? { xpEarned: 0, correct: 0, total: 0 }) as Partial<LessonCompleteState>
  const xp = useCountUp(state.xpEarned ?? 0, { delay: 300 })

  useEffect(() => celebrateBig(), [])

  return (
    <Screen action={<Button fullWidth size="lg" onClick={() => navigate(ROUTES.home, { replace: true })}>Continue</Button>}>
      <div className="flex flex-col items-center gap-4 pt-10 text-center">
        <Mascot pose="cheer" size={160} />
        <h1 className="text-3xl font-extrabold text-xp-dark">Lesson complete!</h1>
        <p className="text-2xl font-extrabold">+{xp} XP</p>
        <p className="text-muted">
          {state.correct}/{state.total} correct · [Placeholder — Member 4]
        </p>
      </div>
    </Screen>
  )
}
