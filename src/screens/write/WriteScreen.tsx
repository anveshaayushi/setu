/** PLACEHOLDER — Writing dial. Route: /write (Member 1, 22–23 Dec). */
import { useNavigate } from 'react-router'
import { Mascot, Screen } from '../../components'

export function WriteScreen() {
  const navigate = useNavigate()
  return (
    <Screen title="Writing dial" onBack={() => navigate(-1)}>
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <Mascot pose="thinking" size={120} />
        <p className="text-muted">Coming soon</p>
      </div>
    </Screen>
  )
}
