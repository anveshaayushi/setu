/** PLACEHOLDER — Teacher dashboard. Route: /teacher (Member 1, 24–25 Dec). */
import { useNavigate } from 'react-router'
import { Mascot, Screen } from '../../components'

export function TeacherDashboard() {
  const navigate = useNavigate()
  return (
    <Screen title="Teacher dashboard" onBack={() => navigate(-1)}>
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <Mascot pose="thinking" size={120} />
        <p className="text-muted">Coming soon</p>
      </div>
    </Screen>
  )
}
