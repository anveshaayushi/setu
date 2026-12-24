/** Home — winding learning path of lessons. Streak + XP on top, one "Continue" action at the bottom. */
import { motion, useAnimationControls } from 'framer-motion'
import { useNavigate } from 'react-router'
import type { Lesson } from '../../api/types'
import { useChapter } from '../../api/queries'
import {
  BookIcon,
  Button,
  CameraIcon,
  Card,
  CheckIcon,
  FlameIcon,
  LockIcon,
  Mascot,
  PenIcon,
  Screen,
  StarIcon,
  StatPill,
} from '../../components'
import { useOnline } from '../../hooks/useOnline'
import { usePendingSync } from '../../hooks/usePendingSync'
import { cn } from '../../lib/cn'
import { feedback } from '../../lib/feedback'
import { LANGUAGES, localized, t } from '../../lib/i18n'
import { ROUTES } from '../../routes'
import { useAppStore } from '../../store/useAppStore'

type Status = 'done' | 'current' | 'locked'

/** Horizontal offsets (px) that make the path wind left and right. */
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56]

export function HomeScreen() {
  const navigate = useNavigate()
  const lang = useAppStore((s) => s.language)
  const xp = useAppStore((s) => s.xp)
  const streak = useAppStore((s) => s.streak)
  const completed = useAppStore((s) => s.completedLessons)
  const online = useOnline()
  const pending = usePendingSync()
  const { data: chapter, isLoading, isError, refetch } = useChapter()

  const lessons = chapter?.lessons ?? []
  const currentIndex = lessons.findIndex((l) => !completed.includes(l.id))
  const statusOf = (i: number, l: Lesson): Status =>
    completed.includes(l.id) ? 'done' : i === currentIndex ? 'current' : 'locked'
  const current = currentIndex >= 0 ? lessons[currentIndex] : null

  const header = (
    <div className="flex w-full items-center justify-between">
      <button
        type="button"
        onClick={() => navigate(ROUTES.profile)}
        aria-label="Profile and settings"
        className="min-h-12 rounded-xl border-2 border-line px-3 font-display text-base font-extrabold text-ink active:translate-y-0.5"
      >
        {LANGUAGES[lang].native}
      </button>
      <button type="button" onClick={() => navigate(ROUTES.progress)} aria-label="My progress" className="flex items-center gap-4 rounded-xl px-1 active:bg-line/50">
        <StatPill tone="streak" icon={<FlameIcon className="size-7" />} value={streak} label="Day streak" />
        <StatPill tone="xp" icon={<StarIcon className="size-7 text-xp" />} value={xp} label="XP" />
      </button>
    </div>
  )

  if (isLoading) {
    return (
      <Screen header={header}>
        <div className="grid min-h-[60dvh] place-items-center">
          <Mascot pose="loading" />
        </div>
      </Screen>
    )
  }

  if (isError || !chapter) {
    return (
      <Screen header={header} action={<Button fullWidth onClick={() => refetch()}>{t('retry', lang)}</Button>}>
        <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
          <Mascot pose="sad" />
          <p className="text-lg text-muted">{online ? 'Could not load the chapter.' : t('offline', lang)}</p>
        </div>
      </Screen>
    )
  }

  return (
    <Screen
      header={header}
      action={
        current ? (
          <Button fullWidth size="lg" onClick={() => navigate(ROUTES.lesson(current.id))}>
            {t('start', lang)}: {localized(current.title, lang)}
          </Button>
        ) : (
          <Button fullWidth size="lg" variant="secondary" onClick={() => navigate(ROUTES.progress)}>
            Chapter complete 🎉
          </Button>
        )
      }
    >
      {!online && (
        <p className="mb-3 rounded-xl bg-streak-soft px-3 py-2 text-center text-sm font-bold text-streak-dark">
          {t('offline', lang)} — downloaded lessons still work
          {pending > 0 && ` · ${pending} answers will sync`}
        </p>
      )}

      <section className="mb-8 flex items-center gap-3 rounded-2xl bg-primary px-4 py-4 text-white shadow-[0_4px_0_var(--color-primary-dark)]">
        <BookIcon className="size-8 shrink-0 opacity-90" />
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase opacity-85">Physics · Class 11 · Chapter 5</p>
          <h2 className="truncate text-2xl font-extrabold leading-tight">
            {lang === 'mr' ? 'गतीचे नियम' : lang === 'as' ? 'গতিৰ সূত্ৰ' : 'गति के नियम'}
          </h2>
        </div>
      </section>

      <div className="mb-16 grid grid-cols-2 gap-3">
        <Card onClick={() => navigate(ROUTES.write)} ariaLabel="Write an exam answer">
          <span className="flex items-center gap-2 font-display text-lg font-extrabold text-info-dark">
            <PenIcon className="size-6" /> {t('writeTitle', lang)}
          </span>
        </Card>
        <Card onClick={() => navigate(ROUTES.scan)} ariaLabel="Scan a textbook page">
          <span className="flex items-center gap-2 font-display text-lg font-extrabold text-info-dark">
            <CameraIcon className="size-6" /> {t('scanTitle', lang)}
          </span>
        </Card>
      </div>

      <ol className="flex flex-col items-center gap-7 pb-6">
        {lessons.map((lesson, i) => (
          <PathNode
            key={lesson.id}
            title={localized(lesson.title, lang)}
            index={i}
            status={statusOf(i, lesson)}
            offset={OFFSETS[i % OFFSETS.length]}
            onOpen={() => navigate(ROUTES.lesson(lesson.id))}
          />
        ))}
      </ol>
    </Screen>
  )
}

