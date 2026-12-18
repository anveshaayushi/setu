/** /dev — live demo of every shared component. Use it to check how things look before using them. */
import { useState } from 'react'
import type { ReactNode } from 'react'
import type { Level } from '../api/types'
import { resetMock } from '../api/mock'
import {
  BottomSheet,
  Button,
  Card,
  FlameIcon,
  LevelDot,
  Mascot,
  ProgressBar,
  Screen,
  SpeakerIcon,
  StarIcon,
  StatPill,
  XPToast,
} from '../components'
import type { MascotPose } from '../components'
import { API_MODE } from '../config'
import { useAppStore } from '../store/useAppStore'

const POSES: MascotPose[] = ['idle', 'happy', 'cheer', 'sad', 'thinking', 'loading']

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-extrabold">{title}</h2>
      {children}
    </section>
  )
}

export function Playground() {
  const [progress, setProgress] = useState(0.3)
  const [picked, setPicked] = useState<number | null>(null)
  const [sheet, setSheet] = useState<'correct' | 'wrong' | 'neutral' | null>(null)
  const [xp, setXp] = useState(0)
  const [pose, setPose] = useState<MascotPose>('happy')
  const reset = useAppStore((s) => s.reset)

  return (
    <Screen
      title={`Components · ${API_MODE} API`}
      onBack={() => history.back()}
      action={<Button fullWidth onClick={() => setProgress((p) => (p >= 1 ? 0 : p + 0.2))}>Primary action</Button>}
    >
      <Section title="Button">
        <div className="flex flex-col gap-3">
          <Button fullWidth>Primary</Button>
          <Button fullWidth variant="secondary" icon={<SpeakerIcon className="size-5" />}>Secondary + icon</Button>
          <Button fullWidth variant="danger">Danger</Button>
          <Button fullWidth variant="info">Info</Button>
          <Button fullWidth loading>Loading</Button>
          <Button fullWidth disabled>Disabled</Button>
          <Button variant="ghost">Ghost link</Button>
        </div>
      </Section>

      <Section title="Card">
        <div className="flex flex-col gap-3">
          <Card>Plain card (not tappable)</Card>
          {['संवेग', 'द्रव्यमान', 'त्वरण'].map((o, i) => (
            <Card key={o} state={picked === i ? 'selected' : 'default'} onClick={() => setPicked(i)}>
              {o}
            </Card>
          ))}
          <Card state="correct">Correct state</Card>
          <Card state="wrong">Wrong state</Card>
        </div>
      </Section>

      <Section title="ProgressBar">
        <div className="flex flex-col gap-3">
          <ProgressBar value={progress} />
          <ProgressBar value={0.7} color="xp" />
          <ProgressBar value={0.5} color="streak" size="sm" />
          <Button variant="secondary" onClick={() => setProgress((p) => (p >= 1 ? 0 : p + 0.2))}>+20%</Button>
        </div>
      </Section>

      <Section title="BottomSheet">
        <div className="grid grid-cols-3 gap-2">
          <Button onClick={() => setSheet('correct')}>Correct</Button>
          <Button variant="danger" onClick={() => setSheet('wrong')}>Wrong</Button>
          <Button variant="secondary" onClick={() => setSheet('neutral')}>Neutral</Button>
        </div>
        <BottomSheet
          open={sheet !== null}
          tone={sheet ?? 'neutral'}
          title={sheet === 'correct' ? 'Great job!' : sheet === 'wrong' ? 'Not quite' : 'Explanation'}
          actionLabel="Continue"
          onAction={() => setSheet(null)}
          onClose={() => setSheet(null)}
        >
          {sheet === 'wrong' ? 'Correct answer: p = m × v' : 'संवेग = द्रव्यमान × वेग'}
        </BottomSheet>
      </Section>

      <Section title="LevelDot">
        <div className="flex flex-wrap gap-4">
          {([1, 2, 3, 4, 5, 6] as Level[]).map((l) => (
            <LevelDot key={l} level={l} showLabel />
          ))}
        </div>
      </Section>

      <Section title="XPToast + StatPill">
        <div className="flex items-center gap-4">
          <Button onClick={() => setXp(10)}>Show +10 XP</Button>
          <StatPill tone="streak" icon={<FlameIcon className="size-7" />} value={4} label="Streak" />
          <StatPill tone="xp" icon={<StarIcon className="size-7 text-xp" />} value={120} label="XP" />
        </div>
        <XPToast show={xp > 0} amount={xp} onDone={() => setXp(0)} />
      </Section>

      <Section title="Mascot">
        <div className="flex justify-center">
          <Mascot pose={pose} size={140} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {POSES.map((p) => (
            <Button key={p} variant={p === pose ? 'info' : 'secondary'} onClick={() => setPose(p)}>
              {p}
            </Button>
          ))}
        </div>
      </Section>

      <Section title="Reset demo data">
        <Button
          variant="danger"
          fullWidth
          onClick={() => {
            resetMock()
            reset()
            location.href = '/'
          }}
        >
          Reset student, XP, mock scores
        </Button>
      </Section>
    </Screen>
  )
}
