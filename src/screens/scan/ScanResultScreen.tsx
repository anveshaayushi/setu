/** Scanned page in the reader view: each sentence at the student's level, tap = easier, hold = listen. */
import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import type { Level } from '../../api/types'
import { useExplain, useLevels } from '../../api/queries'
import { BottomSheet, Button, Mascot, Screen } from '../../components'
import { stopSpeaking } from '../../lib/audio'
import { t } from '../../lib/i18n'
import { clampLevel } from '../../lib/levels'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'
import { useScanStore } from '../../store/useScanStore'
import { SentenceRow } from '../learn/SentenceRow'

export function ScanResultScreen() {
  const navigate = useNavigate()
  const lang = useAppStore((s) => s.language)
  const studentId = useAppStore((s) => s.student?.id)
  const sentences = useScanStore((s) => s.sentences)
  const imageUrl = useScanStore((s) => s.imageUrl)
  const { data: levelsRes } = useLevels()
  const explain = useExplain()
  const [overrides, setOverrides] = useState<Record<string, Level>>({})
  const [explainFor, setExplainFor] = useState<string | null>(null)

  /** New text: start one step easier than the student's typical level. */
  const startLevel = useMemo<Level>(() => {
    const ls = Object.values(levelsRes?.levels ?? {})
    if (ls.length === 0) return 3
    const avg = ls.reduce((a, b) => a + b, 0) / ls.length
    return clampLevel(Math.floor(avg) - 1)
  }, [levelsRes])

  if (sentences.length === 0) return <Navigate to={ROUTES.scan} replace />

  const levelOf = (id: string) => overrides[id] ?? startLevel
  const done = () => {
    stopSpeaking()
    navigate(ROUTES.home)
  }

  return (
    <Screen title={t('scanTitle', lang)} onClose={done} action={<Button fullWidth size="lg" onClick={done}>{t('done', lang)}</Button>}>
      {imageUrl && <img src={imageUrl} alt="Scanned part" className="mb-4 max-h-32 w-full rounded-xl object-cover object-top opacity-80" />}
      <p className="mb-3 text-sm text-muted">{t('readerHint', lang)}</p>
      <div className="flex flex-col gap-2">
        {sentences.map((s) => (
          <SentenceRow
            key={s.id}
            sentence={s}
            level={levelOf(s.id)}
            lang={lang}
            explainGlow={false}
            onEasier={() => setOverrides((o) => ({ ...o, [s.id]: clampLevel(levelOf(s.id) - 1) }))}
            onExplain={() => {
              setExplainFor(s.id)
              if (studentId) explain.mutate({ student_id: studentId, sentence_id: s.id, lang })
            }}
          />
        ))}
      </div>
      <BottomSheet
        open={explainFor !== null}
        tone="neutral"
        title={t('explain', lang)}
        onClose={() => setExplainFor(null)}
        actionLabel={t('gotIt', lang)}
        onAction={() => setExplainFor(null)}
      >
        {explain.isPending ? (
          <div className="flex justify-center py-4"><Mascot pose="thinking" size={96} /></div>
        ) : (
          <p className="whitespace-pre-line text-lg">{explain.data?.explanation ?? 'Explanation needs internet.'}</p>
        )}
      </BottomSheet>
    </Screen>
  )
}
