/**
 * PLACEHOLDER — Member 4 builds this ONLY if ahead of schedule. Route: ROUTES.profile ("/profile").
 * Spec: name + student code (for the teacher), language switch (setLanguage), sound on/off
 * (toggleSound), "Reset" (reset()) behind a confirm BottomSheet.
 */
import { useNavigate } from 'react-router'
import { Button, Card, Screen } from '../../components'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'

export function ProfileScreen() {
  const navigate = useNavigate()
  const student = useAppStore((s) => s.student)
  const soundOn = useAppStore((s) => s.soundOn)
  const toggleSound = useAppStore((s) => s.toggleSound)
  return (
    <Screen title="Profile" onBack={() => navigate(-1)}>
      <div className="flex flex-col gap-3">
        <Card>
          <p className="text-xl font-bold">{student?.name ?? '—'}</p>
          <p className="text-muted">Code: {student?.code ?? '—'}</p>
        </Card>
        <Button variant="secondary" fullWidth onClick={toggleSound}>
          Sound: {soundOn ? 'On' : 'Off'}
        </Button>
        <Button variant="ghost" onClick={() => navigate(ROUTES.dev)}>Component demo</Button>
        <p className="text-center text-muted">[Placeholder — Member 4, optional]</p>
      </div>
    </Screen>
  )
}
