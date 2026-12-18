import { useNavigate } from 'react-router'
import { Button, Mascot, Screen } from '../components'
import { ROUTES } from '../routes'

export function NotFoundScreen() {
  const navigate = useNavigate()
  return (
    <Screen action={<Button fullWidth onClick={() => navigate(ROUTES.home)}>Go home</Button>}>
      <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
        <Mascot pose="thinking" size={140} />
        <h1 className="text-2xl font-extrabold">This page isn't built yet</h1>
        <p className="text-muted">{window.location.pathname}</p>
      </div>
    </Screen>
  )
}
