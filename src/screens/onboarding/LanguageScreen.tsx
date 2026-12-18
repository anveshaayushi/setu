/**
 * PLACEHOLDER — Member 4 builds this screen. Route: ROUTES.language ("/language").
 * Spec: one Card per language (native script big, English name small), selected state,
 * "Continue" → ROUTES.placement. Save with setLanguage(lang). Languages: LANGUAGES in src/lib/i18n.ts.
 */
import { useNavigate } from 'react-router'
import type { Lang } from '../../api/types'
import { Button, Card, Screen } from '../../components'
import { LANGUAGES } from '../../lib/i18n'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'

export function LanguageScreen() {
  const navigate = useNavigate()
  const language = useAppStore((s) => s.language)
  const setLanguage = useAppStore((s) => s.setLanguage)
  return (
    <Screen
      title="Choose language"
      onBack={() => navigate(-1)}
      action={<Button fullWidth size="lg" onClick={() => navigate(ROUTES.placement)}>Continue</Button>}
    >
      <p className="mb-4 text-muted">[Placeholder — Member 4]</p>
      <div className="flex flex-col gap-3">
        {(Object.keys(LANGUAGES) as Lang[]).map((l) => (
          <Card key={l} state={language === l ? 'selected' : 'default'} onClick={() => setLanguage(l)}>
            <span className="text-xl font-bold">{LANGUAGES[l].native}</span> · {LANGUAGES[l].english}
          </Card>
        ))}
      </div>
    </Screen>
  )
}
