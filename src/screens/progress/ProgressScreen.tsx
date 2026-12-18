/**
 * PLACEHOLDER — Member 4 builds this screen. Route: ROUTES.progress ("/progress").
 * Spec: independence % (big, useCountUp), XP + streak StatPills, list of glossary terms with
 * two ProgressBars each (subject = info, English = primary). Data: useProgress(), glossary from useChapter().
 */
import { useNavigate } from 'react-router'
import { useProgress } from '../../api/queries'
import { Mascot, Screen } from '../../components'
import { useCountUp } from '../../hooks/useCountUp'

export function ProgressScreen() {
  const navigate = useNavigate()
  const { data } = useProgress()
  const pct = useCountUp(data?.independence_pct ?? 0)
  return (
    <Screen title="Progress" onBack={() => navigate(-1)}>
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <Mascot pose="happy" size={110} />
        <p className="text-5xl font-extrabold text-primary">{pct}%</p>
        <p className="text-muted">English independence · [Placeholder — Member 4]</p>
      </div>
    </Screen>
  )
}
