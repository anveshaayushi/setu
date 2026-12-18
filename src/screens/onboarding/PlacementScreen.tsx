/**
 * PLACEHOLDER — Member 4 builds this screen. Route: ROUTES.placement ("/placement").
 * Spec: 6–8 quick questions (subject + English per term) with ProgressBar in the header,
 * Card options, BottomSheet feedback, feedback.correct()/wrong().
 * At the end:
 *   1. useCreateStudent().mutateAsync({ name: draftName, language, class: 11 })  (if no student yet)
 *   2. usePlacement().mutateAsync({ student_id, answers: [{ question_id, term_id, type, correct }] })
 *   3. navigate(ROUTES.home, { replace: true })
 * This placeholder only does step 1 + 3 so the app works today.
 */
import { useNavigate } from 'react-router'
import { useCreateStudent } from '../../api/queries'
import { Button, Mascot, Screen } from '../../components'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'

export function PlacementScreen() {
  const navigate = useNavigate()
  const student = useAppStore((s) => s.student)
  const language = useAppStore((s) => s.language)
  const draftName = useAppStore((s) => s.draftName)
  const create = useCreateStudent()

  const finish = async () => {
    if (!student) await create.mutateAsync({ name: draftName.trim() || 'Student', language, class: 11 })
    navigate(ROUTES.home, { replace: true })
  }

  return (
    <Screen
      onClose={() => navigate(ROUTES.welcome)}
      progress={0.1}
      action={<Button fullWidth size="lg" loading={create.isPending} onClick={finish}>Skip quiz (placeholder)</Button>}
    >
      <div className="flex flex-col items-center gap-4 pt-10 text-center">
        <Mascot pose="thinking" size={130} />
        <p className="text-lg text-muted">[Placeholder — Member 4] Placement quiz</p>
      </div>
    </Screen>
  )
}
