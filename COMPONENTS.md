# SETU shared components — guide for Member 4

**Rules**
- Import UI only from `src/components`: `import { Button, Screen, Card } from '../../components'`
- Colours only via tokens: `bg-primary`, `text-danger-dark`, `border-line`, `bg-info-soft`, `bg-level-3` … (see `src/styles/index.css`). No hex codes in screens.
- Every page is wrapped in `<Screen>`. One primary action per screen → put it in `action`.
- Text ≥ 16px (`text-base` or bigger). Touch targets ≥ 48px (`min-h-12`, `size-12`).
- Navigate with `ROUTES` from `src/routes.ts`. UI strings go in `src/lib/i18n.ts`.
- **Never edit `src/App.tsx`** — every screen already has a route and a placeholder file. Replace the placeholder's content, keep its exported function name.
- Try everything live at **http://localhost:5173/dev**.

---

## Screen
Page wrapper: sticky header, scrolling content, pinned bottom action.

| Prop | Type | Notes |
|---|---|---|
| title | ReactNode | header text |
| onBack / onClose | () => void | shows ← / ✕ |
| progress | number 0–1 | shows ProgressBar in header (quiz, lesson) |
| header | ReactNode | fully custom header |
| headerRight | ReactNode | e.g. StatPill |
| action | ReactNode | the ONE primary action |
| className | string | content area classes |

```tsx
<Screen title="Choose language" onBack={() => navigate(-1)}
  action={<Button fullWidth disabled={!lang} onClick={save}>Continue</Button>}>
  …
</Screen>
```

## Button
Chunky 3D button. Press = moves down 4px.

| Prop | Type | Default |
|---|---|---|
| variant | 'primary' \| 'secondary' \| 'danger' \| 'info' \| 'ghost' | primary |
| size | 'md' \| 'lg' | md |
| fullWidth | boolean | false |
| loading | boolean | false (shows spinner, disables) |
| icon | ReactNode | — |
| …all `<button>` props | | |

```tsx
<Button fullWidth size="lg" onClick={next}>Continue</Button>
<Button variant="secondary" icon={<SpeakerIcon className="size-5" />}>Listen</Button>
```

## Card
White rounded box; tappable when `onClick` is given.

| Prop | Type | Default |
|---|---|---|
| state | 'default' \| 'selected' \| 'correct' \| 'wrong' | default |
| onClick | () => void | — (plain box) |
| disabled | boolean | false |
| ariaLabel | string | — |

```tsx
{options.map((o, i) => (
  <Card key={o} state={picked === i ? 'selected' : 'default'} onClick={() => setPicked(i)}>{o}</Card>
))}
```

## ProgressBar
| Prop | Type | Default |
|---|---|---|
| value | number 0–1 | — |
| color | 'primary' \| 'xp' \| 'streak' \| 'info' | primary |
| size | 'sm' \| 'md' | md |
| label | string | 'Progress' |

```tsx
<ProgressBar value={done / total} color="xp" />
```

## BottomSheet
Slides up. `correct` = green, `wrong` = red (no backdrop), `neutral` = white with backdrop (tap outside / Esc closes).

| Prop | Type | Notes |
|---|---|---|
| open | boolean | |
| tone | 'correct' \| 'wrong' \| 'neutral' | default neutral |
| title | ReactNode | |
| children | ReactNode | body text |
| actionLabel + onAction | string, () => void | the big button |
| onClose | () => void | neutral only |
| icon | ReactNode | replaces default ✓ / ✕ |

```tsx
<BottomSheet open={result === 'correct'} tone="correct" title="Great job!"
  actionLabel="Continue" onAction={next}>+10 XP</BottomSheet>
```

## LevelDot
| Prop | Type | Default |
|---|---|---|
| level | 1–6 | — |
| size | 'sm' \| 'md' | md |
| showLabel | boolean | false (adds "L3") |

```tsx
<LevelDot level={4} showLabel />
```

## XPToast
Pops "+N XP" at the top, plays the XP sound, hides itself.

| Prop | Type | Default |
|---|---|---|
| show | boolean | |
| amount | number | |
| onDone | () => void | **wrap in useCallback** |
| duration | ms | 1400 |

```tsx
const [xp, setXp] = useState(0)
const done = useCallback(() => setXp(0), [])
<XPToast show={xp > 0} amount={xp} onDone={done} />
```

## Mascot
Our own character "Setu" (bridge-shaped). SVG, offline.

| Prop | Type | Default |
|---|---|---|
| pose | 'idle' \| 'happy' \| 'cheer' \| 'sad' \| 'thinking' \| 'loading' | idle |
| size | px | 120 |
| animate | boolean | true |
| lottieSrc | string (e.g. '/lottie/celebrate.json') | — (lazy-loaded, SVG shown meanwhile) |

```tsx
<Mascot pose="cheer" size={160} />          // lesson complete
<Mascot pose="loading" />                    // waiting for API
```