function PathNode({
  title,
  index,
  status,
  offset,
  onOpen,
}: {
  title: string
  index: number
  status: Status
  offset: number
  onOpen: () => void
}) {
  const shake = useAnimationControls()

  const tap = () => {
    if (status === 'locked') {
      feedback.blocked()
      void shake.start({ x: [0, -8, 8, -6, 6, 0], transition: { duration: 0.35 } })
      return
    }
    onOpen()
  }

  const styles: Record<Status, string> = {
    done: 'bg-xp text-white shadow-[0_6px_0_var(--color-xp-dark)]',
    current: 'bg-primary text-white shadow-[0_6px_0_var(--color-primary-dark)]',
    locked: 'bg-locked text-white shadow-[0_6px_0_var(--color-locked-dark)]',
  }

  return (
    <li className="relative flex flex-col items-center" style={{ transform: `translateX(${offset}px)` }}>
      {status === 'current' && (
        <>
          <motion.span
            className="absolute -top-11 z-10 rounded-xl border-2 border-line bg-white px-3 py-1 font-display text-base font-extrabold text-primary shadow-[0_3px_0_var(--color-line)]"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            START
          </motion.span>
          <motion.span
            className="absolute top-0 size-[76px] rounded-full bg-primary/30"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <div className={cn('pointer-events-none absolute top-[-10px]', offset >= 0 ? 'right-[100px]' : 'left-[100px]')}>
            <Mascot pose="idle" size={84} />
          </div>
        </>
      )}
      <motion.button
        type="button"
        animate={shake}
        onPointerDown={() => feedback.tap()}
        onClick={tap}
        aria-label={`Lesson ${index + 1}: ${title} (${status})`}
        className={cn(
          'relative grid size-[76px] place-items-center rounded-full transition-transform duration-75 active:translate-y-1.5 active:shadow-none',
          styles[status],
        )}
      >
        {status === 'done' && <CheckIcon className="size-9" />}
        {status === 'current' && <StarIcon className="size-9" />}
        {status === 'locked' && <LockIcon className="size-8 opacity-90" />}
      </motion.button>
      <span className={cn('mt-3 max-w-[140px] text-center text-base font-bold', status === 'locked' ? 'text-muted' : 'text-ink')}>
        {title}
      </span>
    </li>
  )
}
