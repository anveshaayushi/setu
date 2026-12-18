/**
 * PLACEHOLDER — Member 4 builds this screen. Route: ROUTES.welcome ("/welcome").
 * Spec: mascot + app name + one-line promise, name input (≥16px), "Start" → ROUTES.language.
 * Save the name with setDraftName(name); the student is created at the end of Placement.
 */
import { useNavigate } from 'react-router'
import { Button, Mascot, Screen } from '../../components'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'

export function WelcomeScreen() {
  const navigate = useNavigate()
  const draftName = useAppStore((s) => s.draftName)
  const setDraftName = useAppStore((s) => s.setDraftName)
  return (
    <Screen action={<Button fullWidth size="lg" disabled={!draftName.trim()} onClick={() => navigate(ROUTES.language)}>Start</Button>}>
      <div className="flex flex-col items-center gap-4 pt-10 text-center">
        <Mascot pose="happy" size={150} />
        <h1 className="text-4xl font-extrabold text-primary">SETU</h1>
        <p className="text-lg text-muted">[Placeholder — Member 4] Welcome</p>
        <input
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          placeholder="Your name"
          className="min-h-12 w-full rounded-chunky border-2 border-line px-4 text-lg outline-none focus:border-info"
        />
      </div>
    </Screen>
  )
}