## StatPill
```tsx
<StatPill tone="streak" icon={<FlameIcon className="size-7" />} value={streak} label="Day streak" />
<StatPill tone="xp" icon={<StarIcon className="size-7 text-xp" />} value={xp} label="XP" />
```

## Lottie
Plays a Lottie JSON from `/public/lottie` (lazy, light build, cached offline).

| Prop | Type | Default |
|---|---|---|
| src | string | — |
| width, height | px | — |
| loop | boolean | true |
| fallback | ReactNode | empty box |

Files: `/lottie/loading.json` (3 bouncing dots), `/lottie/success.json` (green tick).
```tsx
<Lottie src="/lottie/success.json" width={96} height={96} loop={false} />
```

## LoadingDots
Lottie bouncing dots + optional label. Use for any wait longer than ~300 ms.
```tsx
{placement.isPending && <LoadingDots label="Saving…" />}
```

## confetti helpers — `src/lib/confetti.ts`
| Function | Use |
|---|---|
| `celebrate()` | quick 2-wave burst (small wins) |
| `celebrateBig(ms = 1500)` | side cannons (Lesson complete, placement finished) |
| `confettiFrom(el, count = 40)` | burst from an element's centre |
| `stopConfetti()` | clear everything (on unmount if needed) |

```tsx
import { celebrateBig, confettiFrom } from '../../lib/confetti'
useEffect(() => celebrateBig(), [])
const badge = useRef<HTMLDivElement>(null)
<div ref={badge} onClick={() => confettiFrom(badge.current)}>🏅</div>
```
All respect "reduce motion" on the phone.

## useCountUp — `src/hooks/useCountUp.ts`
Animated number that counts to `target` (re-animates when target changes).

| Option | Default |
|---|---|
| from | 0 |
| duration (ms) | 900 |
| delay (ms) | 0 |
| decimals | 0 |

```tsx
import { useCountUp } from '../../hooks/useCountUp'
const xp = useCountUp(state.xpEarned, { delay: 300 })
const pct = useCountUp(progress?.independence_pct ?? 0, { duration: 1200 })
<p className="text-5xl font-extrabold">{pct}%</p>
```

## Icons
`CloseIcon BackIcon CheckIcon LockIcon FlameIcon StarIcon SpeakerIcon BulbIcon BookIcon PenIcon CameraIcon` — size with `className="size-6"`, colour with `text-*`.

---

## Your screens (files + routes already exist)

| Screen | File | Route |
|---|---|---|
| Welcome | `src/screens/onboarding/WelcomeScreen.tsx` | `ROUTES.welcome` |
| Choose language | `src/screens/onboarding/LanguageScreen.tsx` | `ROUTES.language` |
| Placement quiz | `src/screens/onboarding/PlacementScreen.tsx` | `ROUTES.placement` |
| Lesson complete | `src/screens/onboarding/LessonCompleteScreen.tsx` | `ROUTES.lessonComplete(id)` |
| Progress | `src/screens/progress/ProgressScreen.tsx` | `ROUTES.progress` |
| Profile (optional) | `src/screens/profile/ProfileScreen.tsx` | `ROUTES.profile` |

The spec for each is in the comment at the top of its file.

### Onboarding flow (already wired, don't change the order)
Students with no account are redirected to Welcome automatically.
1. **Welcome** → `setDraftName(name)` → `navigate(ROUTES.language)`
2. **Language** → `setLanguage(lang)` → `navigate(ROUTES.placement)`
3. **Placement** → at the end:
   ```tsx
   const res = await create.mutateAsync({ name: draftName, language, class: 11 })   // useCreateStudent()
   await placement.mutateAsync({ student_id: res.student_id, answers })             // usePlacement()
   navigate(ROUTES.home, { replace: true })
   ```
   `answers` items: `{ question_id, term_id, type: 'subject' | 'english', correct }`

### Lesson complete
The reader navigates here with `state: LessonCompleteState` (`src/routes.ts`):
`{ lessonId, xpEarned, correct, total }` → read with `useLocation().state`.

## Data & state you will need

```tsx
import { useCreateStudent, usePlacement, useProgress, useChapter } from '../../api/queries'
import { useAppStore } from '../../store/useAppStore'
import { feedback } from '../../lib/feedback'          // feedback.correct() / wrong() / tap() / complete() (fanfare)
import { celebrateBig } from '../../lib/confetti'
import { useCountUp } from '../../hooks/useCountUp'
import { ROUTES } from '../../routes'
```

| Need | Use |
|---|---|
| Progress data | `useProgress()` → `{ independence_pct, xp, streak, terms: [{ term_id, subject_score, english_score }] }` |
| Glossary (term names) | `useChapter().data?.glossary` |
| Language names | `LANGUAGES` in `src/lib/i18n.ts` |

Store fields: `student, language, xp, streak, completedLessons, soundOn, placementDone, draftName` + actions `setStudent, setLanguage, addXP, completeLesson, setPlacementDone, setDraftName, toggleSound, reset`.
Always select one field: `const xp = useAppStore((s) => s.xp)`.

Need a new shared component? Ask Member 1 — don't create one inside your folder.
